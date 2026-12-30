# The Life System app by PFLEGIORA: rules for AI helpers

Single-file PWA (`index.html` + `sw.js`), hosted on GitHub Pages from `main` (root).

## Never
- Never set a Custom domain in GitHub Pages (pflegiora.de belongs to the website).
- Never add fake payments, fake sync or fake licence checks. Shop items stay "Coming soon" until a real server exists.
- Never copy third-party artwork, stickers or fonts. Fonts must be SIL OFL or similar, with the licence file in `fonts/`.
- Never commit test hooks (`_test.html`).
- Third-party code only with a free licence and its licence file next to it (PDF.js in `lib/pdfjs/`, Apache 2.0, loaded only when the PDF planner opens).

## Structure
- Areas: PFLEGIORA Design (Journal, Planner, Scrapbook), PFLEGIORA Lernen (general, open to everyone: subjects, notes, books, exam preparation, knowledge library, focus; can be hidden in Settings), PFLEGIORA Pflege (nursing and healthcare roles only, see v2.81), PFLEGIORA App (settings, backup, guide, about).
- Scrapbook style: trendy, colourful, elegant college look. Never childish/kindergarten.
- Journal: classic and calm. Planner: all-in-one and essential.

## Code
- One inline script wrapped in a block `{ }`. Add new code as a block just before `/* ---------- events ---------- */`; new CSS before `/* v2.3 */`.
- Every user-facing string exists in 11 languages: en (British spelling), de, id, es, fr, it, pt, tr, zh, ja, ko. Gender-neutral wording.
- Each release: bump `APPV` in `index.html` and `CACHE` in `sw.js` (same version), add a short "what's new" entry.
- Owner rule: the guide (Anleitung, `V.guide`, `gSteps`) is updated in the SAME release as every new or changed feature, in all 11 languages, without being asked. New steps get a video in `video/guide/{en,de,id}/N.mp4` (+ .jpg poster) and `NV` is raised.
- Support contact: info@pflegiora.de.
- Keep PFLEGIORA info in sync: whenever brand info, worlds, formats or channels change anywhere (Lernen, hub, guide, ecosystem), update "Über uns" (V.about) in the same release. Video formats: Mikro-Lektion, Skill Lab, Fun Fact & Quiz (Instagram + TikTok); Ora: Fallbeispiel, Komplette Lektion (YouTube).

## Checks
- `tests/smoke.mjs` runs on every push (GitHub Actions "App check"): every main view in every language at phone and desktop size, no console errors, no "undefined".

## Account sync (v2.35)
- Supabase project `fmffksbxgmdhlhfvfjeu` (Frankfurt, free plan; never enable a paid plan without the owner). Table `vaults`, RPC `push_vault`, private bucket `vault`, edge function `account` (sign-up, delete).
- Only encrypted data is uploaded. The key comes from the password and never leaves the device; the server gets a separately derived sign-in value. Never add anything that sends readable planner data, the password or the key.
- New settings that belong to one device only go into `DEV` in the sync block; everything else in `S` syncs by itself. Give list items an `id`, so that edits from two devices can be merged.
- Forgotten password (v2.36): the recovery code lives only in the encrypted data (`S.rk`) and with the person (and, with reset by email on, locked on the server, see v2.57). The box in `localStorage['ls27-rec']` / table `recovery` holds the key and the sign-in value locked with that code. Whenever the key changes, `mkBox()` must run, otherwise the code stops working.

## Theme colours (v2.38)
- `TPAL` in the v2.38 block: one palette per scrapbook theme (background, paper, accent, book cover, 10 colours). `darkAcc` holds the accents for dark mode. A new theme needs an entry in both, with at least 4.5:1 contrast for text. A project keeps its theme in `p.mood`.

## Famous paintings (v2.40)
- `data/famous*.json`: only artists dead for more than 70 years and works from before 1931, with source and licence in `data/PHOTO-CREDITS.md`. Leave out works held by Italian state museums (cultural-heritage claims). Never alter a painting beyond cropping, frame, torn edge or stamp shape, and never suggest that a museum endorses the app.

## Animals and seasonal lo-fi (v2.41)
- `data/animals*.json` (`ma_z_*`): Smithsonian CC0 (National Zoo photos, Cooper Hewitt, SAAM, NMAA) and a few public-domain plates. Leave out works whose artist is unknown to have died more than 70 years ago unless the holder released them as CC0.
- Each season and Christmas has its typical animals and plants (`SEA` in the v2.41 block) and its own lo-fi tracks (`ST_` in the music block, `MG.mgSeason`). Melodies must be original or by composers dead for more than 70 years, always in our own arrangement, never a recording.

## Own shift types and Lernen by role (v2.42)
- Own shift types live in `S.shc` (`{id,n,s,e,b,c}`) and are used in `S.shifts` / `S.rot` as `c_`+id. `SH` is a Proxy that lists them next to the built-in types: use `shWork(k)`, `shTimes(k)`, `shBr(k)` and `shn(k)`, never a hard-coded M/A/N list. A type that is still used on a day is only hidden (`x:1`).
- Every password field gets the "Show password" switch by itself (observer in the v2.42 block).
- Daily thoughts and one-minute stories (`M42`: s study, w work, c care, f family, g general) are our own texts and labelled as made up. Quotes by real people only if they are public domain and the source is certain.
- On iPhone and iPad as a Home Screen app, the system blurs a strip at the top: controls there must sit below `--edge` (v2.41.1).

## Timer notifications (v2.43)
- Web push at the end of focus and break: edge function `timer` (Supabase), tables `push_timers`, `push_conf` (VAPID keys, never expose), `push_rate`, cron job `timer-push` every 10 seconds. The server gets only the push address, the end times and the language, and deletes the row when the timer is finished or cancelled.
- The timer itself survives closing the app (`localStorage['ls27-timer']`); `ls27-push` marks a device with notifications on. Then the local "hidden" notification is skipped, so that nobody gets two.
- The payload uses the Declarative Web Push format; `sw.js` shows the same payload in other browsers.
- Home Screen web apps on iOS have no Live Activities and no picture-in-picture: do not promise a running countdown outside the app.

## Theme kits, example pages and realistic tapes (v2.44)
- Every scrapbook theme has a kit `K` in the v2.44 block (pictures, plants, objects, papers). 32 layouts `LY` turn each kit into example pages with the keys `h_<theme>_<0-31>`. A new theme needs a kit, `TPAL`, `darkAcc`, tapes in `TT` and texts in 11 languages.
- Realistic tapes: `data/tapes.json` (`tp`: 120 px high tiles that repeat sideways), used as `pt:'R'+key`. Groups tgBloom, tgPat, tgLace, tgWashi, tgPaper. Fabrics, lace and plants only from pieces already credited in `data/PHOTO-CREDITS.md`.
- Classics (`cl*`): own arrangements of works by composers dead for more than 100 years, never a recording.

## Shopping and spending (v2.45)
- The list is `S.L.grocery` (`{id,t,a,q,c,d,p,bd}`: estimate, quantity, category, bought, paid price each, date). A bought item with a price has exactly one expense `x`+id in `S.L['var|YYYY-MM']` (`link(e)` keeps both in step). Clearing bought items keeps the expenses.
- Expenses carry `c` (category key) and `dt`. `S.shm` remembers category and last price per name. Never count an item without a price.

## The app fits its user (v2.46)
- `S.me` = `{q,f,x,g,lm,only,d,no}`: answered, fields (index in `X46[lang].f`, at most 2), free text, goals, `l` learn / `r` read / `b` both, hide sections that do not fit, day answered, "later". `lm()` falls back to the role. View `#fit`; the same questions are in the onboarding (`FITQ`).
- `hid(k)` leaves sections out of the menus only (getter on `GROUPS[i][1]`). Data, links and search keep working. A new planner section that suits only some people needs a rule there.
- A field has: name, 5 subjects, 2 tips, 2 thoughts, story title, story (made up by us). A new field needs all of it in 11 languages.
- Ready-made plans write real to-dos (`id` starts with `S.plx.id`), undo removes only open ones.
- Developer view: seven taps on the version card in Settings set `S.dev`; then every group's tools are open (`tier()` = 2, `hid()` = false). New role-based tools must respect `S.dev`. Never use it for paid content.
- Bookshelf `S.L.lbooks` `{id,t,au,s,p,n,r,nt,u}`. Book ideas `B46`: title and author only. Never add covers, blurbs, quotes, ratings or affiliate links; Project Gutenberg only for the flag "older book", as a link to a search page, never to a file.

## Everything stays in step (owner rule)
- Every release updates, in the same commit and in 11 languages: guide (`gSteps` + video), start questions if they are affected, "About us" with vision and mission (`AB47` block: `e_*`, `f_*`, `visionX`, `mission`, `dMission`, `forWho`), the ecosystem page (same keys), help search and FAQ, what's-new entry and `DVL`. Read the About page once per release and correct what is no longer true.
- Links only to official, clearly named sources; books only to publisher, library, open textbook project or shop. Never pirated copies.

## Developer button (v2.47)
- `S.devb` marks the owner's account (seven taps on the version card in Settings, once; it syncs). Only then the button `#dvBtn` shows on every page and `#dev` opens. Never show it to anyone else; everyone else gets the parts that fit their role and changes the role in Settings or `#fit`.
- EVERY release: add its changes at the top of `DVL` in the dev block (`n` new, `c` changed, page, de, en, id), and check whether the start questions (`qs`, `FITQ`, view `#fit`) need a new or changed question, together with the guide.
- "View as" keeps the owner's own answers in `S.dvp` and puts them back.

## Nursing library (v2.47)
- View `#plib`, only for nursing workers and nursing students (`TIERX()===2`, so also `S.dev`); for everyone else it stays out of the menus. Texts in `data/pflege.json` (`law`, `std`, `med`, `mea`, `pln`, `sis`, `src`, `news`), always `German|English|Indonesian`; the interface is in 11 languages.
- Own wording only. Never copy texts from DNQP, Rote Liste, Fachinformationen, package leaflets or textbooks: title, edition year, our own short explanation and a link. Never give doses. Do not link patienteninfo-service.de (private, non-commercial use only).
- Links only to the rights holder's own or an official page that is free to read. No affiliate links, no logos, no hint at a partnership.
- Check the edition years of the expert standards and the laws at least twice a year (DNQP overview PDF, gesetze-im-internet.de) and update the date in the note `X47[lang][4]`.
- Care plans `S.L.npl` `{id,p,pr,rs,z,m,d,e}`: initials only, encrypted like everything else. Own notes `S.pln[key]`.
- News: `.github/workflows/pflege-news.yml` runs `tools/pflege-news.mjs` every morning, which writes only title, date and link of nursing items from the RSS feed of the German health ministry to `data/pflege-news.json`.

## World recipes and BMI (v2.48)
- View `#recipes`, texts in `data/recipes.json` (`ing`: allergen flags + name in 11 languages; `r`: country, type, occasions, minutes, servings, name, de/en/id name, ingredients, steps de/en/id, waiting minutes). Own wording and simple home versions only, never copied recipe texts or photos. Flags `g e m n p s f c a` = gluten, egg, milk, nuts, peanut, soya, fish, shellfish, sesame; `x` = meat. A new recipe must have the same number of steps in all three languages; keep it free of pork and alcohol or say so clearly.
- Occasions `x o r b n l p` = Christmas, Easter, Ramadan/Eid, birthday, New Year, Lunar New Year, party. Own recipes `S.L.myrec` `{id,n,ing,st,mi,sv}`, favourites `S.rfav`, preference from the start questions `S.me.rc`.
- Ingredients go to `S.L.grocery` with the amount in `am`; ticked ones stay out.
- BMI classes (`B48` data in the same block) follow the WHO; links only to WHO, German federal health pages, NHS and the Indonesian ministry of health. Never turn it into advice on losing weight.

## Make & learn, study and work tools, poems (v2.49)
- View `#skills`, texts in `data/skills.json` (`category, level, minutes, name de/en/id, materials de/en/id, steps de/en/id`). Own wording, never copied patterns or photos; US crochet terms in English. Same number of steps and materials in all three languages. Ticked steps `S.skd[key]`, preference `S.me.sk`.
- Study tools in `V.study`: `S.sg` (grade goal), `S.L.srcs` (sources); the text for the talk timer is never saved. Work tools in `V.work`: `S.lv` (leave; days `V` in the shift plan count), `S.L.mtg` (meeting notes), messages in de/en/id.
- Poems (`P49` data in the same block): original language only, authors dead for more than 70 years (Spain 80), and also free in the USA (published before 1931, or already free at home in 1996). Chairil Anwar is left out for that reason. Never a modern translation, never a line whose source is not certain. Always with the author's name.

## Type or write by hand (v2.50)
- Every large text field with a stable key (`data-f`, `data-d`, `data-snf=body`, `data-pln`, `data-bk=nt`, `data-pf`) gets the switch "Aa / pen" by itself (v2.50 block). A new textarea with one of these attributes needs nothing more; one with a new attribute goes into `SEL` and `keyOf`. Text boxes inside a `<form>` stay typing only.
- `S.hw[key]={h,g,p}` (page height, line gap in 1/4000 of the width, paper) says that a field has handwriting; the strokes are in ink files `ink:<id>` listed in `S.hwd[bucket]` (half a month per file for days, 8 files for the rest, because an account has room for 300 files). They are encrypted, synced and backed up like the PDF ink (`INKX.ids/is/all/put`). Never put strokes into `S`.
- `S.hwm` (a/t/h) and `S.hwf` (finger writes) belong to the device. Automatic = handwriting first once a pen was used on this device (`ls27-pen`).
- Handwriting is never converted to text; do not promise it.

## Weekly menu, foods to leave out, classic cookbooks (v2.51)
- `S.mpl` `{date: recipe key}`, `S.mpn` servings, `S.mpe` what was entered as dinner (typed text is never overwritten), `S.rno` flags of foods to leave out (`x` = meat, else the allergen flags). Code: `R51` next to the recipe block.
- Recipes with a 15th field `[book, title in the book]` are written after a public-domain cookbook in `b` of `data/recipes.json` (title, author, years, Project Gutenberg number). Only authors dead for more than 70 years whose original text was read. Our own wording, metric amounts and oven temperatures; say in the steps what differs from the book (sugar, pork, alcohol, baking powder). The link goes to the book's page at Project Gutenberg, never to a file. Never use a translation whose translator is unknown.
- `#dvBtn` sits in the top bar (sidebar from 901 px), never floating over content. Nothing new may float over forms.
- `.add` rows: the button fills the line when it wraps.

## Recipe page (v2.52)
- A recipe opens as its own page inside `#recipes` (`history.state.r52` = recipe key, so the back gesture closes it). `page(r)` in the recipe block, helpers in `R52` before it.
- Steps contain marks: `{i|word}` = amount of ingredient `i` before the word, `{i~|word}` = after it in brackets, `{i*|word}` = only bold, `{i^|word}` = raw weight of something served cooked (rice); a number directly before `{i*|` and amounts in ml/tbsp of water grow with the servings. Every ingredient must be marked once in de, en and id. `noun()` picks singular or plural.
- Field 16 (`r[15]`) is the tip `de|en|id`, our own words. A new recipe needs one.

## Food prices (v2.53)
- `PD` in `R52`: per ingredient pack size (g, ml or pieces), pack price in Germany (EUR, ordinary supermarket level of December 2026) and in Indonesia (Rp), Eurostat food group 1 to 9 (`CP0111` to `CP0119`), 1 = usually at home, grams per piece. A new ingredient needs a row. The rows are our own estimates after published prices: always shown as "approx." with the note, never as a shop's price.
- The bar shows what a purchase costs: whole packs for fresh food, only the used amount for things usually at home. The note shows used amounts only and everything bought new.
- `data/prices.json`: `p` food price level by country (Eurostat, EU27 = 100, 2025; renew every summer), `i` change per group since 2026-11, `fx` ECB rates, `m` last month. `.github/workflows/food-prices.yml` runs `tools/food-prices.mjs` every Monday. Indonesia is not in Eurostat: check its prices by hand against PIHPS of Bank Indonesia and change the date in `note()` and in the texts.
- Country: `S.pland`, otherwise the time zone. No figure for countries without official data. Check the German base prices at least twice a year.
- Shopping list: `ap` = our estimate; it follows the amount until the person changes the price. The price a person last paid (`S.shm`) always wins.

## Nursing exam practice (v2.54)
- View `#exam`, only for nursing workers and nursing students (`TIERX()===2`), like `#plib`. Data `data/pquiz.json`: `q` `[id, source, question, [right, wrong, wrong, wrong], reason]`, `c` cases, `src` sources, `info` facts about the exam with the section of the PflAPrV. First letter of the id = competence area (a to e = I to V). All texts `German|English|Indonesian`; the right answer always stands first in the file and is shuffled on screen.
- A new question needs a source that was really read (law, DNQP extract, guideline, RKI, gesund.bund.de), our own wording, three plausible wrong answers of similar length and no doses. Never copy real exam questions, never call them official. Do not reuse an id: progress is stored under it.
- `S.pqz[id]` = `[times, 1 if right last time, date]`, `S.pqd` exam date, `S.pqt` translation shown. Own answers to cases are notes `S.pln['x:<case>:<n>']`.

## Tester codes (v2.55)
- Settings card `#tcCard` and invitation link `…/#test=CODE`. Table `vouchers` (hash of `lifesystem-voucher|CODE`, label, kind, max_devices, active) and `voucher_uses`; RPC `redeem_voucher(code, device)` answers `tester`, `bad` or `full`. Only hashes are stored; never write a code into the repository.
- `S.tst` marks a tester. Testers have their own account and role and never get the developer view (`S.devb`). The app is open to everyone at the moment, so a code unlocks nothing extra yet; if content is limited later, check it on the server.

## Where an account lives (v2.55.1)
- Owner rule (23 Dec 2026): a new account syncs automatically. The required tick at sign-up (`LGX[0]`) is the consent to encrypted online storage and is never pre-ticked; `name=local` is the opt-out. If the server is not reachable, `S.syw` keeps the wish and it is retried. An older device-only account cannot sign in elsewhere: the message `SX[23]` and the card `#syHub` on Start say so.
- Without reset by email (v2.57), a forgotten password needs the recovery code or an open device; the code can be sent to one's own address by the mail app (`mailto:`).

## Help questions (v2.55.1)
- Every release also checks the questions in `R1[lang].faq` (page `#help`): does an answer no longer fit, or does the new feature need a question? The guide step of a changed feature is rewritten as a whole, not extended by one more sentence.

## Blocks, ten more themes, fonts and frames (v2.56)
- Element `type:'block'` `{k,ti,tx,d,n,mo,mk,c,bk,pal,hd,fo}`: `k` one of 16 kinds (`KINDS`), `d` = filled cells, `tx` = lines (one per row, `|` between table columns, `;` inside week and four fields), `mo` = month, `mk` = mark. It is drawn 1000 units wide by `body()` and scaled. Cells carry `data-bc`; a tap (not a drag, not in pen mode) goes to `tapCell`. A new kind needs an entry in `KINDS`, `RATIO`, `ROWS`, `SAMPLE`, `body()` and a name in `J56[lang].b` in 11 languages.
- Layouts 32 to 51 in `LY` use the letter `K` (block). 46 and 47 are spreads (`TWO` and the pattern in `lzFill`). Group `gTrk` shows each of them in five themes.
- Pictures `ma_t_<nr>` in `data/atlas1-3.json` (`m:` in the kits), groups `at_*`, all Smithsonian CC0, credits in `data/PHOTO-CREDITS.md`.
- Photo frames with their own outline: `FR56`; looks: `LOOK` (colour matrix, `e.lo`); shapes: `SH56`; `e.fl` = mirrored.
- Fonts: key in `CRFONTS`, file in `fontFiles`, `@font-face`, licence file in `fonts/` and the list on the Legal page. They load when used, they are not in `ASSETS`.

## Password reset by email (v2.57)
- Owner's choice (23 Dec 2026): for everyone, can be turned off. `S.er` = 1 on, 0 off, undefined = account from before v2.57 that has not been asked (card `#erHub` on Start). New online accounts agree with the required tick at sign-up (`LGX[0]`). Never set `S.er` to 1 without that consent.
- Edge function `mail` (`ready`, `keep`, `off`, `state`, `send`, `check`), tables `email_reset`, `email_codes`, `email_log`. The server keeps the recovery code locked with a key from the Supabase vault, emails 8 digits (30 minutes, 5 tries) and gives the code back in exchange. The new password never reaches the server. `send` always answers the same, so that nobody can find out who has an account.
- Because of this, never write "only you can open your data" without "if reset by email is off". The privacy text on the Legal page says what the server keeps.
- Emails go out through info@pflegiora.de (IONOS, port 465). The mailbox password is only in the Supabase secret `SMTP_PASS`; never write it anywhere else. Without it `ready` is false and the app shows the recovery code form only.
- `localStorage['ls27-er']` remembers for 30 minutes that a code was asked for, because iOS may close the app while the person reads the email.

## Journal and Planner (v2.58)
- Texts in `J58` (`u` labels, `p` 21 questions of the day, `s` ways to write), code in the block after it. All own wording, 11 languages with the same number of entries.
- `fold(key,title,status,body,open)` makes a card that opens on tap. `S.fd` remembers it on this device (it is in `DEV`); keys starting with `w:` are kept only until the app closes. New long parts of Today, Week or Journal go into a `fold`, not into another open card.
- A day counts as written with text in `S.days[d].journal` or ink in `S.hw['d:<date>#journal']`. Ink cannot be searched: never promise it.
- Weekly review: `wrw|`, `wrc|`, `wrn|` + first day of the week; the old field `wrev|` still shows when it has content.
- Goals: steps `e.ms` `[{id,t,d}]`; with steps `e.p` is worked out from them, without steps the slider sets it.
- `#up58` (owner, 23 Dec 2026): arrow at the lower right, back to the top. It shows only after about one screen, and hides while someone types, over open sheets, in the scrapbook editor and the PDF planner.
- "Move to today" takes open to-dos of the last 14 days out of their day; it can be undone.

## Exam preparation from own material (v2.59)
- Owner's wish (23 Dec 2026): for every subject and job, not only nursing. View `#prep`, `#prep/<exam>`; texts `J59` (`u`, `pr` request for an AI app, `g` guide, `f` About). Shares labels with the nursing exam through `U54`.
- `GEN(pages, known, n)` makes the questions on the device with rules (definitions, gaps, numbers, headings), for every language of the material. The file is never stored or uploaded; only the questions are (`S.L.prx`, `S.L.prq`, progress `S.prz`). Never call them checked or official: the note `u[44]` stays on the page, and so does the advice `u[46]` to compare with one's own textbook (owner, 23 Dec 2026: page, result, guide, FAQ).
- No AI is built in. The person copies a request into an AI app of their choice and pastes lines `Q: R: W: E:` back. Built-in AI needs the owner's decision (costs, data protection) and a new consent.
- Files: PDF (PDF.js), .docx and .pptx (own small ZIP reader with a size limit), text. No OCR: do not promise reading scans or photos.
- The exam date is mirrored into `S.L.exam` as `pr`+id, so month and year show it.

## Varied themes (v2.60)
- Owner rule (23 Dec 2026): themes must be varied, creative and keep growing; no repeating the same theme or the same page in other colours. A picture is used in at most three kits, and two themes share at most about 20 % of their pictures.
- `ST60[theme]` = own shape and own title font. `LYS[theme]` = the pages a theme offers (13 signature + 8 paper + 6 tracker layouts, a different choice for each theme, signature pages first). All keys `h_<theme>_<0-86>` keep working for saved pages. A new theme needs an entry in `ST60`.
- Layouts 52 to 75 (72 and 73 are spreads) are drawn by `D60`: letters Y (shape), G (piece without tape), N (words), H (lines), U (tape), `R <frame>`; colours are places in the palette `TPAL[theme][4]`; text picks a readable colour for what lies under it.
- Pictures `ma_q_*` (`q:` in the kits) in `data/atlas4-7.json`, all Smithsonian CC0.

## Music engine and tidy menus (v2.61)
- Owner rule (23 Dec 2026): lots of variety in the timer music, also for men. Groups `mgLo2`, `mgJazz`, `mgSyn`, `mgWorld`, `mgSoft` in `MG` (names in `MGN`, same order). `GX` in the v2.61 music block plays a song from chord symbols, bass, drum pattern, melody and voices; the tracks are `g1*` to `g5*`, classics `cl*` in `G6`.
- Only our own compositions, traditional tunes and composers dead for more than 100 years, always in our own arrangement, never a recording. A new track needs a name in 11 languages and a value in `LV` (measured loudness, about .036 RMS above 200 Hz like the older tracks).
- Childish or flat drawn items are out of the menus (block "v2.61" before the events; earlier `HS`, `HT`): the drawings stay in the code because saved pages use them. Do not put them back into menus, lists or examples. The vibe question suggests themes from `VQT`; a new theme should be added there where it fits, and the answers must suit women and men.

## Playing and stopping music (v2.62)
- In the timer sheet and on `#focus` a tap plays at once, a second tap or Stop ends it. When the person ends it, use `MUS.quit()` (then the timer does not start it again in this round), never `musStop()` alone.
- iOS can leave the audio engine dead after a call or a long time in the background: `musStart` makes a new one (`fresh()`), and a check after .9 s does the same when the clock of the engine stands still. Stopping also disconnects the piece, so that it is silent in any case. Test music changes in WebKit too, not only in Chromium.

## Themes for everyone and food (v2.62)
- Owner rule (23 Dec 2026): the scrapbook must suit women and men, and show food and all kinds of art as well as nature and animals. Themes `garage`, `sport`, `camp`, `radio`, `pharmacy`, `kitchen`, `bakery`, `grill`; pictures `ma_q_2000` and up in `data/atlas8-10.json`: Smithsonian CC0, CC0 photos from Wikimedia Commons (4000+) and StockSnap (5000+).
- New themes go to the END of `K` (their place there decides which pages a theme offers; anything in front would change the older themes) and to the front of `NT` (order of the theme buttons).
- Photos: no recognisable people, no brand names, no war pictures.

## Music outside the app (v2.63)
- Owner's wish (23 Dec 2026): music and timer go on with the phone locked or in another app, with the study pet on the lock screen. iOS suspends Web Audio in the background, so `toFile` plays each track into a WAV file (150 s loop, made on the device, the last three kept in the cache `lifesystem-music`) and the audio element `UNL` takes over (`MUS.file`). The live version is only the first seconds and the fallback. A track must use the context it is given (`a`), never `AC`, and only `setInterval`/`setTimeout`, otherwise it is silent in the file.
- `card()` fills the Media Session: pet picture from `petArt(pet, activity, 0-2)`, a new pose about every 5 s while hidden (iOS shows still pictures only: never promise a smooth animation), timer as progress. `POSE` holds the activities (read, journal, scrap, me, rest); a new activity in `ACT` needs a pose. During the break a silent file keeps the card alive (`BG.rest`).
- Pause and play on the lock screen or headphones act on timer and music together (`lockPause`, `lockPlay`).
- Swiping the app away ends the music: say so in texts, never promise otherwise.

## Playlist, full-screen player, tour (v2.64)
- Playlist `S.pl` `{l:[track keys],m:minutes per piece}`; `'mix'` stands for it in `S.ftmus` and `S.mtrk` (`MIX`, `step(i)`). `MUS.on` is always the real piece. The next piece is written to its file a minute before its turn (`ready()`), because the live version is silent on a locked phone.
- `#mfull`: full-screen player with the moving pet. Lock screen widgets, Live Activities and full-screen moving artwork need an App Store app: do not promise them.
- Tour `#tour` (texts `T64`): a few words on what each button opens, shown once after sign-up (`S.btw`), again from Help and the guide. A new or changed main button needs a step there, in 11 languages.
- What's-new entries (`WN`): title and the news only; the button text is `WNOK`.

## What the pets do (v2.65)
- Owner rule (23 Dec 2026): the pets' activities must be very varied and suit the animal; in the break they sleep, eat their favourite food or relax. `LIFE[pet]` = work, games, food, rest; `POSE[scene]` = three pictures of `[x,y,w,h,colour]` on the 22 x 22 grid; `PLACE[scene]` = background. `poolOf` mixes them with what the person chose in the timer, `sceneNow()` changes about every 40 seconds and is the same on the lock screen, in the full-screen player and in the app.
- A new pet needs an entry in `LIFE`, a new scene three pictures and, if it is not in the room, a `PLACE`.

## Ready-made mixes and soft changes (v2.65)
- `RM` `[id, colours, pieces]`, names `RN`, 11 languages; `S.pl.r` = id of the mix that stands for `'mix'`, empty = the person's own playlist. `ql()` is what plays, `pl().l` only the own list. `sea` changes with the season. `fit()` puts mixes for today's mood (`moodsN`) and the time of day first; a new mix should be added there.
- Owner rule (23 Dec 2026): music comes and goes softly, never with a jolt. Pieces in a mix go from calm to livelier (sleep: the other way round). iOS does not let a page move the volume of an element, so fades are written into the sound: `blend()` (crossfade on "next"), `softEnd()` (stop, other piece); an automatic change waits for the quiet end of the 150 s file, so the minutes per piece are approximate.

## Scrapbook quality (v2.66)
- Owner rule (23 Dec 2026): nothing with an odd or ugly shape, nothing childish; the market is adults. After any change to kits or layouts, render the example pages of every theme touched and look at them before the release.
- Colour fields in the layouts are drawn as the shape `torn` (`TORN(e)`: torn edge, light rim, shadow, always the same for one id), fields at the page edge run over it. Layouts 63, 64, 65, 68, 69 and 74 are no longer offered (keys keep working). `LYS` lets paper pages and pages with colour take turns.
- `BAD66` lists pieces that are not used in example pages: heads without a body, toys, plain discs, blurred or unclear objects. Judge a new piece at full size before it goes into a kit.

## Sports themes and craft material (v2.67)
- Owner's wish (23 Dec 2026): winter and summer sports in the scrapbook, and always more stickers, tapes and supporting material from new free sources. Themes `icerink`, `skisnow`, `court`, `canoe`, `street`, `trail`, `surf`, `ribbons`, `oldkeys`; pictures `ma_q_6000` to `ma_q_8999` in `data/atlas11-15.json` (6000 and 7000: Smithsonian CC0, 8000: CC0 photos from Wikimedia Commons).
- Tapes from real ribbons (`v_`, group tgRib), lace (`l_7xxx`, tgLace) and wallpaper or fabric (`q_`, tgBord) are in `data/tapes2.json`; new tapes are added at the end of `TM`. `TT[theme]` decides which tapes come first.
- `XG67`: sticker groups with their own name that belong to a theme (patterned papers, empty frames, stamps, buttons, tassels, fans, desk, cards). A new group needs a name in 11 languages and a place in `FIRST`.
- Keys, buckles and frames must be see-through where there is a hole: check cut-outs on a coloured ground.

## Safety (v2.68)
- IMPORTANT: the policy in the head of `index.html` allows only the one inline script with the right SHA-256. After ANY change to `index.html` run `node tools/csp.mjs --write`; a wrong value is a blank page for everyone. The App check and the release script run `node tools/csp.mjs`. One `<script>` only, no inline `on...` handlers, no `eval`, nothing from other servers.
- Everything a person types or imports goes through `esc()` before it becomes HTML; addresses also through a check for `https?:`. Test hostile values (`"><img class=xss src=x>`) when a new field is shown anywhere.
- Page `#safe` (texts `X68`): link check `CHK` (address only, on the device), rules, first steps, official help per country `HP68`. Phone numbers only from the official page itself, really read; check them twice a year. Turkey is missing because no official page could be read.
- `guard` catches every tap on a link to another site: hosts in `TR68` open at once, all others show the real address first. A new link in the app or in `data/` needs its host in `TR68`, and only official, clearly named sources belong there. Never write that a link "is safe": the check can miss something.

## Knowledge library (v2.69)
- View `#wiki` for everyone (texts `X69`, 11 languages). Data `data/wiki.json`: `s` sources `{key:[name, link]}`, `w` words `[topic, source, name de, en, id, explanation de, en, id]`, `d` places to look `[topic, link, name, de, en, id]`. Topics `TK69`.
- A new word needs a source that was really read, our own wording (two or three short sentences) and all three languages. The English name is the key of a saved word (`S.wks`): do not rename it. Own words `S.L.mywd` `{id,t,x}`.
- Every link needs its host in `TR68`. Official or clearly named public sources only, no partnership, no affiliate links.
- Numbers that change must be checked every January and July: minimum wage, mini-job limit, contribution ceilings, pension contribution (BMAS), deposit protection, PTKP, tax (basic allowance, employee deduction, commuter allowance, rates: the reform for 2027 was not passed when written on 23 Dec 2026), value of a pension point (every July). Then update the date in `u[14]`. Never doses, no diagnosis, no legal or tax advice.

## Smooth pets (v2.70)
- Owner rule (23 Dec 2026): pixel art only where the pet is small. Large views (`#mfull`, `#restov`, lock screen) use `SMOOTH.draw(ctx, size, pet, scene, seconds)`: soft vector drawing with paws that do the work. Any `<canvas class="pt70">` shows the current pet and scene by itself.
- A new scene needs an entry in `SC` inside `SMOOTH` (place `p`, behind `b`, front `f`, in the hand `g`, paws `a`, eyes `e`) and three small pixel pictures in `POSE`. A new pet needs ears `E`, `tail`, `mark` and a row in `LIFE` (4 kinds of work, 6 games, 2 foods, 2 ways to rest). A scene lasts 24 seconds and must not come twice in one round (`poolOf`).
- In the timer sheet the link to the focus room stands at the top (owner, 23 Dec 2026).

## Indonesian course (v2.71)
- View `#indo`, `#indo/<n>` for everyone (texts `X71`, 11 languages). Data `data/indo.json`, a list of lessons in order: `l` level, `t` [Indonesian title, de, en], `g` grammar [de, en], `w` words `[Indonesian, de, en]`, `d` conversation `[speaker, Indonesian, de, en]`, `c` culture tip [de, en]. Explanations only in German or English (`S.idl`).
- A word is the key of its progress (`S.idw[word]` = [box 0 to 6, day it is due]): each word only once in the course, do not rename it. Lessons done `S.ido[n]` = best result in percent, by position: add new lessons at the END of the list or move the saved progress with them. Own sentences: field `indo|n`.
- Listening uses the voice of the device (`speechSynthesis`, id-ID). Without an Indonesian voice the page says so and leaves out the listening tasks. Never use another language's voice.
- Our own wording. Never promise native level from the app alone: the note about real conversations stays.

## Interactive course (v2.72)
- Owner rule (23 Dec 2026): the course must be interactive and motivating. `#indo` opens with "Today": review, one part of the next lesson, one conversation; "Continue" starts the first one that is not done. Never compare the app with another language app in a text.
- A lesson has three parts (`steps(n,p)`): two with new words, one with the conversation. `S.idp[n]` = parts done while a lesson is running, `S.ido[n]` = finished. Kinds of task: `i` text, `n` new word, `p` pairs, `f` gap, `d` listen and build, and `m o l t s w` as before.
- Conversations and daily tasks: `data/indo-talk.json` (`t`: level, title, scene, `d` = lines `n` with three answers `o`; the first is right, the two others carry an explanation de/en; the last line has no answers. `m`: one task per lesson, same order). A new lesson needs a task. Results `S.idt[i]` by position: add at the END. Wrong answers must be real mistakes learners make, with a kind, short reason.
- Days: `S.idd[day]` = bits (1 review, 2 lesson, 4 conversation, 8 speed round); one free day in seven does not break the row. Never add guilt, hearts or lost points.
- Own voice: `MediaRecorder`, only in memory, deleted when the person goes on, never saved, uploaded or judged. Do not promise a pronunciation check.
- A word moves up at most once a day (`mark`).

## Every page checked by eye (v2.73)
- Owner rule (23 Dec 2026, "always remember"): every example page, template and sticker is really looked at before a release. Nothing odd, ugly or unclear may go live. After any change to kits, layouts or colours render all offered pages of the themes touched and look at them.
- Layouts 76 to 86 replace 54, 56, 60, 61, 62, 66, 70 and 75, which are no longer offered (keys keep working). New layouts go to the END of `LY`, with a title in 11 languages, and into `G` in `LYS`.
- Notes stand on white or cream paper only; butter, blue and other tones are layers behind. Large colour fields are dusty shades (`D60`, letter Y).
- When a kit has no unused piece left, `pick` borrows from the sister list (P and V, F and O) before it repeats one. Aim for at least five pieces in F and O together that people recognise at once.

## Art themes and tidy menus (v2.74)
- Themes `glaze`, `screens`, `nouveau`, `openair`; pictures `ma_q_9xxx` (a letter at the end = another crop of the same work) in `data/atlas16-19.json`, all Smithsonian CC0. Stencil patterns belong to the group `xgPaper`.
- `HXS` lists stickers that no menu offers any more (heads without a body, cut-off animals, paper dolls, private letters, syringes, weapons, unclear objects), `HT` in the last block before the events does the same for old example pages. The pictures stay in `data/`, because saved pages use them. Never put them back; add a key there instead of deleting a picture.
- Never offer a stamp, letter or photo with signs of a hateful regime or a private address: read what is written on old post before using it.

## Newspaper cuttings, sticky notes, groups that fit (v2.75)
- Owner rule (23 Dec 2026): a sticker group holds only what its name says. `RG` in the v2.75 block moves a key to its right group for every menu; check each new picture against the group name (all 11 languages) and add a key there when needed.
- `ma_nw_<en|de|id>_*` (`data/news-*.json`, groups nwEn, nwDe, nwId) are drawn newspaper cuttings with our own sentences; `ma_nt_*` (`data/notes.json`, ntA, ntW) are sticky notes. They show in every theme, the person's language first. Generator: `/mnt/project-files/app/v2.75/clip/`. Never quote a real newspaper or a modern author.
- Drawn tapes `x_*` in `data/tapes3.json`, own designs.
- `render()` keeps the place on the page when the same page is drawn again; do not add a `scrollTo(0,0)` to an action that stays on its page.
- New poems: check the wording in at least one printed or public source before adding a line; Indonesian pantun are traditional.

## Fashion, school and season themes (v2.76)
- Themes `modenow`, `retrofash`, `salon`, `campus`, `bloomrain`, `orchard`, `autumnart`, `fireside`; pictures `ma_q_10000` to `ma_q_14999` in `data/atlas20-27.json`, one file per theme, all Smithsonian CC0. A letter at the end = another version of the same work (`L` photo on torn paper, `s` fabric swatch with pinked edge, `b` cut out).
- Hats from museum dummies are shown without the dummy head. No brand names, no names of private people, no pieces that make fun of a people: read labels and lettering before a new piece goes in.
- Tapes `y_*` in `data/tapes4.json` are strips of real fabrics, quilts and book covers from the same works. Owner's wish: motifs of a new theme also come as stickers and tapes.
- Typing on paper (owner, 24 Dec 2026: typed text must always fit its note exactly): `NB76(key)` gives the writing box of a sticker in 1/100 of the picture, for lined papers also first line, step and number of lines. `e.nt` text, `e.nf` font, `e.na` alignment, `e.nc` colour, `e.ns` largest size. `ntFit` picks the size so that everything stays inside. A new blank note, label or paper needs a box there (check it by eye), dark papers also go into `NDK`. Text boxes on a paper are kept inside by `keepOn` (`e.fm` = wished size, `e.br` = break long words).

## Material that goes with the theme (v2.77)
- Owner's wish (24 Dec 2026): the material must match the look of each scrapbook theme. The first sticker group `tone77` ("Goes with this theme") shows 13 writable papers in the theme's colours and 12 patterned papers; matching tapes come first under Tape.
- `tn_<theme>_<0-12>` are ivory papers (`B77`: paper, place in the palette, share of white) tinted by a colour matrix, drawn when needed. Saved pages use these keys: add new ones at the END of `B77`, never reorder. Writing box and light or dark writing come from `TONE77`.
- `P77` (papers `ma_q_15000` to `ma_q_16643`, `data/atlas28-29.json`) and `T77` (tapes `w_*`, `data/tapes5.json`) were matched by colour distance in Lab to `TPAL` and checked by eye. A new theme needs a row in both. They are kept apart from the kits `K` and `TT`, so that example pages do not change.

## Course only for those who choose it, new path (v2.78)
- Owner rule (24 Dec 2026): the Indonesian course is hidden unless the person answers Yes to the question in `FITQ` (`S.me.ind` = 1). `INDOX()` decides for menu, Lernen, guide, About, help and page search; earlier learners (progress stored, no answer) and the developer view see it. `#indo` stays reachable and offers to switch it on. Any new place that mentions the course must ask `INDOX()`. What's-new texts stay neutral. The course step must stay the LAST step of the guide, so that the video numbers fit when it is hidden.
- Owner: the course must be simple. One big button; everything else sits in the closed part "More practice". Do not add new cards to the course page.
- `data/indo-path.json`: stages `{t:[id,de,en], s:[{t:[de,en], h:[de,en], w:[[id,de,en]], d:[[id,de,en]]}], k:{s:[de,en], d:[...]}}`, five steps and one conversation each. Four (at most five) new words per step and four sentences that use ONLY words taught so far. Source and checking script: `/mnt/project-files/app/v2.78/path.txt`, `mkpath.py`. The first answer of a conversation is right, the second is a real learner's mistake with a short reason.
- Progress `S.idn[stage*10+step]` (5 = conversation): new stages go to the END. A conversation with at most one mistake marks the whole stage as done.
- Names of scrapbook themes must be honest: "today" only for what people really wear now.

## Indonesian after KBBI (v2.78.1)
- Owner rule (24 Dec 2026): Indonesian must be checked against KBBI (Badan Bahasa). Every new Indonesian text, in the app and in the course, gets the word check `/mnt/project-files/app/v2.78.1/` (`d.py` lists words that KBBI does not know, `e.py` lists forms that KBBI marks as "tidak baku"). The word list itself stays out of the repository.
- Use the KBBI word where there is one: tautan (link), peramban (browser), daring/luring, templat, pewaktu (timer), daftar putar (playlist), sif (shift), kiat (tips), papan ketik, peretas, faktur, cadangan, situs web, prangko, stoples, strok, seriawan, disinfeksi, entakan, tik (not "ketik").
- Kept on purpose, because KBBI has no usable word or it is a name: email, scrapbook, planner, sticky note, washi tape, tape, vintage, Journal, Planner, Scrapbook, Lernen.
- Each word of `data/indo-path.json` is `[id, de, en, note de, note en]`: a short explanation of meaning and use in our own wording, checked with KBBI, never its text. The card of a new word shows the note and one sentence with the word (`ex8`). A new word needs both, and at least one sentence of its step must contain it.
- Everyday words in the course carry the KBBI form (`· KBBI: …`).

## Gowns fit for a princess (v2.79)
- Theme `royal` (owner, 24 Dec 2026): real gowns of the 18th and 19th centuries. Pictures `ma_q_17xxx` in `data/atlas30-31.json`, tapes `z_*` (lace, dress silk) in `data/tapes6.json`, all from The Metropolitan Museum of Art, only objects with `isPublicDomain` (CC0). A letter at the end = another version (`g` gown cut out without the dummy, `L` photo on torn paper, `s` swatch).
- A gown is cut out only when the dummy can be removed cleanly: no floating hands, no heads, no notches at the waist. Otherwise it stays a photo.
- New sticker groups `xgShoe`, `xgJew`, `xgDress`; fans, chandeliers and swatches joined `xgFan`, `xgDesk`, `xgPaper`.

## German classics (v2.80)
- Owner's wish (24 Dec 2026): many more German dishes. 52 added at the end of `data/recipes.json`. Source text and generator with checks (every ingredient marked once in de, en, id; same number of steps; unique name): `/mnt/project-files/app/v2.80/` (`r.txt`, `ing.txt`, `gen.py`). Add recipes there, never by hand in the JSON.
- Allergen flags now also `k` = celery (celeriac, stock) and `u` = mustard (mustard, pickled gherkins, sausages). A new ingredient gets them when it usually contains them.
- Sausages are always "poultry sausages (no pork)", because some poultry sausages contain pork fat or a pork casing.

## PFLEGIORA Pflege, its own area (v2.81)
- Owner's wish (24 Dec 2026): nursing content and general content are separate areas in the same app. Area key `pflege` in `AREAS`, `ANAV`, `AICO`, `AART`; views `pflege` (home), `pwords` (glossary, flashcards, quiz), `plib`, `exam`, `ptools`. Anything new about nursing goes there, never into Lernen.
- `PFV()` = visible (`TIERX()>0`): nursing roles see everything, the health role glossary and tools. For everyone else it is out of menus, start page, search and tour; `#pflege` explains how it opens.
- `PFM=1` while a page is drawn makes `tier()` 0, so Lernen, subjects and `d_learning` are always the general version; `PFM=2` takes the word parts out of the old Lernen page. A new wrapper around `V.learn` must stand before the v2.81 block.

## Fashion 2026 (v2.82)
- Owner's wish (24 Dec 2026): what young people really wear now. Theme `now26`. Clothes, tags, patches (`ma_q_18000` to `18099`), cloth swatches (`ma_q_182xxs`) and tapes `n_*` (`data/tapes7.json`) are our own drawings; generator `/mnt/project-files/app/v2.82/` (`tex.py` cloth, `gar.js` cuts, `wr.py` wrinkles, `craft.js` tags, `tape.py`). New garments are made there, without brand marks.
- Photos `ma_q_181xx`: CC0 photos from Wikimedia Commons, in `data/atlas33.json`. No faces, no readable brands: crop them away.
- Groups `xgWear` (clothes of today) and `xgTag` (tags, receipts, patches). Look once a year whether the theme is still true to its name; a later year gets its own theme.

## Pictures for the crafts (v2.83)
- Owner's wish (24 Dec 2026): text alone does not teach a craft. Crochet, knitting, thread and fabric projects have a picture and an explanation for every step. `data/craft.json`: `t` = techniques `{key:[[de,en,id],[[picture,de,en,id]]]}`, `p` = projects `{key:[[picture,[techniques],de,en,id]]}`, one entry per step of `data/skills.json` (a new step needs one too). Pictures `data/craft/*.webp` (1000 x 750), all drawn by us.
- Generator `/mnt/project-files/app/v2.83/`: `yarn.py` (3D yarn), `cro.py` crochet, `kni.py` knitting, `tex.py` embroidery, mending, macrame, `cap.py` texts. Cream = what is already there, red = what happens now; right-handed; only numbers and measures in a picture, never words, so that it works in every language. Look at every picture at full size: over and under must be right.
- When a picture changes, raise `?m=` in `pic83`, because the pictures are kept across releases.
- Crochet terms: English = US terms, Indonesian "merenda", never "hakken" alone.

## Course: thirty stages (v2.84)
- Owner's wish (24 Dec 2026): much more material, so that the learner can really speak Indonesian. `data/indo-path.json` has 30 stages. Sources `old.txt`, `new1.txt` to `new4.txt` and the checker `mk.py` in `/mnt/project-files/app/v2.84/`: a sentence or conversation may use only words taught so far, every new word must stand in a sentence of its step, 4 to 6 words and 4 sentences per step. KBBI check: `r88.py`. Proverbs in the wording of KBBI where it has them.
- The page shows five parts (`GR84`, names from `X71[lang].l`), only the current part and stage are open, steps are counted inside the part. New stages go to the END; more than 30 belong to the last part or need a new entry in `GR84`.
- Casual words (nggak, udah, banget, gue, lo ...) always carry the KBBI form in the note.

## Beautiful paintings (v2.85)
- Owner (24 Dec 2026): beautiful art comes first, above all paintings with a lady in them. Themes `muse` (portraits) and `plein` (Impressionists); pictures `ma_q_19xxx` in `data/atlas34-35.json`, tapes `oi_*` in `data/tapes8.json`, all Metropolitan Museum of Art, only `isPublicDomain` (CC0), painters dead for more than 70 years. Generator `/mnt/project-files/app/v2.85/` (`plan.py` choice, `cut.py` shapes).
- Letters: `L` print on torn paper, `d` detail, `c` figure cut out with a paper rim, `v` oval, `m` stamp shape, `f` inside a real old frame. The colours of a painting are never changed, no text or person is added. A figure is cut out only when arms, hands and head are complete.
- No nudes and no bared breast, no children in revealing clothes.
- Groups `xgLady` (figures), `xgArt` (framed), `xgPst` (small stamps) are for paintings only.

## Reading patterns, finer craft pictures (v2.86)
- Owner's wish (24 Dec 2026): craft pictures finer and clearer, and an explanation of how to read a crochet or knitting book: this symbol, this code, this meaning. Part "How to read a pattern book" on `#skills` (`book86()`), texts `X86`, data `data/pattern.json`: `v` symbols (strokes, filled), `s` symbols `[key, picture, code de, US, UK, name de, en, id, meaning de, en, id]` for `h` and `k`, `a` abbreviations `[h/k/b/w, de, US, UK, meaning de, en, id]` (`w` = only for the typed line), `e` examples with chart geometry, `r` rules. Several spellings of a code are separated by ` / `.
- Generator `/mnt/project-files/app/v2.86/`: `pat.py` (texts, symbols, charts), `sym.py` (pictures `y_*`), `yarn.py`, `cro.py`, `kni.py`, `tex.py` (all other pictures; they replace the v2.83 files).
- Symbols follow the common international chart symbols, drawn by us; always say that the key in the person's own book decides. US and UK names differ (US dc = UK tr): never mix them. In Indonesian say "knit" and "purl", because books use "tusuk atas/bawah" both ways.
- What a person types there is read on the device and not stored.

## Pictures for every project (v2.87)
- All 22 projects on `#skills` have a picture and a short explanation (de, en, id) for every step. A new project needs both before the release. Pictures `data/craft/<letter>_<1-5>.webp` (1000 x 750): z mini-zine, n notebook, c corner bookmark, f pressed flowers, k calligraphy, s sketch, w watercolour, p photo walk, m stop motion, t touch typing, j jar, y T-shirt yarn, g gift wrap.
- Generator `/mnt/project-files/app/v2.87/`: `kit.js` (small 3D studio on three.js, soft light, arrows, numbers), `paper.js`, `draw.js`, `photo.js`, `up.js` (one function per picture), `run.js FILE keys samples`, `cap.py` (texts). three.js is only used to draw the pictures, it is not part of the app.
- Red = what is cut or done now. Only numbers and measures in a picture; on the keyboard only letters that sit in the same place in German and English layouts (no Y, Z).

## Water without a limit (v2.88)
- Owner's wish (25 Dec 2026): more than 8 glasses. `S.days[d].water` = glasses drunk (`wCount`, up to 99), `S.wg` = own daily goal (`wGoal`, 1 to 30, 8 at the start). `waterCard(day)` draws both. Never calculate with a fixed 8 and never call the goal a health recommendation.

## Large nursing glossary (v2.89)
- Owner's wish (25 Dec 2026): as many nursing terms as possible. The first 427 stay in `GL` in `index.html` (their German word is the key of `S.known`, their position the key in `data/glossary-langs.json`: never reorder or rename). Everything else is in `data/pgloss.json`: `o` = topic, source and explanation for the old terms, `w` = new terms `[topic, source, de, en, id, explanation de, en, id]`. `PG89.load()` adds them on `#pwords` and `#translate`; the word of the day uses the first 427 only (`GL0`).
- Build it, never edit the JSON by hand: `/mnt/project-files/app/v2.89/` (`i*.txt` IQWiG, `g*.txt` gesund.bund.de, `words.txt` without explanation, `build.py` merges and reports duplicates). An explanation needs a source page that was really read, our own wording, 10 to 20 words, de/en/id, no doses. A life-threatening illness names the emergency number 112.
- Sources: `i:` = gesundheitsinformation.de (IQWiG), `g:` = gesund.bund.de. New terms show the English word in the other eight languages. Topics `C89` (13 keys), chosen topic `S.glc`; flashcards and quiz follow it.

## Drug calculations (v2.90)
- Owner's wish (25 Dec 2026). View `#pcalc`, `#pcalc/<topic>` in PFLEGIORA Pflege. `TP` holds 9 topics: sources `s`, rule `r`, formula `f`, tip `t` (de, en, id), example `e`, random numbers `g()`, task `m(p, language)` with answer `a`, tolerance `tol` and steps `st`. The task always shows in German, with the person's language below. Progress `S.pcr[topic]` = [done, right at first try, day].
- For learning only: made-up medicines ("Übungsmittel") and numbers, never a real medicine or dose, never a field for a real person's data. BfArM names calculating a dose as a sign of medical device software, and a disclaimer does not change that. So do not add calculators for real cases without the owner's decision and legal advice; since v2.90.1 (owner, 26 Dec 2026) drip rate and dose on `#ptools` are practice cards (`PCX`) too, not calculators.
- A new generator must give results that are clear after rounding and possible in practice; `/mnt/project-files/app/v2.90/m.js` recalculates thousands of tasks.

## Own scrapbooks: select, folders, drafts (v2.91)
- Owner (26 Dec 2026): deleting must not move the page. The list is the section `#my91`; anything that changes it calls `PAINT91()`, never `render()`. The cause of the old jump: every redraw opened the accordion again and its `toggle` event scrolled to it. A `toggle` handler may only scroll after a tap on the summary (`_tap`).
- An example (`data-crstart`, also "Surprise me") opens through `OPEN91` as a draft in `S.crd` (this device only, in `DEV`, never in `crData().projects`). `upd` = 0 means not changed. Leaving it in any way shows `#ask91`: save, leave without saving, keep editing. A changed draft survives closing the app and is asked about at the next start; an unchanged one disappears. Empty new pages (`data-crnew`) are saved at once.
- Code that looks for the open project uses `proj()`, which also finds the draft.
- Folders: `crData().fold` `[{id,n}]` for own (also empty) folders, `p.folder` = name. Removing a folder never deletes scrapbooks. Deletions can be undone from the toast.

## 100 more dishes from Indonesia and Germany (v2.92)
- Owner's wish (26 Dec 2026). 60 Indonesian and 40 German dishes at the end of `data/recipes.json` (265 in all). Source texts and checker: `/mnt/project-files/app/v2.92/` (`r1.txt`, `r2.txt` Indonesia, `r3.txt`, `r4.txt` Germany, `ing.txt`, `gen.py`). Add recipes there, never by hand in the JSON.
- Safety notes belong in the recipe: candlenuts and green beans are never eaten raw, cassava is boiled thoroughly, keluak only ready-treated, rhubarb without leaves, matjes is matured raw.
- Counted ingredients need their singular and plural in `W` (`noun()`) in de and en, in id with the counting word (butir, lembar, siung).
- The list of countries shows the number of dishes.

## More glossary explanations (v2.93)
- 330 more terms of `data/pgloss.json` have an explanation (1,047 of 1,518). Texts `a1.txt` to `a4.txt`, finder `f.py`/`q.py` (searches the pages that were read) and check `chk.py` (compares each explanation with its source page) in `/mnt/project-files/app/v2.93/`. Next explanations go on from there, after the build of v2.89.
- Still without explanation: everyday sentences (not needed), abbreviations that already carry their meaning, and ward words that neither IQWiG nor gesund.bund.de explains (for example Spätdienst, Kinästhetik, Barthel-Index). Do not fill them from memory: find an official page first.

## A thousand recipes in stages (v2.94)
- Owner's wish (26 Dec 2026): 1,000 new recipes, only from Germany and Indonesia, cakes above all. Released in stages from v2.94.0 (1000 so far, 1265 recipes in all). No pork, no alcohol, also no fermented cassava or fermented rice (tape), because they contain a little alcohol.
- Compact source in `/mnt/project-files/app/v2.94/`: `r_de*.txt`, `r_id*.txt` (recipes), `macros.txt` (sentences that come back in all three languages), `ing.txt` (new ingredients with price row), `gen.py` (builds and checks: every ingredient marked once per language, no duplicate name, known allergens), `kb.py` (KBBI word check), `apply.py`. The waiting time in the head line is in MINUTES.
- Never by hand in the JSON. After each stage open every new recipe in de, en and id at phone and desktop size.

## Art of the world (v2.99)
- Owner's wish (26 Dec 2026): many more themes, tapes and stickers. Themes `ukiyo`, `isnik`, `nile`, `rajast`, `morris`, `catdog`; pictures `ma_q_20000` to `ma_q_20499` in `data/atlas36-38.json`, tapes `wo_*` in `data/tapes9.json`, all Metropolitan Museum of Art, only `isPublicDomain` (CC0). Generator `/mnt/project-files/app/v2.99/` (`sel.py` choice by hand, `plan.py`, `cut.py`, `kit.py` pages, `apply.py`).
- No pages of the Qur'an or other holy books, no gods as decoration for fun, no weapons, no battle or killing scenes, no bared breast.
- Tapes are made by mirroring a strip: never take a strip with writing on it, because the writing would be mirrored too.
- Before a new kit goes in: the letters in `B` and `N` must be names that the kits already use.

## Stamps of the world, batik (v2.100)
- Owner's wish (27 Dec 2026): stamps from all over the world as stickers. `ma_q_22xxx` in `data/atlas40.json`, groups `xgStW` (animals, plants), `xgStL` (landscapes, places), `xgStO` (ships, travel, more), shown in every theme (block v2.75). Only stamps issued before 1931 whose public-domain notice was read on the file page, or US stamps of the Smithsonian (CC0). Source and notice of each one in `data/PHOTO-CREDITS.md`.
- Left out on purpose: signs of hateful regimes, colonial propaganda (for example Congo Free State), war, private addresses. Read all lettering before adding one.
- Theme `nusan`: pictures `ma_q_21xxx` in `data/atlas39.json`, tapes `bt_*` in `data/tapes10.json`. Batik patterns are drawn by formula (`batik.py`, `own.py`), birds and cloths come from The Metropolitan Museum of Art (CC0). Files: `/mnt/project-files/app/v2.100/`.

## Looks, day card, gentle motion (v3.0)
- Owner's wishes (27 and 28 Dec 2026): new colours and design for the whole app; more interactive, but always elegant.
- `LOOKS` (before `isDark`): ten looks, each with light and dark colours, a deep tone and one picture in `data/look/` (`<look>.webp`, `<look>-s.webp`, area pictures `a-*.webp`; raise `?m=` when a picture changes). `S.lk` = look, `S.lko` = 1 own colours (background, accent, dark background one by one), `S.lks` = the question on Home was answered. `AREAC` = accent of each area; own colours and the colours of Planner and Journal win. Text contrast at least 4.5:1 in light and dark: check with `/mnt/project-files/app/v3.0/con.py` before changing a colour.
- Paintings: only `isPublicDomain` works of The Met by painters dead for more than 70 years, credits in `data/PHOTO-CREDITS.md`; crop only.
- `#day30` ("Your day" on Home): ring with one part per topic (to-dos, water, habits, mood, focus); `upd()` changes only what moved. It always works on `TODAY`, never on `cur`.
- Motion: short (under half a second), only after a tap or on a new page, always switched off with `prefers-reduced-motion`. No sounds, no confetti, nothing that blinks. `render()` of the same page must not animate.
- Swipe left or right changes the day on `#today` and `#journal`; never start it on fields, canvases, scrolling rows or at the screen edge (back gesture of iOS).

## Our own 3D pictures (v3.1)
- Owner's wish (28 Dec 2026): own 3D pictures that fit the image of PFLEGIORA. Home (look `atelier`), look `terrace` and all area pictures `a-*.webp` are our own scenes; the paintings stay as further looks.
- Generator `/mnt/project-files/app/v3.1/`: `kit.py` (small studio on Blender's Python package `bpy`), `s1.py` studio, `s2.py` terrace, `area.py` six areas, `frames.py` 25 pictures around a scene, `img.py` sizes. Style: ivory, taupe, olive, linen, stoneware, brass, soft window light; no toys, no logos, no people. Never draw the PFLEGIORA logo in 3D.
- `LOOK3D` names the looks with a turnable scene (`data/look/f/<look>-00..24.webp`, 12 = middle, 1.15 degrees apart). `spin()` loads them only when needed; dragging sideways turns, up and down still scrolls, a tap opens the large view. Raise `?m=` in `lookPic`, `HP`, the area pictures and `url` when a picture changes.

## The pictures react (v3.2)
- Owner's wish (28 Dec 2026): more interactive, in our own style. Ideas may come from other apps, designs and pictures never. Calm and elegant: no points, no guilt, nothing is taken away after a quiet day.
- Vase (look `atelier` only): `DAY30()` = percent of the day, `goal()` = 0 to 5 steps of flowers. `data/look/f/atelier-bNN.webp` holds the five steps of one angle under each other, `FB` is their place in the 900 x 562 picture (written by the build). `upd()` calls `BLOOM32()`.
- Evening: `EVE32()` (18 to 6 o'clock on the device, not dark mode) shows `atelier-n*`.
- Water (`.wt32`): `data/look/i/jug00..16.webp` (rest to pouring), `glass.webp` (17 levels, place `GR`), the stream is drawn. The simple glass stays until the pictures are there.
- Mood jar (`.jr32`): one bead per mood and day of this month from `S.days`, colours `MC32` in the order of `moodsN`. Small physics in the round jar; it stops by itself. Tap = day, drag = the beads roll.
- With `prefers-reduced-motion` everything jumps to the end state. Generator `/mnt/project-files/app/v3.2/` (`s1b.py`, `ov.py`, `water.py`, `jar.py`, `img.py`). Raise `?m=` in `im`, `url` or `lookPic` when a picture changes.

## The room (v3.3)
- Owner's wish (28 Dec 2026): the whole app, also going to other menus, is interactive and 3D, more beautiful than the examples on social media; a live clock in the room, and the light follows it; every object fits its function (alarm clock = timer, radio = music, laptop = channels). Ideas from others only, never their designs.
- `ROOM33()` is the hero of Home in every look (v3.6). The picture of the look (`HERO30`) is inside `#day30`. The cards of the areas are in the closed list `.al33`.
- Pictures `data/look/r/<mood>.webp`, flights `<mood>-<place>.mp4` (20 pictures, 25 per second, 960 x 600), moods `MO` = minute of the day at which each starts; in the last half hour the next one is mixed in. `POS` (written by the build from `rf/pos.json`) = places of the objects, and place and size of both clocks in every picture of a flight: `[x, y, radius...]`, 0 to 1. After any change to the scene or the camera render everything again and build again.
- The faces of the clocks have no hands in the picture: the app draws them (`.ck33`). While the focus timer runs, the alarm clock shows the time that is left.
- `FLY` plays the flight as a layer over the page and then opens the link. Without the video it zooms into the still picture; with `prefers-reduced-motion` the link opens at once. Videos are fetched as blobs, because Safari does not play videos from the service worker cache.
- `TURN33` wraps the page change (view transitions): turning a page, back, or opening a picture. A new page change must go through `hashchange` as always.
- The first-aid box stands in the room for everyone, but only people with `PFV()` get the link to PFLEGIORA Pflege. A new area needs an object, a place in `PL()`, a camera in `VIEW` and texts in 11 languages.
- Depth: `data/look/r/depth.png` = distance of every point (white = near). `DEPTH(r)` draws the room with WebGL and shifts it with the view (scrolling on a phone, drag on a tablet, mouse on a computer); clocks and labels move with their own depth `POS.dz`. Without WebGL or with `prefers-reduced-motion` the still picture stays.
- Short news on the things: number of open to-dos at the calendar, a tick at the journal (`tick()`); never red, never a warning.
- Generator `/mnt/project-files/app/v3.3/`: `room.py` (scene, moods, cameras), `rfr.py` (overviews, places), `pv.py` (where every pixel lies, three key pictures per flight), `warp.py` (the pictures in between and the mp4), `depth.py`, `img.py`.

## Living things (v3.4)
- Owner's wish (28 Dec 2026): things that react, in our own style. Code: block "v3.4". Never points, levels, guilt or something that dies: a plant waits after a quiet day, nothing is taken away.
- Habits as plants (`PLANTS34`): `data/look/i/pl<kind><stage>.webp`, stage from the total number of days in `S.hlog`. Focus garden on `#focus`, from `S.focus`. Coin jar on `#finance`: `jar00..12.webp`, level = saved / goal (`S.f.savSaved`, `S.f.savGoal`). Bookshelf on `#learn`: spines from `S.L.lbooks`. Tear-off calendar on `#today` (`[data-tear]`): tearing goes to the next day.
- Generators `/mnt/project-files/app/v3.4/` (`plants.py`, `coins.py`, `im.py`).

## Study pictures, day plan by hand, pinboard (v3.5)
- `#map`, `#map/<id>`: `S.L.lmap` `{id,k,t,a,b,n:[{t,x,y}]}`, seven shapes (road, cycle, berg, tree, layer, time, vs), 3 to 8 points, texts `X36`. Only the person's own notes: never call them checked. "Practise from memory" hides the words.
- Time blocks: `[data-grip]` moves a line, `[data-chip]` puts an open task into an hour (`d.blocks`). Sleep clock: `d.sb`, `d.sw` = minutes of the day, `d.sleep` = hours as before. Wheel on `#home`: open items of `S.L.clean` and `S.L.errands`, every item the same chance.
- Pinboard `#board` (link at the end of Goals): `S.L.pins` `{id,b,t,ph,h,c,z,x,y,r}`, `b` 0 notes, 1 vision board; `x`, `y` in 1/1000 of the board's width, so that it looks the same on every device. On touch a pin is held for 170 ms before it moves, so that the page can still scroll. Photos are encrypted like scrapbook photos (`phStore`); the sync finds every `ph` by itself, the backup takes them from `pins`.
- Example pages of a theme stand in a row that turns in 3D (`.cf37`); a tap on a page at the side brings it to the front first. `S.fd.cfall` = show all. Snap points are own elements (`.sn37`), because transformed cards would snap off centre. Pages are drawn by `DRAWLT` only when they are near the front.
- Everything also works with the keyboard and with `prefers-reduced-motion`.
- The course stays the LAST guide step: its video is now number 28. New steps go in front of it.

## Letters, goal photo, moving air (v3.6)
- Owner sent examples (28 Dec 2026): a planner that writes back, savings with a picture. View `#letter` (texts `T38`, code block "v3.6"), linked from Journal and Week; the card `.te38` on Home shows only on Sunday and Monday, or when a sealed letter is due.
- Weekly letter: `facts(week)` adds up the notes of seven days, `say()` turns them into fixed sentences `[one, many]`. What is empty is left out and never mentioned; a quiet week gets a kind sentence. No AI, no advice, no comparison with other weeks. The letter is not stored: `S.ltr` = newest week that was opened.
- Letters to later: `S.L.flet` `{id,t,dt,mk,op}` (opens on `dt`, written on `mk`, opened on `op`). The text of a closed letter must never appear on the page.
- Goal photo: `S.L.savg` `[{id,ph,h}]` (one photo, encrypted like the others, in sync and backup), name `S.f.savName`. Colour rises with saved / goal.
- Room: `data/look/r/sway.png` (red = leaves, green = curtain, made by `sway.py` from `day.webp`; make it again after any new rendering). The air moves for 45 s after the last touch and only while the room is visible; slow devices leave it out.
- `COUNT38()` counts `.big` numbers up once when a page opens; the final text is always the original one.
- Dark mode: cards are translucent over a soft light in the accent colour. No blur filters, they cost battery.
- The course video is now number 29. Files: `/mnt/project-files/app/v3.6/`.
- Owner (28 and 30 Dec 2026): the house from outside is the FIRST and since v3.22 the ONLY thing on Home, in every look. Everything else (`#day30`, `#w41`, letters, hints) is on `#overview`; the picture of the look is inside `#day30`. A start of the installed app with `#dashboard` (old installations) opens Home.
- v3.6.1: on the phone, labels in the room that would be cut off are hidden and arrows at the sides (`EDGE39`) show that it goes on; at rest the room is always drawn sharp. The scrapbook page shows 12 themes first, a button opens the rest. Every input needs the common field style: check new pages with `/mnt/project-files/app/v3.6/pr.js` (small fields, tables that are too wide, cards that touch).
- v3.6.2 (owner, 28 Dec 2026): opening the installed app always shows the room first: every fresh start, also after the reload of an update, and after ten minutes in the background. `STAY62` lists the pages that stay open because something is under way (editor, timer, exam, recipe ...); a new page of that kind belongs there.

## Dictionary Indonesian - German (v3.7)
- Owner's wish (28 Dec 2026): a dictionary in the Indonesian course, Indonesian after KBBI, German after Duden. View `#kamus` (block "v3.7"), link `KAMUS39()` under the big button of `#indo`; every place that mentions it asks `INDOX()`. Saved words `S.kmf['word|German']`.
- Data `data/kamus.json`: `t` topics, `w` `[Indonesian, topic, class, German with article, plural, example id, example de, note de]`. Never edit it by hand: source `a1.txt` to `a6.txt`, `over.txt` and `build.py` in `/mnt/project-files/app/v3.7/` (line: `word;[class:]article Noun,plural;example=translation~note`). The build adds the words of the course and reports words that KBBI does not know, wrong genders and plurals.
- KBBI and Duden are copyrighted: never copy definitions or examples, only our own wording and a link to the entry (`kbbi.kemendikdasmen.go.id/entri/…`, `duden.de/suchen/dudenonline/…`). Never write that KBBI or Duden checked or supports the dictionary.

## Flashcards (v3.8)
- Owner's wish (28 Dec 2026): flashcards in the Indonesian course, so that words are easy to remember. View `#kartu` (block "v3.8"), linked next to the dictionary by `KAMUS39()`; only where `INDOX()` is true.
- Cards are entries of `data/kamus.json` (through `KX39`), course data through `IX71`. Progress of a word lies in `S.idw` as soon as the course knows it, otherwise in `S.kfc['word|German']`, both `[box, due day]`, so that lessons and cards never contradict each other. Own hints `S.kfn[...]`, front side `S.fcs` (0 Indonesian, 1 translation, 2 mixed), read aloud `S.fca`.
- A round has ten cards: first what is due, then new ones; a card that was not known comes back in the same round. An answer is possible only after the card was turned. No points, no lost hearts.

## No fixed year, PFLEGIORA explained, two ways (v3.9)
- Owner's wish (28 Dec 2026): the app is "The Life System", without 2027 in its name, because the year changes. Never write a year into names, menus or headings; `YR39` is the current planning year (from December the next one), `Y41` the year shown on `#year`. Only real products (PDF planners) and stickers may carry a year.
- Home explains PFLEGIORA interactively: `#w41` (block "v3.9") stands right under the room, five cards on a circle (brand, Design, Lernen, Pflege, App), one text below; it can be folded away (`S.fd.wo41` = 0). It replaced the closed list `.al33`.
- Lernen has two ways (`two()`): "For everyone" and "For nursing". Nursing people get everything and the nursing area on top; everyone else gets the general part with its own benefits and sees what the other way holds, never a lock without explanation. All links of Lernen are tiles `.tl41`, built from the cards `a.p47c`.

## Tapes that show the theme (v3.9.1)
- Owner (28 Dec 2026): the tapes of a theme must show what its name says; colour alone is not enough. Every theme has three motif tapes `mt_<theme>_0..2` in `data/tapes11.json` and `tapes12.json` (light row, dark row, small pattern), made from the theme's own cut-outs. Under Tape, "Recommended for this theme" holds only these and tapes made for that theme (`OWN42`); everything matched by colour stands in the second list "Colours that go with it" (`tgTone`).
- Generator `/mnt/project-files/app/v3.9.1/`: `ex.py` (cut-outs), `sheet.py` (numbers), `pick.txt` (which pieces, chosen by eye), `tape.py`. A new theme needs a line in `pick.txt`; look at every tape before the release.
- Under Sticker the group of the theme itself (`at_<theme>`) stands first, then the recommendations, then the papers in its colours.

## Softer flights in the room (v3.9.2)
- Owner (29 Dec 2026): going from the room into a page must be really smooth. Flights have 54 pictures at 60 per second; camera path in `pv60.py` (place and view both come to rest without a kink), pictures in between `warp5.py` (five moods of a place at once), places of the clocks in every second picture (`POS.fl`, 28 entries). Raise `?m=` in `vid` when a film changes. Generator `/mnt/project-files/app/v3.9.2/`.
- `FLY` moves only `transform` and `opacity` (no `clip-path`: Safari repaints it). The page is built under the film while it is nearly still, then the film fades out. Keep it that way: no view transition after a flight.
- The wall calendar carries no year any more (`noyear.py` took it out of the finished pictures; in `room.py` leave out the text for the next rendering).

## Learning plant (v3.10)
- Owner's wish (28 Dec 2026): in Lernen people choose a plant, sow it, and it grows with what they learn. View `#plant`, card `#l43` at the top of `#learn` (block "v3.10"). `S.lpl` = plant now `{k,d,b,m,s}` (kind, day, learned before, growth, step last seen), `S.L.lgar` = greenhouse.
- `learned()` adds up all kinds of learning; a new learning tool must be added there. `NEED` = growth for each of the eight steps. The plant never withers, shrinks or reminds: watering is only a kind gesture.
- Pictures `data/look/g/<kind><0-7>.webp` (600 x 800, transparent), our own, generator `/mnt/project-files/app/v3.10/` (`grow.py`, `growh.py`). A new plant needs eight pictures, an entry at the END of `P43` and a name in 11 languages; raise `?m=` in `src` when a picture changes.

## Language course in both directions (v3.11)
- Owner's wish (28 Dec 2026): the course also works the other way round, German for people who speak Indonesian (or English). `S.me.ind` = 0 no, 1 Indonesian, 2 German, 3 both; `S.cdr` = the direction that is open; `DR()` = 0 Indonesian, 1 German; `KD44('idn')` = key of the progress (`gdn`, `gdw` ... for German), flashcards `S.gcc`. `INDOX()` is true for 1 to 3.
- `data/de-path.json`: 12 stages, same form as `data/indo-path.json`, words `[de, id, en, note id, note en, all forms]`. The forms are needed because nouns carry their article and verbs their endings. Sources `a1.txt` to `a3.txt` and checker `mk.py` in `/mnt/project-files/app/v3.11/`; new stages go to the END. Explanations only in Indonesian or English (`S.gdl`).
- Texts of the direction: `D44`, 11 languages. Any new text about the course must fit both directions.

## Full colour and live 3D objects on every page (v3.12)
- Owner's wish (29 Dec 2026): the app must be as interactive and colourful as the website, never monotonous. `WLD` = eight colour worlds (field, writing, accent light, accent dark), `WPG[view]` = world and object of a page. A new page needs a line there. Own colours of a person (`lookOwn()`, `S.mth`) win.
- `dress()` (block "v3.12") turns the `.top` of a page into the coloured field and hangs in the one canvas; `tiles()` gives links the colour and picture of the page they open (`.wl50`) and one card in four the partner colour (`.fx50`; both only change the CSS variables, so everything inside must use them).
- `lib/world/world.js`: 29 objects of our own, modelled in code (three.js, MIT, loaded only when a page needs it). `O[key]` gives object, size, `act(p)` for a tap, loose things around it. Still pictures `data/look/w/<key>.webp` (first moment, tiles, no WebGL): make them again with `rig.js` when an object changes and raise `?m=`. The drawing stops about 15 s after the last touch and when out of view; with `prefers-reduced-motion` nothing floats.
- Packs that arrive must never redraw a page while a file is being chosen (`#ppFile`); the block hands on the change event of a file field that was redrawn meanwhile.
- Tests draw 3D in software and are slower: run the app check in parts (phone and desktop apart).
- Files: `/mnt/project-files/app/v3.12/`.
- The website (pflegiora.de) and the app belong together (owner, 29 Dec 2026): same colours, same objects, one account (the app's). The website is live since 29 Dec 2026 (v3.17): `SITE50` = 1, every link to it goes through `WU('#part')`, which adds the language. PFLEGIORA is a brand, not a registered company: never call it a company. Legal notice and address stand only on the website, the app links to them.

## Term cards, photos of dishes, our story (v3.13)
- Owner's wishes (29 Dec 2026). View `#pcards` (block "v3.13"), only where `PFV()` is true: cards from the nursing glossary, `S.pgd` direction (0 German first, 1 translation, 2 explanation, 3 mixed), progress `S.pgc[German term]` = [box, due day], saved `S.pgs`, hints `S.pgn`, second language `S.pgl`. It replaced the single flashcard on `#pwords`.
- Photos of dishes: `data/food.json` `{name of the dish (r[5]): [file, photographer, page]}`, pictures `data/food/<file>.webp` (880 x 660) and `-s.webp`; raise `?m=` in `src` when a picture changes. Only free licences (CC0, public domain, CC BY), photographer, licence and "cropped" always under the photo and in `data/PHOTO-CREDITS.md`. Look at every photo: it must really show this dish, no pork or alcohol, no people, no brands, no watermark. No fitting photo = no photo; never a picture of another dish, never an AI picture shown as a photo.
- Wikimedia Commons and Openverse block the shared address of the build machine (429): do not work around it. 
- Own photo of a dish: `S.L.rph` `[{id,k,ph,h}]`, encrypted, synced and in the backup.
- Shopping list as text (`FO53.bar`): only open items, amounts, no prices; copy or the share sheet of the device. Nothing is sent by the app itself.
- "About us" tells the story: it began with making nursing easier to learn (the name comes from Pflege), grew into lessons, app, planner and things for people in other fields; nursing stays the heart. Representative, never a complete list; the website tells the same story. Long lists there are folded (`cut()`).
- Files: `/mnt/project-files/app/v3.13/`.

## Only beautiful photos of dishes, all of PFLEGIORA (v3.14)
- Owner (29 Dec 2026): photos of dishes must be beautiful, bright and HD; a dark, blurred or unappetising photo makes nobody want to cook. No photo is better than an ugly one. Every photo is looked at before a release.
- Search: Openverse API (registered with the owner's yes; the key is not in the repository), sources Flickr and StockSnap, only CC BY, CC0 and public domain. `/mnt/project-files/app/v3.14/photos/`: `q.py` search, `sc.py` + `rk.py` sort by beauty and fit, `mk.py` build from the choice made by eye. Leave out photographers known for claiming money from users of their free photos. Pexels gives no new API keys at the moment and forbids collecting in bulk without one: do not download from there.
- `data/food.json`: fourth value = licence (`b20` = CC BY 2.0 and default, `b30`, `b40`, `z` = CC0, `p` = public domain mark).
- `E54` (block "v3.14") = all parts of PFLEGIORA on "About us" and on the ecosystem page: YouTube with Ora (learning in depth), Instagram and TikTok (one minute), both free; Lernen, Design, app; "with head, hands and heart". Keep it in step with the website.

## Case training from the Ora lessons (v3.15)
- Owner's wish (29 Dec 2026): exam training with the case examples of the Ora animation. Part "Cases step by step" on `#exam` (block "v3.15", `C55`, helpers `Q54`), only for nursing roles like the rest of the page. Data `data/pquiz.json` key `k`: `[id, title, situation, [[source, question, [right, wrong, wrong, wrong], reason]], what to remember]`, all `de|en|id`; the id is `k` + number of the episode, never reuse one. Best result `S.pqk[id]` = [right, day].
- Never edit the JSON by hand: source `cases*.txt` and checker `mkc.py` in `/mnt/project-files/app/v3.15/`. A new source needs its host in `TR68`.
- Every reason follows a source that was really read. No doses. The right answer must not stand out by its length. Medicines only "as ordered" or "by the emergency plan of your workplace".
- Never announce or date an episode that is not out yet, never draw Ora. Always say that this is our own practice material, not official exam questions.
- Done: episodes 1 to 4, 8, 9 and 11 to 28 (24 cases, 107 questions, v3.16); 5, 6, 7 and 10 are covered by the open cases `c` (delirium, pressure ulcer, sepsis, heart failure). Sources of 19 to 28: `/mnt/project-files/app/v3.16/`. When cases are added, change the number in the feature line `G` of the block "v3.15" (11 languages).

## Stricter photos of dishes (v3.18)
- Owner (29 Dec 2026): the photos were still not beautiful. Start from beauty, then find the recipe that fits: the most beautiful free photos first (photographers with a clean, bright style, StockSnap), never a mediocre photo because a dish has none. 172 dishes have a photo; 103 weak ones were removed on purpose, do not bring them back.
- Every photo is looked at large before the release, with the ingredients of the recipe next to it. Leave out a photo with something visible that the recipe does not contain as a main part.
- Scripts and choice: `/mnt/project-files/app/v3.18.0/` (`c1.py` candidates, `b.py` crop and sheets, `z.json` crops).

## Back on large screens (v3.19)
- Owner (29 Dec 2026): on a laptop there was no way back except the browser's arrow. From 901 px every page except Home has `.dback` at the top left (`BACK58`, block "v3.19.0"): it leads to the page the person came from, after a fresh start one level up (`upOf`). On phones `.mback` stays as it is. An open recipe closes first.
- The bar is transparent at the top of the page and solid while scrolling (`body.sc58`); in the scrapbook editor and the PDF planner it does not stick, because their tools stand there. A new page needs nothing; a new sticky toolbar must leave 70 px at the top.

- `L[l].gSteps` is a getter (it hides the course): a new list assigned to it is ignored. Change a step in place (`gSteps[0][1]+=…`) and look at `#guide` afterwards. `gIntro` is `[title, text]`.

## Routine check (since 29 Dec 2026)
- Owner's wish: the app is checked every 6 months (8 January and 8 July) for bugs, security and scientific updates; the website does the same on 5 January and 5 July.

## The house (v3.20)
- Owner's wish (29 Dec 2026): the app is a house one can walk through. Behind the front door lie the main room and `#rooms/<key>`: planner, kitchen, living, garden, study, studio, care (nursing roles only). The ordinary menu stays exactly as it is; the rooms are an extra way.
- Block "v3.20.0": `TH[room]()` lists the things `[key, name, pages]`; a thing with several pages asks first (`#ch60`). Pages that do not fit the person stay out (`can`). `data-to` = the exact card on the page (`X60.to`). A new page of the app gets a place on a thing here, in the same release.
- `H` = places of things, clock and live boards in 0 to 1 plus their depth, written by the build from the 3D scene. After any change to a scene render the room again and build again.
- The room block of v3.3 draws all rooms: `RM60()` = room from the address, '' = main room. Pictures `data/look/r/<room>-<mood>.webp` (five moods), `<room>-z.png` depth (white = near), `garden-w.png` leaves that move, `t/<room>-<mood>.webp` for the plan of the house (`HS60`). Raise `?m=` in `pic`, `HS60` and the depth address when a picture changes.
- A page opened from a room leads back into that room (`X60.fr`, read by `upOf`) until the person uses the menu. Test it on the phone after changes to the navigation.
- Month board, menu board and shopping note show the person's real entries (`LIVE60`); the pictures themselves are blank there. Clocks have no hands in the picture.
- Texts `/mnt/project-files/app/v3.20/build/t60.py`, scenes and light `/mnt/project-files/app/v3.20/gen/` (`moods.py ROOM WIDTH SAMPLES`: sun, sky, lamps and windows are rendered apart and mixed into five moods).

## One house, first-person walks (v3.21)
- Owner's wishes (30 Dec 2026): Home is ONE whole 3D house seen from outside, because PFLEGIORA is a brand with a big meaning: a house in which people discover and learn many things. No row of small room pictures. Changing rooms always looks like walking there in first person.
- `RM60()` = `'house'` (Home, `#hub`), `''` (main room, `#rooms/main`, the room of v3.3), otherwise the key of the room. `KY(hash)` gives the same for any address, null for a page. `SC61(k)` draws a scene, `ROOM33()` the main room, `HS60()` the coloured doors under a room, `CO61` their colours (the same as shutters, awnings and doors in the hall: a room has ONE colour everywhere). A new room needs a window or door in the house, a colour, a door in the hall and pictures.
- Walking: `lib/world/walk.js` (three.js, loaded when needed). `X60.walk(address, element, fallback)` starts it for things in a room, coloured doors and the back button; the ordinary menu opens at once. Pictures `data/look/h/`: `hall-<mood>` (all surfaces and doors), `<room>-<mood>` (wide view) with `-z` (distance), `front-<mood>` (front door), `meta.json` (cameras, colours). The two ends of a walk are the pictures of `data/look/r/`, so both must come from the same scene. If something is missing or slow, the zoom of v3.3 or the plain page change follows; with `prefers-reduced-motion` there is no walk.
- After a change to a scene: render the room (r and wide view) again, then `walkpics.py`, `housepics.py`, and look at the walk picture by picture (`wk.js`). Raise `V` in `walk.js` and `?m=` in `pic`.
- Films from the main room are kept only for journal, crafts, focus, laptop and the clock.
- Photos of dishes: 21 more were taken out (30 Dec 2026) because they did not match the dish exactly; 151 are left. Do not bring them back.
- Files: `/mnt/project-files/app/v3.21/`.

## The living house (v3.22)
- Owner's wishes (30 Dec 2026): the start page is ONLY the house, on the whole screen, with the greeting "Halo Eka"; it can be turned and zoomed, a tap leads into the whole app; the ordinary menu stays. Its surroundings follow the clock, the season and the real weather of the place where the person is. Never put cards back on `#hub`: they belong on `#overview` ("Your day", `V.overview`, same content as the old Home). A new hint for the person goes there too and into the check for the dot (`dt62`).
- Block "v3.22" (inside the walking block): `now62()` = everything the house needs (time, place, weather), `real()` turns the forecast into it, `TR` = trying out (never saved). Place and weather in `localStorage['ls27-wx']`, snow on the ground `ls27-snow`, last picture `ls27-h3p`, slow device `ls27-h3low`: all of this device only, never in `S`.
- Weather: edge function `weather` (Supabase) reads the forecast MOSMIX of the German weather service for one station number. The nearest station is picked on the device from `data/places.json`; never send a place or a position. Credit "Deutscher Wetterdienst (DWD), CC BY 4.0, simplified" must stay on the sheet and on the Legal page.
- `lib/world/house.js` (model, materials, trees, sky), `lib/world/home3d.js` (scene, camera, weather, names of the rooms), `data/look/house3d.bin.gz` (model baked from the scene of v3.21). After a change to the house bake again, raise `V` in `home3d.js` and look at it in day, night, rain, snow, autumn and in the tropics. A thunderstorm glows slowly, it never flashes.
- One canvas is kept for about two minutes after leaving Home. Tap on a room: `E.enter()` walks to the open front door, then `walk.js` goes on with `skip`; the way back ends at the front door (`live`) and `E.leave()` takes over. `hall()` in `home3d.js` hangs the hall as a picture behind the front door, exactly where `walk.js` begins: when one of the two cameras changes, compare the pictures before and after the hand-over. Without WebGL 2, with data saving or after an error the picture of v3.21 is shown.
- Generator, tests, guide video: `/mnt/project-files/app/v3.22/` (`gen/`, `build/`; `gvid.js` records with a clock of its own).
