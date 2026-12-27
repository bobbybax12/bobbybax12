// Renders Tomorrow's signature sky procedurally (fractal noise clouds on a
// perspective plane) and saves it as a static asset. No photography is used.
// Usage: node tools/generate-sky.cjs [variant] [out.jpg]
const { chromium } = require('playwright');
const path = require('path');

const VARIANTS = {
  day: { seed: 7, top: [96, 170, 232], mid: [168, 216, 245], low: [226, 241, 252], coverage: 0.5, horizon: 0.86 },
  high: { seed: 21, top: [84, 160, 228], mid: [158, 210, 244], low: [232, 244, 253], coverage: 0.42, horizon: 0.92 },
};

const variant = process.argv[2] || 'day';
const out = process.argv[3] || path.join(__dirname, '../apps/web/public/sky', `${variant}.jpg`);
const W = 2880, H = 1300;

function paint(cfg, W, H) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  document.body.style.margin = '0';
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const px = img.data;

  const hash = (x, y) => {
    let h = (x * 374761393 + y * 668265263 + cfg.seed * 1442695041) | 0;
    h = (h ^ (h >>> 13)) * 1274126177 | 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const sm = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const u = sm(x - xi), v = sm(y - yi);
    const a = hash(xi, yi), b = hash(xi + 1, yi), d = hash(xi, yi + 1), e = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (d - a) * v + (a - b - d + e) * u * v;
  };
  const fbm = (x, y, oct) => {
    let s = 0, a = 0.5, n = 0;
    for (let i = 0; i < oct; i++) { s += a * noise(x, y); n += a; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= 0.5; }
    return s / n;
  };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;

  const hy = cfg.horizon * H;
  const density = (wx, wz) => {
    const warp = fbm(wx * 0.6 + 40, wz * 0.6 + 12, 3) - 0.5;
    const base = fbm(wx + warp * 1.6, wz + warp * 1.6, 6);
    const patches = fbm(wx * 0.22 + 91, wz * 0.22 + 33, 3);
    return base + (patches - 0.5) * 0.55;
  };

  for (let y = 0; y < H; y++) {
    const fy = y / H;
    // base sky gradient
    const g1 = sstep(0, 0.62, fy), g2 = sstep(0.5, 1, fy);
    const sky = [0, 1, 2].map((i) => mix(mix(cfg.top[i], cfg.mid[i], g1), cfg.low[i], g2));
    const dist = Math.max(hy - y, 1) / H;         // 0 at horizon
    const t = 0.34 / (dist + 0.045);               // perspective depth
    const haze = sstep(0.0, 0.3, dist);            // clouds dissolve near horizon
    for (let x = 0; x < W; x++) {
      const fx = (x - W * 0.5) / H;
      const wx = fx * t * 1.5 + 3.1, wz = t * 2.1;
      const d = density(wx, wz);
      // keep the upper-left calmer for typography
      const calm = 0.09 * sstep(0.75, 0.0, x / W) * sstep(0.7, 0.05, fy);
      const thr = 1 - cfg.coverage + calm;
      let a = sstep(thr, thr + 0.17, d);
      // light from upper-left: compare with density toward the light
      const dl = density(wx - 0.11, wz + 0.16);
      const shade = clamp((dl - d) * 3.2 + (d - thr) * 0.9, 0, 1);
      const lit = [mix(255, 196, shade), mix(255, 216, shade), mix(255, 236, shade)];
      a *= haze * (y < hy ? 1 : 0);
      const fade = sstep(0.72, 1.0, fy);          // whole image melts to page white
      const page = [250, 252, 254];
      const i = (y * W + x) * 4;
      const grain = (hash(x + 7919, y + 104729) - 0.5) * 2.2;
      for (let k = 0; k < 3; k++) {
        let v = mix(sky[k], lit[k], a * 0.96);
        v = mix(v, page[k], fade);
        px[i + k] = clamp(v + grain, 0, 255);
      }
      px[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent('<html><body></body></html>');
  await page.evaluate(`(${paint.toString()})(${JSON.stringify(VARIANTS[variant])}, ${W}, ${H})`);
  await page.locator('canvas').screenshot({ path: out, type: 'jpeg', quality: 88 });
  await browser.close();
  console.log('wrote', out);
})();
