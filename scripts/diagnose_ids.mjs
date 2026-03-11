// diagnose_ids.mjs — checks which world-atlas country IDs are missing from NUMERIC_MAP
// Run: node scripts/diagnose_ids.mjs

import https from 'https';

function fetch(url) {
    return new Promise((resolve, reject) => {
        https.get(url, res => {
            const chunks = [];
            res.on('data', d => chunks.push(d));
            res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        }).on('error', reject);
    });
}

// The same NUMERIC_MAP from passports.js — replicated here for comparison
// We'll build it from the passport data in passports.js dynamically
// Instead, just fetch and compare with known countries list

const TOPO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
const topojsonData = await fetch(TOPO_URL);
const world = JSON.parse(topojsonData);

// Get all feature IDs from world-atlas
const geometries = world.objects.countries.geometries;
const ids = geometries.map(g => g.id).sort((a, b) => Number(a) - Number(b));

console.log(`Total countries in world-atlas: ${ids.length}`);
console.log('\nAll country IDs (numeric):');
console.log(ids.join(', '));

// Check specifically which ones would come out as unpadded/padded
const missing3digit = ids.filter(id => String(id).length < 3);
console.log(`\nIDs with < 3 digits (need padding): ${missing3digit.length}`);
console.log(missing3digit.map(id => `${id} → "0${String(id).length < 2 ? '0' : ''}${id}"`).join('\n'));

// Cross-check against known problematic ones
const known = { 12: 'DZ (Algeria)', 8: 'AL (Albania)', 4: 'AF (Afghanistan)', 50: 'BD (Bangladesh)', 32: 'AR (Argentina)' };
console.log('\nVerifying known country IDs:');
for (const [num, name] of Object.entries(known)) {
    const found = ids.includes(num) || ids.includes(String(num)) || ids.includes(Number(num));
    console.log(`  ${num} (${name}): ${found ? 'FOUND' : 'MISSING'} in world-atlas`);
}
console.log('\nFirst 20 IDs with their types:');
ids.slice(0, 20).forEach(id => console.log(`  id=${id} type=${typeof id}`));
