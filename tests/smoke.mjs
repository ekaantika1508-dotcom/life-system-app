// Smoke test: sign up, finish onboarding, open every main view in every language, fail on console errors or "undefined".
import { chromium } from 'playwright';
const base = process.env.BASE || 'http://localhost:8765/';
const views = ['hub','design','journal','dashboard','today','week','month','finance','shopping','fit','plib','exam','pcalc','pcalc/s','pwords','recipes','skills','snotes','study','work','ptools','shifts','creative','settings','profile','guide','about','ecosystem','store','learn','focus','legal','pdfp','help','safe','wiki','indo','indo/0','kamus','kartu','overview','rooms/main','rooms/planner','rooms/kitchen','rooms/living','rooms/garden','rooms/study','rooms/studio'];
const langs = ['en','de','id','es','fr','it','pt','tr','zh','ja','ko'];
const b = await chromium.launch(); const errs = []; const bad = [];
for (const vp of [{width:390,height:844},{width:1280,height:860}]) {
  const p = await (await b.newContext({viewport: vp})).newPage();
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await p.goto(base, {waitUntil:'networkidle'});
  const f = p.locator('#authForm');
  await f.locator('[name=nm]').fill('Test'); await f.locator('[name=em]').fill('t@e.com');
  await f.locator('[name=pw]').fill('Planner2027abc'); await f.locator('[name=pw2]').fill('Planner2027abc');
  await f.locator('[name=ok]').check();if(await p.locator('[name=local]').count())await p.locator('[name=local]').check(); await f.locator('button.btn').click(); await p.waitForTimeout(800);
  await p.locator('#onbGo').click({timeout:3000}).catch(()=>{}); await p.waitForTimeout(400);
  await p.locator('#gEnd').click({timeout:3000}).catch(()=>{});
  for (const lang of langs) {
    await p.evaluate(() => location.hash = 'settings'); await p.waitForTimeout(200);
    await p.evaluate(l => { const s = document.querySelector('select[data-set="lang"],#langSel'); if (s) { s.value = l; s.dispatchEvent(new Event('change',{bubbles:true})); } }, lang);
    for (const v of views) {
      await p.evaluate(v => location.hash = v, v); await p.waitForTimeout(120);
      const tx = await p.locator('#view').innerText();
      if (/undefined|NaN|\[object/.test(tx)) bad.push(`${vp.width} ${lang} ${v}`);
    }
  }
}
await b.close();
console.log('bad:', bad, 'errors:', errs);
if (bad.length || errs.length) process.exit(1);
