// The page may only run its own inline script: its SHA-256 stands in the Content-Security-Policy.
// After ANY change to index.html:  node tools/csp.mjs --write     Check only:  node tools/csp.mjs
// A wrong value means a blank page for everyone, so the App check and every release run this.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const write = process.argv.includes('--write');
const file = process.argv.slice(2).find(a => !a.startsWith('--')) || 'index.html';
const html = readFileSync(file, 'utf8');
const open = '<script>', i = html.indexOf('\n' + open) + 1, j = html.indexOf('</script>', i);
const die = m => { console.error('csp:', m); process.exit(1); };
if (i < 1 || j < 0) die('inline script not found');
if (html.indexOf('\n<script', j) > 0) die('there must be exactly one script');
if (html.includes('\r')) die('no Windows line ends please, they change the value');
const want = "'sha256-" + createHash('sha256').update(html.slice(i + open.length, j), 'utf8').digest('base64') + "'";
const re = /(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src 'self' )('sha256-[^']*'|'unsafe-inline')/;
const m = html.match(re);
if (!m) die('policy not found');
if (m[2] === want) console.log('csp ok', want);
else if (write) { writeFileSync(file, html.replace(re, (_, a) => a + want)); console.log('csp written', want); }
else die(`wrong value ${m[2]}, should be ${want}. Run: node tools/csp.mjs --write`);
