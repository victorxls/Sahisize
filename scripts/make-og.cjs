// Renders the 1200×630 share preview (WhatsApp, Telegram, X, Facebook) to src/icons/og.png.
// Run after changing the design: node scripts/make-og.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const icon = fs.readFileSync(path.join(__dirname, '..', 'src', 'icons', 'icon.svg'), 'utf8').replace('<svg ', '<svg width="132" height="132" ');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;font-family:"Noto Sans","Noto Sans Devanagari",system-ui,sans-serif;background:#0f766e;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box}
.row{display:flex;align-items:center;gap:28px}.name{font-size:76px;font-weight:800;letter-spacing:-1px}
h1{font-size:50px;line-height:1.15;margin:34px 0 10px;font-weight:800}.hi{font-size:34px;opacity:.92;margin:0 0 30px}
.chips{display:flex;gap:14px;flex-wrap:wrap}.chips span{background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.35);border-radius:999px;padding:10px 22px;font-size:27px;font-weight:700}
.chips span.y{background:#f59e0b;border-color:#f59e0b;color:#1b1b1b}
</style></head><body>
<div class="row">${icon}<div class="name">SahiSize</div></div>
<h1>Exam photo, signature &amp; PDF<br>in the exact KB size</h1>
<p class="hi">परीक्षा फ़ॉर्म के लिए सही साइज़ · फ़ोटो कहीं अपलोड नहीं होती</p>
<div class="chips"><span class="y">Free</span><span>IBPS · SSC · RRB · UPSC · NEET · JEE</span><span>Compress &amp; unlock PDF</span></div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.setContent(html);
  await p.screenshot({ path: path.join(__dirname, '..', 'src', 'icons', 'og.png') });
  await b.close();
  console.log('wrote src/icons/og.png');
})();
