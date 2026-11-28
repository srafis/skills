// ---------- the cursor: slack-dot's (Codex's computer-use arrow, glassy pale blue in a white rim) and its motion, rebuilt as a
// pure function of time. Long moves ride the smoothest of a few curves that leave and land heading up-left (the way the arrow
// points), the arrow turning along it and narrowing with speed; short hops go straight, leaning toward where they're going.
// It grows in (and wiggles once, so it's easy to find); clicks press it and leave a ripple. Coordinates are its parent's.
const ARROWD = 'M3.10042 6.29005C2.40168 4.30935 4.30916 2.40186 6.28987 3.1006L18.8719 7.54103C20.9168 8.263 21.1141 11.0361 19.2801 12.0693L19.0965 12.1641L14.535 14.293C14.4552 14.3302 14.3867 14.3878 14.3367 14.459L14.2928 14.5352L12.1639 19.0967C11.2172 21.1253 8.2861 20.9829 7.54084 18.8721L3.10042 6.29005Z';
const ARROWR = 'M5.62483 4.98732C5.22864 4.84749 4.8473 5.22882 4.98713 5.62501L9.42756 18.2061C9.57668 18.6281 10.162 18.6566 10.3514 18.251L12.4803 13.6895L12.5819 13.4942C12.8374 13.0525 13.2237 12.6977 13.6893 12.4805L18.2508 10.3516C18.6564 10.1622 18.6279 9.57686 18.2059 9.42775L5.62483 4.98732Z';
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const CUR_REST = { x: -Math.SQRT1_2, y: -Math.SQRT1_2 }, CUR_REST_A = -135, CUR_HOP = 180;
const cubicAt = (a, b, c, d, t) => { const u = 1 - t;
  return { p: { x: a.x * u * u * u + 3 * b.x * u * u * t + 3 * c.x * u * t * t + d.x * t * t * t, y: a.y * u * u * u + 3 * b.y * u * u * t + 3 * c.y * u * t * t + d.y * t * t * t },
    tg: { x: 3 * u * u * (b.x - a.x) + 6 * u * t * (c.x - b.x) + 3 * t * t * (d.x - c.x), y: 3 * u * u * (b.y - a.y) + 6 * u * t * (c.y - b.y) + 3 * t * t * (d.y - c.y) } }; };
const pathAt = (path, p) => { const i = Math.min(path.length - 1, Math.floor(p * path.length)); return cubicAt(...path[i], p * path.length - i); };
// slack-dot's plan(): one plain curve and six bent to either side; the least turning (and length) that stays inside wins
const curPlan = (a, b, W, H) => {
  const add = (p, v, k = 1) => ({ x: p.x + v.x * k, y: p.y + v.y * k }), len = (v) => Math.hypot(v.x, v.y);
  const inside = (p) => ({ x: clampN(p.x, 12, W - 12), y: clampN(p.y, 12, H - 12) });
  const d = len({ x: b.x - a.x, y: b.y - a.y }), dir = { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
  const outP = inside(add(a, CUR_REST, clampN(d * 0.4, 40, 500))), intoP = inside(add(b, CUR_REST, -clampN(d * 0.15, 40, 500)));
  const side = { x: -dir.y, y: dir.x }, mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, bend = clampN(d * 0.28, 50, 520), hd = clampN(d * 0.4, 40, 440);
  const paths = [[[a, outP, intoP, b]]];
  for (const s of [1, -1]) for (const k of [0.55, 0.8, 1.05]) { const m = add(mid, side, s * bend * k); paths.push([[a, outP, add(m, dir, -hd), m], [m, add(m, dir, hd), intoP, b]]); }
  let best = null;
  for (const path of paths) {
    let tr = 0, en = 0, worst = 0, tot = 0, off = false, last = a, hdg = null;
    for (let i = 1; i <= 48; i++) { const pt = pathAt(path, i / 48).p; if (pt.x < 0 || pt.y < 0 || pt.x > W || pt.y > H) off = true;
      const mv = { x: pt.x - last.x, y: pt.y - last.y }; tr += len(mv);
      if (len(mv) > 0.01) { const ang = Math.atan2(mv.y, mv.x); if (hdg !== null) { const ch = Math.abs(((ang - hdg + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); en += ch * ch; worst = Math.max(worst, ch); tot += ch; } hdg = ang; }
      last = pt; }
    const cost = tr + Math.max(0, tr / d - 1) * 320 + en * 140 + worst * 180 + tot * 18 + (path.length > 1 ? 45 : 0) + (off ? 1e6 : 0);
    if (!best || cost < best.cost) best = { path, cost };
  }
  return best.path;
};
// critically damped spring's step response, normalised to land exactly at d (leaves fast, settles with zero overshoot/ringing)
const springP = (u) => { const X = 7.4, x = clampN(u, 0, 1) * X; return (1 - (1 + x) * Math.exp(-x)) / (1 - (1 + X) * Math.exp(-X)); };
// general critically damped spring for Magic Move / UI geometry morphs: exact 0->1, zero ringing (omega ~8–14)
const springCD = (u, omega = 10) => { const c = clampN(u, 0, 1); if (c <= 0) return 0; if (c >= 1) return 1; const x = c * omega; return (1 - (1 + x) * Math.exp(-x)) / (1 - (1 + omega) * Math.exp(-omega)); };
const wrapA = (a) => ((a % 360) + 540) % 360 - 180;
const pcur = (parent, { label = null, col = '#ff5a1f', size = 36, W = 1920, H = 1080, wiggle = false } = {}) => {
  const c = el('div', 'pcur', parent, `<div class="pb"><svg width="${size}" height="${size}" viewBox="0 0 24 24" style="margin:${(-4.15 * size / 27).toFixed(2)}px 0 0 ${(-4.15 * size / 27).toFixed(2)}px"><path d="${ARROWD}" fill="#c4d8fb" fill-opacity=".78"/><path d="${ARROWD}${ARROWR.replace(/^M/, 'M')}" fill="#fff" fill-rule="evenodd"/></svg></div>${label ? `<span class="pl" style="background:${col}">${label}</span>` : ''}`);
  const body = c.querySelector('.pb'), svg = c.querySelector('svg'), rings = [];
  const segs = [], clicks = [], vis = []; let last = null;
  const api = {
    show(t, x, y) { last = { x, y }; segs.push({ t, d: 0, a: last, b: last }); vis.push([t, 1, segs.length === 1 && wiggle]); return api; },
    go(t, x, y, d) { const a = last, b = { x, y }, dist = Math.hypot(b.x - a.x, b.y - a.y); if (dist < 1) return api;
      d = d ?? clampN(0.34 + dist / 2000, 0.34, 0.8);
      if (dist <= CUR_HOP) { const ux = (b.x - a.x) / dist, uy = (b.y - a.y) / dist; segs.push({ t, d, a, b, hop: true, axis: Math.atan2(uy, ux) * 180 / Math.PI, lean: clampN(ux * 0.75 - uy * 0.62, -1, 1) * 60 }); }
      else segs.push({ t, d, a, b, path: curPlan(a, b, W, H) });
      last = b; return api; },
    click(t, sound = 0) { clicks.push(t); const r = el('i', '', c); rings.push(r); if (sound) cue(t, 'click', sound); return api; },
    hide(t) { vis.push([t, 0]); return api; },
    // where the tip is at time t (for things it carries)
    pos(t) { return api._state(t).p; },
    end() { return last; },
    _state(t) {
      let s = segs[0]; for (const g of segs) if (g.t <= t) s = g; if (!s) return { p: { x: 0, y: 0 }, turn: 0, lean: 0, sq: 1, axis: 0 };
      if (s.d === 0 || t >= s.t + s.d) return { p: s.b, turn: 0, lean: 0, sq: 1, axis: 0 };
      const p = springP((t - s.t) / s.d);
      if (s.hop) { const w = Math.sin(p * Math.PI); return { p: { x: s.a.x + (s.b.x - s.a.x) * p, y: s.a.y + (s.b.y - s.a.y) * p }, turn: 0, lean: s.lean * w, sq: 1 - 0.15 * w, axis: s.axis }; }
      const { p: pt, tg } = pathAt(s.path, p), hd = Math.hypot(tg.x, tg.y) < 0.001 ? CUR_REST_A : Math.atan2(tg.y, tg.x) * 180 / Math.PI;
      return { p: pt, turn: wrapA(hd - CUR_REST_A), lean: 0, sq: 1, axis: hd, s, pp: p };
    },
  };
  per.push((t) => {
    const st = api._state(t);
    if (st.s) { const e = 1 / 240, q0 = api._state(t - e).p, q1 = api._state(t + e).p; st.sq = clampN(1 - Math.hypot(q1.x - q0.x, q1.y - q0.y) / (2 * e) / 5500, 0.7, 1); }
    // visibility: grows in from a blur (0.35 s), fades out (0.25 s)
    let o = 0, g = 1, bl = 0, wig = 0;
    for (const [vt, on, wg] of vis) if (t >= vt) { const u = (t - vt);
      if (on) { const k = clampN(u / 0.35, 0, 1), e = 1 - Math.pow(1 - k, 3); o = clampN(u / 0.2, 0, 1); g = 0.4 + 0.6 * e; bl = 5 * (1 - e);
        const w = (u - 0.35) / 0.6; wig = wg && w > 0 && w < 1 ? (w < 0.3 ? -14 * Math.sin(w / 0.3 * Math.PI / 2) : w < 0.7 ? -14 + 28 * (1 - Math.cos((w - 0.3) / 0.4 * Math.PI)) / 2 : 14 * Math.cos((w - 0.7) / 0.3 * Math.PI / 2)) : 0; }
      else { o = 1 - clampN(u / 0.25, 0, 1); g = 1; bl = 0; wig = 0; } }
    c.style.opacity = o.toFixed(3);
    c.style.transform = `translate(${st.p.x.toFixed(2)}px,${st.p.y.toFixed(2)}px)`;
    body.style.transform = `rotate(${st.axis.toFixed(2)}deg) scale(1,${st.sq.toFixed(3)}) rotate(${(-st.axis).toFixed(2)}deg) rotate(${(st.turn + st.lean).toFixed(2)}deg) scale(${g.toFixed(3)})`;
    body.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : 'none';
    // press: down to 0.8 in 0.06 s, back over 0.14 s
    let pr = 1; for (const ct of clicks) { const u = t - ct; if (u >= 0 && u < 0.2) pr = Math.min(pr, u < 0.06 ? 1 - 0.2 * (u / 0.06) : 0.8 + 0.2 * ((u - 0.06) / 0.14)); }
    svg.style.transform = `rotate(${wig.toFixed(2)}deg) scale(${pr.toFixed(3)})`;
    clicks.forEach((ct, i) => { const u = (t - ct) / 0.6, r = rings[i]; if (u < 0 || u > 1) { r.style.opacity = 0; return; } const e = 1 - Math.pow(1 - u, 2);
      r.style.opacity = (1 - e).toFixed(3); r.style.transform = `scale(${(0.25 + 1.25 * e).toFixed(3)})`; });
  });
  return api;
};
// the centre (or any fraction) of node n in root's coordinates, from the laid-out boxes (no transforms between them)
const ptIn = (n, root, fx = 0.5, fy = 0.5) => { let x = n.offsetWidth * fx, y = n.offsetHeight * fy; for (let k = n; k && k !== root; k = k.offsetParent) { x += k.offsetLeft; y += k.offsetTop; } return { x, y }; };

// ---------- text morph: torph's look (lochie/torph: letters shared by both words glide to their new places, the rest fade out and in,
// the box eases to its new width; 0.42 s on cubic-bezier(.19,1,.22,1)). torph animates with live WAAPI, which a seeked render can't
// drive, so this rebuilds it on the timeline. morph(node, 'Received', [[t, 'Incomplete'], ...])
CustomEase.create('torph', '0.19,1,0.22,1');
const morph = (node, first, steps, d = 0.42) => {
  const ez = gsap.parseEase('torph'), texts = [first, ...steps.map((s) => s[1])];
  node.style.display = 'inline-block'; node.style.position = 'relative'; node.style.whiteSpace = 'pre'; node.style.verticalAlign = 'bottom';
  // measure each text's letters where they'd sit
  const lays = texts.map((tx) => { node.innerHTML = [...tx].map((ch) => `<span>${ch === ' ' ? ' ' : ch.replace('&', '&amp;').replace('<', '&lt;')}</span>`).join('');
    const sp = [...node.children]; return { w: node.getBoundingClientRect().width / (gsap.getProperty(node, 'scale') || 1) || node.offsetWidth, h: node.offsetHeight, xs: sp.map((s) => s.offsetLeft), chs: [...tx] }; });
  node.innerHTML = '';
  const H = Math.max(...lays.map((l) => l.h)); node.style.height = `${H}px`;
  const mk = (ch) => { const s = el('span', '', node, ch === ' ' ? ' ' : ch); s.style.cssText = 'position:absolute;left:0;top:0;will-change:transform,opacity'; s.kf = []; return s; };
  let cur = lays[0].chs.map((ch, i) => { const s = mk(ch); s.kf.push([-1, lays[0].xs[i], 1]); return s; });
  const wkf = [[-1, lays[0].w]];
  steps.forEach(([t], k) => { const A = lays[k], B = lays[k + 1];
    // longest common subsequence of letters: those glide, the rest swap
    const n = A.chs.length, m = B.chs.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A.chs[i] === B.chs[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const match = new Array(m).fill(-1); for (let i = 0, j = 0; i < n && j < m;) { if (A.chs[i] === B.chs[j]) { match[j] = i; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    const used = new Set(match.filter((i) => i >= 0)), next = [];
    cur.forEach((s, i) => { if (!used.has(i)) s.kf.push([t, s.kf.at(-1)[1], 0]); });
    B.chs.forEach((ch, j) => { if (match[j] >= 0) { const s = cur[match[j]]; s.kf.push([t, B.xs[j], 1]); next.push(s); }
      else { const s = mk(ch); s.kf.push([-1, B.xs[j], 0], [t + d * 0.25, B.xs[j], 1]); next.push(s); } });
    wkf.push([t, B.w]); cur = next; });
  const all = [...node.children];
  const val = (kf, t, i) => { let v = kf[0][i]; for (let q = 1; q < kf.length; q++) { const [kt] = kf[q]; if (t < kt) break; const p = ez(clampN((t - kt) / d, 0, 1)); v = kf[q - 1][i] + (kf[q][i] - kf[q - 1][i]) * p; } return v; };
  per.push((t) => { node.style.width = `${val(wkf, t, 1).toFixed(2)}px`;
    for (const s of all) { const x = val(s.kf, t, 1), o = val(s.kf, t, 2); s.style.transform = `translateX(${x.toFixed(2)}px)`; s.style.opacity = o.toFixed(3); s.style.filter = o > 0.02 && o < 0.98 ? `blur(${((1 - o) * 3).toFixed(2)}px)` : 'none'; } });
  return node;
};
