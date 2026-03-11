/**
 * landing.js — Passport COVER card grid, search, and navigation
 */
(function () {
    'use strict';

    // ── State ─────────────────────────────────────────────────────────
    let query = '';
    let sortAsc = false;

    // ── Passport booklet colors (real-world approximate) ──────────────
    const PC = {
        // EU burgundy
        'AT': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'BE': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'BG': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'HR': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'CY': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'CZ': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'DK': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'EE': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'FI': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'FR': { bg: '#1e3270', sp: '#122050', tx: '#D4AF60', gl: '60,90,180' },
        'DE': { bg: '#1C2440', sp: '#0F1728', tx: '#D4AF60', gl: '60,80,160' },
        'GR': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'HU': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'IE': { bg: '#003A1C', sp: '#002412', tx: '#D4AF60', gl: '40,130,80' },
        'IT': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'LV': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'LT': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'LU': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'MT': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'NL': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'PL': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'PT': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'RO': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'SK': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'SI': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'ES': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        'SE': { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' },
        // UK → dark navy
        'GB': { bg: '#1A2744', sp: '#0D1829', tx: '#D4AF60', gl: '60,90,180' },
        // US → dark navy
        'US': { bg: '#1C2E52', sp: '#111C36', tx: '#D4AF60', gl: '60,90,180' },
        // Canada → dark navy
        'CA': { bg: '#162243', sp: '#0D1830', tx: '#D4AF60', gl: '60,90,180' },
        // Australia → dark navy-black
        'AU': { bg: '#1B2A50', sp: '#0E1C36', tx: '#D4AF60', gl: '60,90,180' },
        // New Zealand
        'NZ': { bg: '#1C2D5E', sp: '#121D3F', tx: '#D4AF60', gl: '60,90,180' },
        // Japan → dark navy
        'JP': { bg: '#142037', sp: '#0A1525', tx: '#C8A94A', gl: '70,90,160' },
        // Singapore → red
        'SG': { bg: '#C41230', sp: '#8B0A20', tx: '#FFFFFF', gl: '200,50,70' },
        // South Korea → dark navy
        'KR': { bg: '#1B2840', sp: '#0F1C2C', tx: '#C8A94A', gl: '60,80,160' },
        // China → deep red
        'CN': { bg: '#8B0000', sp: '#5C0000', tx: '#FFD700', gl: '200,50,50' },
        // India → dark navy
        'IN': { bg: '#162B5E', sp: '#0D1C3F', tx: '#FF9933', gl: '60,80,170' },
        // Brazil → dark green
        'BR': { bg: '#003A2F', sp: '#002520', tx: '#FFD700', gl: '40,120,80' },
        // Mexico → dark green
        'MX': { bg: '#006428', sp: '#00421A', tx: '#D4AF60', gl: '40,130,70' },
        // Argentina → light blue
        'AR': { bg: '#1C3A6E', sp: '#122550', tx: '#FFFFFF', gl: '60,100,200' },
        // UAE → dark green
        'AE': { bg: '#006400', sp: '#003F00', tx: '#D4AF60', gl: '40,130,60' },
        // Saudi Arabia → dark green
        'SA': { bg: '#006000', sp: '#003D00', tx: '#D4AF60', gl: '40,130,60' },
        // Turkey → red
        'TR': { bg: '#C01020', sp: '#8B0A18', tx: '#FFFFFF', gl: '200,40,60' },
        // Russia → dark red/maroon
        'RU': { bg: '#8B1824', sp: '#5C0F17', tx: '#D4AF60', gl: '160,40,50' },
        // South Africa → dark green
        'ZA': { bg: '#004A30', sp: '#002F1E', tx: '#D4AF60', gl: '40,120,70' },
        // Malaysia → dark blue
        'MY': { bg: '#CC0001', sp: '#8B0001', tx: '#FFD700', gl: '200,50,50' },
        // Ukraine → dark blue
        'UA': { bg: '#003F8A', sp: '#002A5E', tx: '#FFD700', gl: '50,100,200' },
        // Israel → dark blue
        'IL': { bg: '#1B3A7A', sp: '#10234F', tx: '#FFFFFF', gl: '60,100,200' },
    };

    // Fallback color groups by first character of ISO
    const FALLBACKS = [
        { bg: '#7B1824', sp: '#520F17', tx: '#E8D5A3', gl: '160,40,50' }, // burgundy
        { bg: '#1C2E52', sp: '#111C36', tx: '#D4AF60', gl: '60,90,180' }, // navy
        { bg: '#1A3828', sp: '#0E2518', tx: '#B5D89A', gl: '40,120,70' }, // dark green
        { bg: '#2C1A3C', sp: '#1A0E28', tx: '#D4AF60', gl: '120,60,180' }, // dark purple
    ];

    function getPassportColor(id) {
        if (PC[id]) return PC[id];
        // pick fallback by character code so same country always gets same color
        return FALLBACKS[(id.charCodeAt(0) + id.charCodeAt(1)) % FALLBACKS.length];
    }

    // ── Flag emoji ────────────────────────────────────────────────────
    function isoToFlag(iso2) {
        if (!iso2 || iso2.length !== 2) return '🏳';
        return String.fromCodePoint(
            iso2.toUpperCase().charCodeAt(0) + 127397,
            iso2.toUpperCase().charCodeAt(1) + 127397
        );
    }

    // ── Render passport cover cards ────────────────────────────────────
    function renderCards() {
        const grid = document.getElementById('passport-grid');
        const countEl = document.getElementById('result-count');
        if (!grid) return;

        let list = window.PASSPORTS ? [...window.PASSPORTS] : [];
        if (query) {
            const q = query.toLowerCase();
            list = list.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
        }
        list.sort((a, b) => sortAsc ? a.visaFree - b.visaFree : b.visaFree - a.visaFree);

        // Deduplicate
        const seen = new Set();
        list = list.filter(p => { if (seen.has(p.id)) return false; seen.add(p.id); return true; });

        if (countEl) countEl.innerHTML = `<strong>${list.length}</strong> passport${list.length !== 1 ? 's' : ''}`;

        if (list.length === 0) {
            grid.innerHTML = `<div class="empty-state"><div class="emoji">🔍</div><p>No passports found for "<strong>${esc(query)}</strong>"</p></div>`;
            return;
        }

        grid.innerHTML = list.map((p, i) => {
            const c = getPassportColor(p.id);
            const flag = isoToFlag(p.id);
            const s = window.getVisaSummary ? window.getVisaSummary(p.id) : {};
            const delay = Math.min(i, 18) * 0.025;
            const mrz = `P<${p.iso3 || p.id}${p.name.toUpperCase().replace(/\s/g, '<').slice(0, 14)}<<<<<<<<<<<<<<<<<`.slice(0, 30);
            return `
<div class="passport-card" role="listitem" tabindex="0"
     data-id="${p.id}"
     style="--pc-bg:${c.bg};--pc-sp:${c.sp};--pc-tx:${c.tx};--pc-gl:${c.gl};animation-delay:${delay}s"
     aria-label="${esc(p.name)} passport">
  <div class="pc-spine"></div>
  <div class="pc-front">
    <div class="pc-chip"></div>
    <div class="pc-pattern"></div>
    <div class="pc-emblem">${flag}</div>
    <div class="pc-title">PASSPORT</div>
    <div class="pc-country">${esc(p.name.toUpperCase())}</div>
    <div class="pc-count">✈ ${p.visaFree} countries</div>
    <div class="pc-mrz">${mrz}<br>${p.id}<<${p.visaFree}0101M2501014<<<<<<<<<<<<<<<4</div>
    <div class="pc-overlay">
      <div class="pc-stat vf"><span>${s.vf || 0}</span>Visa-Free</div>
      <div class="pc-stat oa"><span>${s.oa || 0}</span>On-Arrival</div>
      <div class="pc-stat ev"><span>${s.ev || 0}</span>eVisa</div>
      <div class="pc-stat rq"><span>${s.required || 0}</span>Required</div>
    </div>
  </div>
</div>`;
        }).join('');

        grid.querySelectorAll('.passport-card').forEach(card => {
            card.addEventListener('click', () => selectPassport(card.dataset.id));
            card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPassport(card.dataset.id); } });
        });
    }

    function selectPassport(iso2) {
        const p = window.PASSPORT_MAP && window.PASSPORT_MAP[iso2];
        if (!p) return;
        sessionStorage.setItem('selectedPassport', iso2);
        showGlobe(p);
    }

    function showGlobe(passport) {
        const landing = document.getElementById('landing-page');
        const globePage = document.getElementById('globe-page');
        if (!landing || !globePage) return;
        landing.style.display = 'none';
        globePage.classList.add('active');
        const c = getPassportColor(passport.id);
        setEl('globe-flag', isoToFlag(passport.id));
        setEl('globe-country-name', passport.name);
        setEl('globe-country-sub', `${passport.visaFree} visa-free destinations`);
        if (typeof window.initGlobe === 'function') window.initGlobe(passport.id);
    }

    function showLanding() {
        const landing = document.getElementById('landing-page');
        const globePage = document.getElementById('globe-page');
        if (landing) landing.style.display = '';
        if (globePage) globePage.classList.remove('active');
        if (typeof window.pauseGlobe === 'function') window.pauseGlobe();
    }

    function setEl(id, val) { const e = document.getElementById(id); if (e) e.textContent = val; }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }

    document.addEventListener('DOMContentLoaded', () => {
        renderCards();
        const si = document.getElementById('search-input');
        if (si) si.addEventListener('input', debounce(e => { query = e.target.value.trim(); renderCards(); }, 120));
        const st = document.getElementById('sort-toggle');
        if (st) st.addEventListener('click', () => { sortAsc = !sortAsc; st.textContent = (sortAsc ? '↑' : '↓') + ' Visa-Free Count'; renderCards(); });
        const bb = document.getElementById('back-btn');
        if (bb) bb.addEventListener('click', showLanding);
        const pc = document.getElementById('panel-close');
        if (pc) pc.addEventListener('click', () => { const p = document.getElementById('detail-panel'); if (p) p.classList.remove('open'); });
        const saved = sessionStorage.getItem('selectedPassport');
        if (saved && window.PASSPORT_MAP && window.PASSPORT_MAP[saved]) showGlobe(window.PASSPORT_MAP[saved]);
    });

    window.isoToFlag = isoToFlag;
    window.showLanding = showLanding;
})();
