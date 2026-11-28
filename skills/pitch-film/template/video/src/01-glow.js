// ---------- dithered glow (tryboxi-style pixel light), drawn per frame from animated params ----------
const cv = document.getElementById('glow'), cx = cv.getContext('2d');
const GW = 320, GH = 180, gimg = cx.createImageData(GW, GH);
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 16);
const blobs = [                       // x, y in cells; r radius; a strength
  { x: 300, y: 10, r: 70, a: 0.18 }, { x: 10, y: 170, r: 80, a: 0.16 }, { x: 160, y: 87, r: 40, a: 0 }, { x: 160, y: 188, r: 120, a: 0 },
];
const ring = { x: 160, y: 84, R: 0, w: 9, a: 0 };
const glowMix = { cool: 1 };          // 1 = the problem's ashen light, 0 = the orange accent
function drawGlow(t) {
  const px = gimg.data, k = glowMix.cool;
  const pal = [[0, 0, 0, 0], [140 - 60 * k, 46 + 14 * k, 14 + 40 * k, 120], [235 - 120 * k, 88 + 10 * k, 30 + 70 * k, 200], [255 - 110 * k, 150 - 10 * k, 92 + 60 * k, 245]];
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const n = vnoise(x * 0.07 + t * 0.35, y * 0.09 - t * 0.12) * 0.65 + vnoise(x * 0.21 - t * 0.6, y * 0.23) * 0.35;
    let v = 0;
    for (const b of blobs) if (b.a > 0) { const dx = (x - b.x) / b.r, dy = (y - b.y) / (b.r * 0.62); v += b.a * Math.exp(-(dx * dx + dy * dy) * 2.2); }
    if (ring.a > 0) { const d = Math.hypot(x - ring.x, (y - ring.y) * 1.08), q = (d - ring.R) / ring.w; v += ring.a * Math.exp(-q * q); }
    v *= 0.35 + 0.95 * n;
    const lvl = Math.max(0, Math.min(3, Math.floor(v * 3.2 + BAYER[(y & 3) * 4 + (x & 3)] - 0.35)));
    const i = (y * GW + x) * 4;
    if (lvl === 0) { px[i + 3] = 0; continue; }
    const c = pal[lvl]; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = c[3];
  }
  cx.putImageData(gimg, 0, 0);
}
per.push((t) => { blobs[0].x = 300 + 14 * Math.sin(t * 0.21); blobs[0].y = 8 + 6 * Math.sin(t * 0.33); blobs[1].x = 12 + 12 * Math.sin(t * 0.17 + 1); });
const burst = (t, x = 160, y = 84, R = 190) => { tl.set(ring, { x, y }, t - 0.01); tl.fromTo(ring, { R: 2, a: 1.3, w: 4 }, { R, a: 0, w: 26, duration: 1.6, ease: 'enter', immediateRender: false }, t); };

