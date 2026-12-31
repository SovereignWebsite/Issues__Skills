// Draws the picture for link previews of https://skills.sovereignweb.site : 1200 by 630, one JPEG.
//   node make_picture.mjs [out.jpg]
// It needs Playwright with Chromium, and no network. The words are the headline of the front page and three
// things that each listing has. The font is the first one of FONTS that the computer has.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || 'card-1200x630.jpg';
const FONTS = "Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Skills</title><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#fbfaf7;color:#1d1d1b;font-family:${FONTS};padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between}
.name{font-size:46px;font-weight:700;color:#2f6b4f}
h1{font-size:112px;line-height:1.06;font-weight:800;letter-spacing:-3px}
h1 b{color:#2f6b4f;font-weight:800}
.row{display:flex;gap:20px}
.row span{flex:auto;border:4px solid #2f6b4f;border-radius:18px;padding:20px 10px;text-align:center;font-size:42px;font-weight:700;white-space:nowrap}
</style><body>
<div class="name">Skills for your agent</div>
<h1><b>Look first,</b><br>then load.</h1>
<div class="row"><span>who made it</span><span>what it asks for</span><span>what was checked</span></div>
</body></html>`;
const browser = await chromium.launch();
try {
  const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, offline: true })).newPage();
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const wide = await page.evaluate(() => [...document.querySelectorAll('body, body *')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.tagName));
  if (wide.length) throw new Error('something does not fit: ' + wide.join(', '));
  await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
} finally { await browser.close(); }
console.log(out);
