// Food prices follow the official monthly index (Eurostat, HICP by country and food group) and the ECB reference rates.
// Writes data/prices.json: b = index in the base month, i = change since then per group, fx = units per euro. Nothing else.
import { readFile, writeFile } from 'node:fs/promises';
const FILE = new URL('../data/prices.json', import.meta.url);
const BASE = '2026-11', GROUPS = 9;
const old = JSON.parse(await readFile(FILE, 'utf8'));
const lands = Object.keys(old.p), code = c => (c === 'GR' ? 'EL' : c);
const get = async url => { const r = await fetch(url, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error(`${r.status} ${url}`); return r; };
const out = { ...old, i: {} };
let latest = BASE;
for (let g = 1; g <= GROUPS; g++) {
  const j = await (await get(`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hicp_minr?format=JSON&lang=EN&unit=I25&coicop18=CP011${g}&sinceTimePeriod=${BASE}`)).json();
  const geo = j.dimension.geo.category.index, time = j.dimension.time.category.index, n = j.size[j.id.indexOf('time')];
  if (j.id.at(-1) !== 'time' || j.id.at(-2) !== 'geo') throw new Error('Unexpected order: ' + j.id);
  for (const c of lands) {
    const at = m => j.value[geo[code(c)] * n + time[m]], b = at(BASE), months = Object.keys(time).filter(m => at(m) > 0).sort();
    const f = b > 0 && months.length ? at(months.at(-1)) / b : 1;
    // A jump of more than half would be an error in the data, not a price: keep the last value.
    (out.i[c] ??= [])[g - 1] = f > 0.5 && f < (c === 'TR' ? 5 : 1.5) ? Math.round(f * 1000) / 1000 : old.i[c]?.[g - 1] ?? 1;
    if (c === 'DE' && months.length && months.at(-1) > latest) latest = months.at(-1);
  }
}
const xml = await (await get('https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml')).text();
const fx = Object.fromEntries([...xml.matchAll(/currency=['"](\w{3})['"] rate=['"]([\d.]+)['"]/g)].map(m => [m[1], +m[2]]));
out.fx = Object.fromEntries(Object.entries(old.fx).map(([k, v]) => [k, fx[k] > 0 ? fx[k] : v]));
out.m = latest;
if (JSON.stringify(out) === JSON.stringify(old)) console.log('No change.');
else { await writeFile(FILE, JSON.stringify(out) + '\n'); console.log('Saved, month ' + latest); }
