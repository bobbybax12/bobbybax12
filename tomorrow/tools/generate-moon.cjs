// Renders a generated (not photographed) lunar-horizon image for the demo
// lead story. Usage: node tools/generate-moon.cjs [out.jpg]
const { chromium } = require('playwright');
const path = require('path');
const out = process.argv[2] || path.join(__dirname, '../apps/web/public/photos/lunar.jpg');
const W = 1800, H = 1150;

function paint(W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  document.body.style.margin = '0'; document.body.appendChild(c);
  const ctx = c.getContext('2d'); const img = ctx.createImageData(W, H); const px = img.data;
  const hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const sm = (t) => t * t * (3 - 2 * t);
  const noise = (x, y, s) => { const xi = Math.floor(x), yi = Math.floor(y), u = sm(x - xi), v = sm(y - yi); const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), d = hash(xi, yi + 1, s), e = hash(xi + 1, yi + 1, s); return a + (b - a) * u + (d - a) * v + (a - b - d + e) * u * v; };
  const fbm = (x, y, o, s) => { let t = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { t += a * noise(x, y, s + i); n += a; x *= 2.07; y *= 2.07; a *= 0.5; } return t / n; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  // craters in world space (x across, z depth)
  const craters = [];
  for (let i = 0; i < 260; i++) { const z = 0.25 + Math.pow(hash(i, 1, 9), 1.4) * 9; craters.push({ x: (hash(i, 2, 9) - 0.5) * (3 + z * 2.4), z, r: 0.03 + Math.pow(hash(i, 3, 9), 5) * 0.55 }); }
  craters.push({ x: 0.15, z: 1.25, r: 0.5 }, { x: -1.0, z: 2.2, r: 0.62 }, { x: 1.35, z: 0.8, r: 0.26 });
  const height = (x, z) => {
    let h = fbm(x * 0.9, z * 0.9, 4, 1) * 0.42 + fbm(x * 7, z * 7, 3, 20) * 0.03 / (1 + z * 0.8);
    for (const c of craters) { if (c.r < z * 0.035) continue; const d = Math.hypot(x - c.x, z - c.z) / c.r; if (d < 1.5) { h += d < 1 ? -(1 - d * d) * c.r * 0.34 + 0.0 : 0; h += Math.exp(-Math.pow((d - 1) / 0.16, 2)) * c.r * 0.09; } }
    return h;
  };
  const hy = H * 0.5;                      // horizon row at centre
  const curve = (x) => Math.pow((x - W * 0.5) / W, 2) * H * 0.16; // gentle limb curvature
  const ex = W * 0.69, ey = H * 0.25, er = H * 0.165;            // Earth
  const L = [-0.62, 0.42, -0.66];                                 // light from upper left, towards viewer

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4; let r = 2, g = 3, b = 6;
    const horizon = hy + curve(x);
    if (y < horizon) {
      const dx = (x - ex) / er, dy = (y - ey) / er, d2 = dx * dx + dy * dy;
      if (d2 < 1) {
        const dz = Math.sqrt(1 - d2);
        const lit = clamp(dx * -0.55 + dy * -0.5 + dz * 0.67);
        const u = dx * 1.8 + 5, v = dy * 1.8 + 3;
        const land = sstep(0.56, 0.62, fbm(u * 1.3, v * 1.3, 5, 40));
        const cloud = sstep(0.5, 0.72, fbm(u * 2.2 + fbm(u, v, 3, 60) * 1.5, v * 2.6, 6, 50));
        let cr = 18 + land * 70, cg = 62 + land * 50, cb = 150 - land * 70;
        cr += (245 - cr) * cloud; cg += (248 - cg) * cloud; cb += (252 - cb) * cloud;
        const rim = Math.pow(1 - dz, 2.5);
        cr += (120 - cr) * rim * 0.7; cg += (175 - cg) * rim * 0.7; cb += (255 - cb) * rim * 0.7;
        const sh = Math.pow(lit, 0.8) * 1.12 * sstep(1, 0.985, Math.sqrt(d2));
        r = cr * sh; g = cg * sh; b = cb * sh;
      } else {
        const glow = Math.exp(-(Math.sqrt(d2) - 1) * 26) * 38 * clamp(-(dx * 0.55 + dy * 0.5) + 0.5);
        r += glow * 0.45; g += glow * 0.7; b += glow;
      }
    } else {
      const t = 0.42 / ((y - horizon) / H + 0.012);       // depth
      const wx = ((x - W * 0.5) / H) * t * 1.55, wz = t;
      const e = 0.014 * (1 + t * 1.1);
      const h0 = height(wx, wz), nx = (height(wx + e, wz) - h0) / e, nz = (height(wx, wz + e) - h0) / e;
      const k = 1.05; const inv = 1 / Math.hypot(nx * k, 1, nz * k);
      let lit = clamp((-nx * k * L[0] + L[1] - nz * k * L[2]) * inv);
      lit = 0.2 + 0.95 * lit;
      const alb = 0.72 + fbm(wx * 1.4, wz * 1.4, 3, 80) * 0.36;
      const far = sstep(0, 0.05, (y - horizon) / H);
      let v = 205 * lit * alb * (0.5 + 0.5 * far) + (hash(x, y, 7) - 0.5) * 7;
      r = v * 0.98; g = v; b = v * 1.03;
    }
    px[i] = clamp(r, 0, 255); px[i + 1] = clamp(g, 0, 255); px[i + 2] = clamp(b, 0, 255); px[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent('<body></body>');
  await p.evaluate(`(${paint.toString()})(${W}, ${H})`);
  await p.locator('canvas').screenshot({ path: out, type: 'jpeg', quality: 86 });
  await b.close();
})();
