/**
 * globe.js — Zero-dependency canvas texture globe
 * Equirectangular projection drawn to canvas, mapped onto a Three.js sphere.
 * Raycasting + point-in-polygon (ray casting algo) for hover/click.
 * Only external deps: THREE r128, OrbitControls, TopoJSON client.
 *
 * Fixes applied:
 *  1. SphereGeometry segments bumped to 128×128 (no polar distortion)
 *  2. ctx.fill("evenodd") — interior GeoJSON rings (holes) are properly cut
 *  3. Anti-meridian ring unwrapping + shifted canvas copies (no seam stripe)
 *  4. Single BackSide atmosphere mesh (no equator glow ring)
 *  5. Anisotropic texture filtering (crisper edges)
 *  6. Data validation layer — normalises visa status before coloring
 */
(function () {
    'use strict';

    // ── Constants ──────────────────────────────────────────────────────
    const GLOBE_RADIUS = 1.0;
    const TOPO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

    const VALID_STATUSES = new Set(['vf', 'oa', 'ev', 'required', 'home', 'unknown']);

    const STATUS_HEX = {
        vf: '#22d3a5', oa: '#38bdf8', ev: '#facc15',
        required: '#f87171', home: '#87874caa', unknown: '#0e2240'
    };
    const STATUS_STROKE = {
        vf: '#0d9e7c', oa: '#1a8fc8', ev: '#c4a000',
        required: '#b03535', home: '#87874caa', unknown: '#071428'
    };
    const STATUS_LABEL = { vf: 'Visa-Free', oa: 'On-Arrival', ev: 'eVisa', required: 'Visa Required', home: 'Home Country' };
    const STATUS_CLASS = { vf: 'vf', oa: 'oa', ev: 'ev', required: 'rq', home: 'rq' };

    // ── State ──────────────────────────────────────────────────────────
    let scene, camera, renderer, controls, earthMesh, starField;
    let allFeatures = null;
    let worldData = null;
    let currentPassport = null;
    let isInitialized = false;
    let isVisible = false;
    let rafId = null;

    const $ = id => document.getElementById(id);

    // ── Dep loader ────────────────────────────────────────────────────
    function loadScript(url) {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = url; s.onload = resolve;
            s.onerror = () => reject(new Error('Failed: ' + url));
            document.head.appendChild(s);
        });
    }
    async function ensureDeps() {
        if (!window.topojson) {
            await loadScript('https://unpkg.com/topojson-client@3/dist/topojson-client.min.js');
        }
    }

    // ── Data validation ───────────────────────────────────────────────
    /**
     * Validated visa status lookup with safe fallback to 'unknown'.
     * Logs a warning for any unexpected status values.
     */
    function getStatus(passport, iso2) {
        if (!passport || !iso2) return 'unknown';
        if (iso2 === passport) return 'home';
        if (!window.getVisaStatus) return 'unknown';
        const raw = window.getVisaStatus(passport, iso2);
        if (!raw) {
            return 'unknown';
        }
        if (!VALID_STATUSES.has(raw)) {
            console.warn(`[Globe] Unexpected visa status "${raw}" for ${passport} → ${iso2}. Defaulting to "unknown".`);
            return 'unknown';
        }
        return raw;
    }

    // ── Equirectangular projection helpers ────────────────────────────
    // lng: -180..180 → x: 0..W
    // lat:  90..-90  → y: 0..H
    function lngLatToXY(lng, lat, W, H) {
        return [(lng + 180) / 360 * W, (90 - lat) / 180 * H];
    }

    // ── Anti-meridian-safe ring drawing ───────────────────────────────
    /**
     * Draw a single GeoJSON ring onto ctx with longitude unwrapping so
     * polygons that cross the ±180° meridian don't draw a line across
     * the entire canvas.
     * NOTE: caller must have called ctx.moveTo / be inside an open path.
     */
    function drawRingUnwrapped(ctx, ring, W, H) {
        if (!ring || ring.length < 2) return;
        let [x0, y0] = lngLatToXY(ring[0][0], ring[0][1], W, H);
        let prevX = x0;
        ctx.moveTo(x0, y0);
        for (let i = 1; i < ring.length; i++) {
            let [x, y] = lngLatToXY(ring[i][0], ring[i][1], W, H);
            // Unwrap: if the jump is more than half the canvas width, shift by ±W
            const dx = x - prevX;
            if (dx > W / 2) x -= W;
            else if (dx < -W / 2) x += W;
            ctx.lineTo(x, y);
            prevX = x;
        }
        ctx.closePath();
    }

    /**
     * Add all rings of a Polygon (outer + holes) to the current open path.
     * Caller manages beginPath() / fill().
     */
    function addPolygonToPath(ctx, rings, W, H) {
        rings.forEach(ring => drawRingUnwrapped(ctx, ring, W, H));
    }

    function addGeometryToPath(ctx, geometry, W, H) {
        const type = geometry.type;
        const coords = geometry.coordinates;
        if (type === 'Polygon') {
            addPolygonToPath(ctx, coords, W, H);
        } else if (type === 'MultiPolygon') {
            coords.forEach(poly => addPolygonToPath(ctx, poly, W, H));
        }
    }

    /**
     * Fill a feature's geometry with the given color.
     * Three independent passes: centre, +W shift, -W shift.
     * This handles polygons that straddle the ±180° anti-meridian without
     * any shared path state between passes (no beginPath-clobbering bug).
     */
    function fillFeature(ctx, geometry, color, W, H) {
        [0, W, -W].forEach(offset => {
            ctx.save();
            if (offset !== 0) ctx.translate(offset, 0);
            ctx.beginPath();
            addGeometryToPath(ctx, geometry, W, H);
            ctx.fillStyle = color;
            ctx.fill('evenodd'); // punches interior rings (holes) correctly
            ctx.restore();
        });
    }

    /**
     * Stroke borders for a feature, same three-pass approach.
     */
    function strokeFeature(ctx, geometry, W, H) {
        [0, W, -W].forEach(offset => {
            ctx.save();
            if (offset !== 0) ctx.translate(offset, 0);
            ctx.beginPath();
            addGeometryToPath(ctx, geometry, W, H);
            ctx.stroke();
            ctx.restore();
        });
    }

    // ── Point-in-polygon (ray casting) ────────────────────────────────
    function pointInRing(lng, lat, ring) {
        let inside = false;
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const xi = ring[i][0], yi = ring[i][1];
            const xj = ring[j][0], yj = ring[j][1];
            if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) {
                inside = !inside;
            }
        }
        return inside;
    }

    function featureContains(feature, lng, lat) {
        const type = feature.geometry.type;
        const coords = feature.geometry.coordinates;
        if (type === 'Polygon') {
            return pointInRing(lng, lat, coords[0]);
        } else if (type === 'MultiPolygon') {
            return coords.some(poly => pointInRing(lng, lat, poly[0]));
        }
        return false;
    }

    // ── Build canvas texture ──────────────────────────────────────────
    function buildTexture(passport, features) {
        const W = 4096, H = 2048;
        const cv = document.createElement('canvas');
        cv.width = W; cv.height = H;
        const ctx = cv.getContext('2d');

        // Ocean background
        ctx.fillStyle = '#071428';
        ctx.fillRect(0, 0, W, H);

        // Draw every country in its visa-status colour.
        // fillFeature() does three independent passes (centre + ±W shifts) so
        // anti-meridian polygons appear correctly on both canvas edges.
        features.forEach(feat => {
            // world-atlas stores IDs as zero-padded strings ("012" for Algeria, "008" for Albania).
            // NUMERIC_MAP keys are stored without padding ("12", "8").
            // Try: raw string first, then strip leading zeros via parseInt.
            const numStr = String(feat.id);
            const numUnpad = String(parseInt(numStr, 10));  // "012" → "12"
            const iso2 = window.NUMERIC_MAP
                ? (window.NUMERIC_MAP[numStr] || window.NUMERIC_MAP[numUnpad])
                : null;
            const status = !iso2 ? 'unknown' : getStatus(passport, iso2);
            const color = STATUS_HEX[status] || STATUS_HEX.unknown;
            fillFeature(ctx, feat.geometry, color, W, H);
        });

        // Draw borders on top using the same three-pass approach
        ctx.strokeStyle = 'rgba(5,16,34,0.85)';
        ctx.lineWidth = 0.5;
        features.forEach(feat => strokeFeature(ctx, feat.geometry, W, H));

        const tex = new THREE.CanvasTexture(cv);
        // Sharpen texture, especially at oblique angles near globe edges
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;
        tex.needsUpdate = true;
        return tex;
    }

    // ── Lat/lng ↔ 3D vector ────────────────────────────────────────────
    function latLngToVec3(lat, lng, r) {
        r = r || GLOBE_RADIUS;
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lng + 180) * (Math.PI / 180);
        return new THREE.Vector3(
            -r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi),
            r * Math.sin(phi) * Math.sin(theta)
        );
    }

    function vec3ToLngLat(v) {
        const n = v.clone().normalize();
        const phi = Math.acos(Math.max(-1, Math.min(1, n.y)));
        let theta = Math.atan2(n.z, -n.x);
        if (theta < 0) theta += 2 * Math.PI;
        return [(theta * 180 / Math.PI) - 180, 90 - (phi * 180 / Math.PI)];
    }

    // ── Stars ──────────────────────────────────────────────────────────
    function createStars() {
        const geo = new THREE.BufferGeometry();
        const v = [];
        for (let i = 0; i < 7000; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 100 + Math.random() * 200;
            v.push(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
        }
        geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
        return new THREE.Points(geo,
            new THREE.PointsMaterial({ color: 0xffffff, size: 0.6, sizeAttenuation: true, transparent: true, opacity: 0.7 }));
    }

    // ── Scene init ─────────────────────────────────────────────────────
    function initScene() {
        const canvas = $('globe-canvas');
        if (!canvas) return;

        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x050c18);

        camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        camera.position.set(0, 0, 2.6);

        renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);

        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.rotateSpeed = 0.45;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.4;
        controls.minDistance = 1.3;
        controls.maxDistance = 4.5;
        controls.enablePan = false;

        // Lights
        scene.add(new THREE.AmbientLight(0xffffff, 0.75));
        const sun = new THREE.DirectionalLight(0xffffff, 0.7);
        sun.position.set(5, 4, 5);
        scene.add(sun);

        // Stars
        scene.add(createStars());

        // Earth sphere — 128×128 segments eliminates polar mesh distortion
        earthMesh = new THREE.Mesh(
            new THREE.SphereGeometry(GLOBE_RADIUS, 128, 128),
            new THREE.MeshPhongMaterial({ color: 0x07152b, shininess: 40, specular: new THREE.Color(0x1a3a6f) })
        );
        scene.add(earthMesh);

        // FIX 4: Single atmosphere mesh (previously two overlapping BackSide spheres
        // created a visible equator ring artifact at their intersection).
        // One subtle BackSide sphere is all we need for the glow effect.
        scene.add(new THREE.Mesh(
            new THREE.SphereGeometry(GLOBE_RADIUS * 1.015, 128, 128),
            new THREE.MeshBasicMaterial({
                color: 0x6bdcff,
                transparent: true,
                opacity: 0.05,
                side: THREE.BackSide
            })
        ));

        window.addEventListener('resize', onResize);
        onResize();

        const cv = $('globe-canvas');
        if (cv) {
            cv.addEventListener('mousemove', throttle(onMouseMove, 30));
            cv.addEventListener('click', onClick);
            cv.addEventListener('mouseleave', () => {
                const tt = $('globe-tooltip'); if (tt) tt.classList.remove('show');
            });
        }
    }

    function onResize() {
        if (!renderer || !camera) return;
        const cv = $('globe-canvas'); if (!cv) return;
        const W = cv.clientWidth, H = cv.clientHeight;
        renderer.setSize(W, H);
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
    }

    // ── Raycasting ──────────────────────────────────────────────────────
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    function getRayHit(e) {
        const cv = $('globe-canvas'); if (!cv) return null;
        const r = cv.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObject(earthMesh);
        return hits.length ? hits[0] : null;
    }

    function getISO2AtHit(hit) {
        if (!hit || !allFeatures) return null;
        const [lng, lat] = vec3ToLngLat(hit.point);
        const feat = allFeatures.find(f => featureContains(f, lng, lat));
        if (!feat) return null;
        const numStr = String(feat.id);
        const numUnpad = String(parseInt(numStr, 10));
        return (window.NUMERIC_MAP && (window.NUMERIC_MAP[numStr] || window.NUMERIC_MAP[numUnpad])) || null;
    }

    function onMouseMove(e) {
        const hit = getRayHit(e);
        const iso2 = hit ? getISO2AtHit(hit) : null;
        const tt = $('globe-tooltip');
        if (!tt) return;

        if (iso2 && currentPassport) {
            const status = getStatus(currentPassport, iso2);
            const p = window.PASSPORT_MAP && window.PASSPORT_MAP[iso2];
            const ce = $('tooltip-country'); if (ce) ce.textContent = p ? p.name : iso2;
            const se = $('tooltip-status');
            if (se) { se.textContent = STATUS_LABEL[status] || 'No Data'; se.className = 'tooltip-status ' + (STATUS_CLASS[status] || 'rq'); }
            tt.classList.add('show');
            let x = e.clientX + 16, y = e.clientY - 10;
            requestAnimationFrame(() => {
                const tw = tt.offsetWidth, th = tt.offsetHeight;
                if (x + tw > innerWidth) x = e.clientX - tw - 16;
                if (y + th > innerHeight) y = e.clientY - th - 10;
                tt.style.left = x + 'px'; tt.style.top = y + 'px';
            });
        } else {
            tt.classList.remove('show');
        }
    }

    function onClick(e) {
        const hit = getRayHit(e);
        const iso2 = getISO2AtHit(hit);
        if (iso2) openPanel(iso2);
        else closePanel();
    }

    // ── Detail panel ───────────────────────────────────────────────────
    function openPanel(iso2) {
        const panel = $('detail-panel'), content = $('panel-content');
        if (!panel || !content) return;
        const p = window.PASSPORT_MAP && window.PASSPORT_MAP[iso2];
        const flag = window.isoToFlag ? window.isoToFlag(iso2) : '';
        const status = currentPassport ? getStatus(currentPassport, iso2) : 'unknown';
        const sc = STATUS_CLASS[status] || 'rq';
        const ds = p && window.getVisaSummary ? window.getVisaSummary(iso2) : {};
        const icon = { vf: '✈', oa: '🛬', ev: '💻', required: '🚫', home: '🏠', unknown: '❓' }[status] || '❓';
        content.innerHTML = `
      <div class="panel-dest-flag">${flag}</div>
      <div class="panel-dest-name">${p ? p.name : iso2}</div>
      <div class="panel-dest-region">${p ? p.iso3 : ''}</div>
      <div class="panel-status-badge ${sc}">${icon} ${STATUS_LABEL[status] || 'No Data'}</div>
      <div class="panel-divider"></div>
      <div class="panel-info-row"><span>Passport strength</span><strong>${p ? p.visaFree + ' countries' : '—'}</strong></div>
      <div class="panel-info-row"><span>ISO</span><strong>${iso2}${p ? ' / ' + p.iso3 : ''}</strong></div>
      ${p && ds ? `
      <div class="panel-divider"></div>
      <div style="font-size:.7rem;color:var(--text-muted);margin-bottom:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Their Passport</div>
      <div class="panel-info-row"><span>🟢 Visa-Free</span><strong style="color:var(--vf-color)">${ds.vf || 0}</strong></div>
      <div class="panel-info-row"><span>🔵 On-Arrival</span><strong style="color:var(--oa-color)">${ds.oa || 0}</strong></div>
      <div class="panel-info-row"><span>🟡 eVisa</span><strong style="color:var(--ev-color)">${ds.ev || 0}</strong></div>
      <div class="panel-info-row"><span>🔴 Required</span><strong style="color:var(--req-color)">${ds.required || 0}</strong></div>` : ''}
    `;
        panel.classList.add('open');
    }

    function closePanel() { const p = $('detail-panel'); if (p) p.classList.remove('open'); }

    // ── Stats bar ──────────────────────────────────────────────────────
    function updateStats(passport) {
        const s = window.getVisaSummary ? window.getVisaSummary(passport) : {};
        const setEl = (id, v) => { const e = $(id); if (e) e.textContent = v; };
        setEl('stat-vf', s.vf || 0); setEl('stat-oa', s.oa || 0);
        setEl('stat-ev', s.ev || 0); setEl('stat-rq', s.required || 0);
    }

    // ── Loading overlay ────────────────────────────────────────────────
    function showLoading(v) {
        const e = $('globe-loading');
        if (e) { if (v) e.classList.remove('hidden'); else e.classList.add('hidden'); }
    }

    // ── Throttle ───────────────────────────────────────────────────────
    function throttle(fn, ms) { let t = 0; return function (...a) { const n = Date.now(); if (n - t >= ms) { t = n; fn.apply(this, a); } }; }

    // ── Animation loop ─────────────────────────────────────────────────
    function animate() {
        if (!isVisible) return;
        rafId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }

    // ── Load world TopoJSON ────────────────────────────────────────────
    async function loadWorld() {
        if (worldData) return worldData;
        const r = await fetch(TOPO_URL);
        if (!r.ok) throw new Error('Failed to fetch world atlas');
        worldData = await r.json();
        return worldData;
    }

    // ── Public API ─────────────────────────────────────────────────────
    window.initGlobe = async function (passport) {
        isVisible = true;
        showLoading(true);
        try {
            await ensureDeps();
            if (!isInitialized) { initScene(); isInitialized = true; }

            currentPassport = passport;
            updateStats(passport);

            const world = await loadWorld();
            allFeatures = topojson.feature(world, world.objects.countries).features;

            // Build canvas texture and apply to sphere
            const texture = buildTexture(passport, allFeatures);
            earthMesh.material = new THREE.MeshPhongMaterial({
                map: texture, shininess: 25, specular: new THREE.Color(0x0a2050)
            });

        } catch (err) {
            console.error('Globe error:', err);
        } finally {
            showLoading(false);
        }
        if (rafId) cancelAnimationFrame(rafId);
        animate();
    };

    window.pauseGlobe = function () {
        isVisible = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const tt = $('globe-tooltip'); if (tt) tt.classList.remove('show');
        closePanel();
    };

})();
