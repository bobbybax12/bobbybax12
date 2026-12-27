// Captures the review set: node tools/review-shots.cjs <outDir>
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch();
  const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const base = 'http://localhost:3100';
  await d.goto(base + '/', { waitUntil: 'networkidle' });
  for (const [n, y] of [['home-1', 0], ['home-2', 820], ['home-3', 1640], ['home-4', 2460], ['home-5', 9999]]) {
    await d.evaluate((y) => window.scrollTo(0, y), y); await d.waitForTimeout(300);
    await d.screenshot({ path: `${out}/${n}.png` });
  }
  await d.goto(base + '/story/emberline-release-window', { waitUntil: 'networkidle' });
  for (const [n, y] of [['article-1', 0], ['article-2', 800], ['article-3', 1600], ['article-4', 2500]]) {
    await d.evaluate((y) => window.scrollTo(0, y), y); await d.waitForTimeout(300);
    await d.screenshot({ path: `${out}/${n}.png` });
  }
  for (const p of ['outlook', 'explore', 'following']) {
    await d.goto(base + '/' + p, { waitUntil: 'networkidle' });
    await d.screenshot({ path: `${out}/${p}.png` });
  }
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await m.goto(base + '/', { waitUntil: 'networkidle' });
  await m.screenshot({ path: `${out}/mobile-home-1.png` });
  await m.evaluate(() => window.scrollTo(0, 800)); await m.waitForTimeout(300);
  await m.screenshot({ path: `${out}/mobile-home-2.png` });
  await m.goto(base + '/story/emberline-release-window', { waitUntil: 'networkidle' });
  await m.screenshot({ path: `${out}/mobile-article-1.png` });
  await b.close();
})();
