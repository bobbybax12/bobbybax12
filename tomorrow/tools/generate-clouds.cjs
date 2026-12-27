// Renders Tomorrow's clouds: soft, sculpted, generated (no photography).
// Each cloud is a cluster of shaded spheres, fluffed with a noise
// displacement and saved as a transparent PNG.
// Usage: node tools/generate-clouds.cjs [outDir]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const out = process.argv[2] || path.join(__dirname, '../apps/web/public/sky');

// [cx, cy, r] in a 1000 x 560 box
const CLOUDS = {
  'cloud-a': { seed: 3, puffs: [[250, 380, 120], [390, 300, 150], [540, 250, 170], [690, 320, 140], [800, 390, 100], [470, 400, 150], [620, 410, 130], [330, 420, 110], [160, 430, 70], [880, 430, 60]] },
  'cloud-b': { seed: 11, puffs: [[300, 380, 110], [430, 310, 140], [580, 340, 130], [700, 400, 95], [480, 410, 130], [360, 420, 100], [220, 430, 70], [790, 435, 55]] },
  'cloud-c': { seed: 19, puffs: [[380, 390, 90], [490, 340, 115], [600, 385, 95], [690, 425, 60], [300, 430, 60], [500, 420, 100]] },
};

const svg = (c) => `
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="560" viewBox="0 0 1000 560">
  <defs>
    <radialGradient id="puff" cx="0.42" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.55" stop-color="#f6faff"/>
      <stop offset="0.85" stop-color="#d7e6f8"/>
      <stop offset="1" stop-color="#bcd3f0"/>
    </radialGradient>
    <linearGradient id="under" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.55" stop-color="#b9d0ee" stop-opacity="0"/>
      <stop offset="1" stop-color="#a9c4ea" stop-opacity="0.55"/>
    </linearGradient>
    <filter id="fluff" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="4" seed="${c.seed}" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="62" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="${c.seed + 5}" result="n2"/>
      <feDisplacementMap in="d" in2="n2" scale="16" xChannelSelector="G" yChannelSelector="R" result="d2"/>
      <feGaussianBlur in="d2" stdDeviation="2.6"/>
    </filter>
    <clipPath id="base"><rect x="0" y="0" width="1000" height="470"/></clipPath>
    <mask id="body">${c.puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}</mask>
  </defs>
  <g filter="url(#fluff)">
    <g clip-path="url(#base)">
      ${c.puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#puff)"/>`).join('')}
      <rect x="0" y="0" width="1000" height="470" fill="url(#under)" mask="url(#body)"/>
    </g>
  </g>
</svg>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 560 }, deviceScaleFactor: 2 });
  for (const [name, c] of Object.entries(CLOUDS)) {
    await p.setContent(`<body style="margin:0;background:transparent">${svg(c)}</body>`);
    await p.screenshot({ path: path.join(out, name + '.png'), omitBackground: true });
  }
  // preview on sky
  await p.setContent(`<body style="margin:0;background:linear-gradient(#6fb0ee,#bfe1f9);height:560px">${Object.keys(CLOUDS).map((n, i) => `<img src="data:image/png;base64,${fs.readFileSync(path.join(out, n + '.png')).toString('base64')}" style="position:absolute;left:${i * 320 - 60}px;top:${i * 40}px;width:${520 - i * 90}px">`).join('')}</body>`);
  await p.screenshot({ path: '/tmp/claude-0/s/398904373353/scratchpad/clouds-preview.png' });
  await b.close();
})();
