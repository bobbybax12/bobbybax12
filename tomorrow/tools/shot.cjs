// node tools/shot.cjs <path> <out.png> [width] [height] [full|fold] [scale]
const { chromium } = require('playwright');
(async () => {
  const [, , p = '/', out = 'shot.png', w = '1440', h = '900', mode = 'full', scale = '1'] = process.argv;
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
  const errs = [];
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto('http://localhost:3100' + p, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: out, fullPage: mode === 'full' });
  if (errs.length) console.log('ERRORS', errs.slice(0, 5));
  await b.close();
})();
