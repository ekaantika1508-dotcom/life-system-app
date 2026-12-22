// Reads the public RSS feeds of the German Federal Ministry of Health and keeps title, date and link of items about nursing.
import { readFile, writeFile } from 'node:fs/promises';
const FEEDS = (process.env.FEEDS || 'https://www.bundesgesundheitsministerium.de/meldungen.xml https://www.bundesgesundheitsministerium.de/pressemitteilungen.xml').split(' ');
const FILE = new URL('../data/pflege-news.json', import.meta.url);
const ABOUT = /pflege|pflegend|hebamme|heimbewohn|krankenhaus|demenz|SGB XI/i;
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const text = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]*>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&(\w+);/g, (m, n) => ENT[n] ?? m).replace(/\s+/g, ' ').trim();
const MON = 'JanFebMarAprMayJunJulAugSepOctNovDec';
const day = s => { const m = s.match(/(\d{1,2}) (\w{3})\w* (\d{4})/), n = m ? MON.indexOf(m[2]) : -1; return n < 0 ? (s.match(/^\d{4}-\d\d-\d\d/) || [''])[0] : `${m[3]}-${String(n / 3 + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`; };
const tag = (x, n) => text((x.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`)) || [])[1] || '');

const old = JSON.parse(await readFile(FILE, 'utf8').catch(() => '{"i":[]}'));
const items = new Map(old.i.map(x => [x.l, x]));
let read = 0;
for (const url of FEEDS) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) { console.error(url, r.status); continue; }
  for (const [, x] of (await r.text()).matchAll(/<item[^>]*>([\s\S]*?)<\/item>/g)) {
    read++;
    const t = tag(x, 'title'), l = tag(x, 'link'), d = day(tag(x, 'pubDate') || tag(x, 'dc:date'));
    if (!t || !d || !l.startsWith('https://www.bundesgesundheitsministerium.de/') || !ABOUT.test(t + ' ' + tag(x, 'description'))) continue;
    items.set(l, { t: t.slice(0, 200), d, l });
  }
}
if (!read) throw new Error('No feed items could be read; the old list stays.');
const i = [...items.values()].sort((a, b) => b.d.localeCompare(a.d)).slice(0, 20);
if (JSON.stringify(i) === JSON.stringify(old.i)) console.log(`No change (${read} items read).`);
else { await writeFile(FILE, JSON.stringify({ i }, null, 1) + '\n'); console.log(`${i.length} items saved (${read} read).`); }
