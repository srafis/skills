// =====================================================================================================
// CAPTIONS — the film autoplays muted on LinkedIn: every voiceover line that isn't already on screen as big type gets a
// caption at the bottom, its words lighting up as they are spoken
// =====================================================================================================
// line ids whose words are already on screen as big kinetic type (headline, tagline, sign-off) — they get no caption
const NOCAP = new Set([]);
const capLayer = el('div', 'abs', document.getElementById('stage')); gsap.set(capLayer, { width: 1920, height: 1080 });
document.getElementById('stage').insertBefore(capLayer, document.getElementById('vignette').nextSibling);
// optional display text per line id where the spoken form differs from the written one (e.g. 'Scan one-o-four' → 'Scan_104')
const CAP_TXT = {};
timeline.lines.forEach((l, li) => {
  if (NOCAP.has(l.id)) return;
  const next = timeline.lines[li + 1], t0 = l.start - 0.12, t1 = Math.min(l.end + 0.7, next ? next.start - 0.12 : l.end + 0.7);
  const ws = timeline.words.filter((w) => w.line === l.id);
  const c = el('div', 'vcap abs', capLayer);
  // display text: the line as written (Scribe's "one-o-four" shown as the filename); word spans share the voice's timing
  const shown = (CAP_TXT[l.id] || l.text).split(' ');
  const spans = shown.map((w) => el('span', '', c, w + ' '));
  place(c, 960, 1034);
  per.push((t) => {
    const a = Math.min(1, Math.max(0, (t - t0) / 0.2), Math.max(0, (t1 - t) / 0.2));
    if (c._a !== a) { c.style.opacity = a; c._a = a; }
    if (a <= 0) return;
    spans.forEach((s, i) => { const w = ws[Math.min(i * ws.length / spans.length | 0, ws.length - 1)]; const on = t >= w.start - 0.05 ? 1 : 0.38; if (s._o !== on) { s.style.opacity = on; s._o = on; } });
  });
});
