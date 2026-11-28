// Shared module: built from src/*.js. All times are seconds. No wall-clock animation.
const timeline = await (await fetch('/timeline.json')).json();
const film = await (await fetch('/film.json')).json();
const scenes = [];
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');   // apostrophes of either kind ignored
const W = (line, word, nth = 0) => {
  const hits = timeline.words.filter((w) => w.line === line && norm(w.w) === norm(word));
  if (!hits[nth]) throw new Error(`W(): "${word}" not in ${line}`);
  return hits[nth].start;
};
const lineById = (id) => { const l = timeline.lines.find((l) => l.id === id); if (!l) throw new Error(`Missing line: ${id}`); return l; };
const LS = (id) => lineById(id).start;
const LE = (id) => lineById(id).end;
await Promise.all(['400 20px "SF Pro"', '500 120px "SF Pro"', '600 20px "SF Pro"', '700 20px "SF Pro"',
  '400 20px "Lato"', '700 20px "Lato"', '900 20px "Lato"'].map((f) => document.fonts.load(f)));


const END = timeline.duration + film.tail;   // logo hold after the last word
gsap.registerPlugin(CustomEase);
CustomEase.create('enter', '0.23,1,0.32,1');   // one strong ease-out for every entrance and exit (no ease-in, no bounce); on-screen moves stay ease-in-out
const tl = gsap.timeline({ paused: true });
const world = document.getElementById('world');
const per = [];                        // per-frame hooks: f(t)
const sfx = [];                        // sound cues: { t, id, gain }
const cue = (t, id, gain = 1, dur = 0) => sfx.push({ t: +t.toFixed(3), id, gain, ...(dur ? { dur: +dur.toFixed(3) } : {}) });   // dur trims the sound
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
const shot = (t0, t1, id = `shot${scenes.length + 1}`, anchor = t0) => { scenes.push({ id, S: t0, A: anchor, E: t1 }); const s = el('div', 'shot', world); tl.set(s, { visibility: 'visible' }, t0); tl.set(s, { visibility: 'hidden' }, t1); return s; };
const cam = (parent, origin = '50% 50%') => { const c = el('div', 'abs p3', parent); gsap.set(c, { width: 1920, height: 1080, transformOrigin: origin }); return c; };
const place = (e, x, y, z = 0, extra = {}) => gsap.set(e, { left: 0, top: 0, x, y, z, xPercent: -50, yPercent: -50, transformPerspective: 0, ...extra });
const wordsIn = (nodes, times, d = 0.55) => nodes.forEach((n, i) => tl.fromTo(n, { opacity: 0, filter: 'blur(14px)', y: 26 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: d, ease: 'enter', immediateRender: false }, times[i]));
const words = (parent, html) => { parent.innerHTML = html.split(' ').map((w) => (w.startsWith('*') ? `<span class="w o">${w.slice(1)}</span>` : `<span class="w">${w}</span>`)).join(' '); const ns = [...parent.querySelectorAll('.w')]; gsap.set(ns, { opacity: 0, filter: 'blur(14px)', y: 26 }); return ns; };
const out = (n, t, d = 0.5, extra = {}) => tl.to(n, { opacity: 0, filter: 'blur(16px)', duration: d, ease: 'enter', ...extra }, t);
// enter from an offset state back to where place() put it, on the 'enter' curve (starts at ~4.3x its average speed, like
// power3.out: expo.out started at ~7x, so frame 1 carried 11-15% of the travel and opacity, a brightness jump and ghosts)
const enter = (n, t, from = {}, d = 0.8, ease = 'enter') => { const to = {}; for (const k in from) to[k] = gsap.getProperty(n, k); const s = gsap.getProperty(n, 'scale') || 1;
  gsap.set(n, { opacity: 0 });
  return tl.fromTo(n, { opacity: 0, scale: s * 0.94, filter: 'blur(10px)', ...from }, { opacity: 1, scale: s, filter: 'blur(0px)', ...to, duration: d, ease, immediateRender: false }, t); };
// camera framing: put point (px, py) of a 1920x1080 plane at screen (qx, qy) with scale s
const focus = (px, py, s, qx = 960, qy = 540) => ({ scale: s, x: qx - 960 - s * (px - 960), y: qy - 540 - s * (py - 540) });
const typer = (node, text, t0, t1, prefix = '', caretEl = null) => per.push((t) => {
  t = Math.round(t * 60) / 60;   // frame-quantised: the 3 motion-blur sub-samples see the same text/caret (no doubled caret, no half-opacity glyph)
  const p = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))), n = Math.round(p * text.length);
  const html = t < t0 ? '' : prefix + text.slice(0, n).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');   // the prefix (e.g. '@dot') arrives with the first keystroke
  if (node._h !== html) { node.innerHTML = html; node._h = html; }
  if (caretEl) caretEl.style.opacity = t > t0 - 0.6 && t < t1 + 0.3 && (p < 1 ? true : Math.floor(t * 2.2) % 2 === 0) ? 1 : 0;
});
const hl = (n, t, d = 0.45) => tl.to(n, { backgroundSize: '100% 100%', duration: d, ease: 'enter' }, t);
const img = (src, cls, parent) => { const i = el('img', cls, parent); i.src = src; return i; };
const LOGO = Object.fromEntries(['slack', 'outlook', 'onedrive', 'apple', 'gmail', 'drive', 'dropbox', 'microsoft-excel', 'google-sheets', 'whatsapp-icon', 'microsoft-teams', 'asana-logo', 'quickbooks', 'xero', 'sage'].map((k) => [k, `/assets/logos/${k}.svg`]));
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

