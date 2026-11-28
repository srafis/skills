// The series signature, extracted from film 2. One line must contain the full sign-off.
const sifarsOutro = (parent, lineId) => {
const tAt = W(lineId, 'at'), tSif = W(lineId, 'Sifars');
const LOCK_Y = 550, TAG_Y = 390, URL_Y = 700, LK = 0.272;   // even ~40 px gaps: line / lockup / url, the block 40 px higher
const sub2 = el('div', 'mid abs', parent); place(sub2, 960, TAG_Y); sub2.style.color = '#efe5de'; sub2.style.fontSize = '48px';
wordsIn(words(sub2, 'We build agents like this, at'), ['We','build','agents','like','this','at'].map(w => W(lineId,w)), 0.5);
tl.to(sub2, { color: '#d9cdc5', duration: 0.8 }, tSif + 0.3);
const MD = 713 * LK, WW = 1646 * LK, LW = 2400 * LK;
const markX = 960 - LW / 2 + MD / 2, wordX = 960 - LW / 2 + MD + 44 * LK + WW / 2, SLIDE = 960 - markX;   // final centres
const smk = img('/assets/sifars-mark-white.png', 'abs', parent); smk.style.width = `${MD}px`; place(smk, 960, LOCK_Y);
const swd = img('/assets/sifars-wordmark-white.png', 'abs', parent); swd.style.width = `${WW}px`; place(swd, wordX + SLIDE, LOCK_Y);
tl.fromTo(smk, { opacity: 0, rotation: -75, scale: 0.94, filter: 'blur(10px)' }, { opacity: 1, rotation: 0, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'enter' }, tAt - 0.2);
// mark and word ride one ease, and the word's feathered mask opens ~0.38s before "Sifars" so the lockup lands on the spoken name
const WIPE = { duration: 1.0, ease: 'power2.inOut' }, wipe = { p: 0 }, tWipe = Math.max(0, tSif - 0.38);
tl.fromTo(smk, { x: 960 }, { x: markX, ...WIPE, immediateRender: false }, tWipe);
tl.fromTo(swd, { x: wordX + SLIDE }, { x: wordX, ...WIPE, immediateRender: false }, tWipe);
tl.fromTo(wipe, { p: 0 }, { p: 1, ...WIPE, immediateRender: false }, tWipe);
per.push(() => { const a = -32 + 132 * wipe.p, m = `linear-gradient(90deg, #000 ${a.toFixed(2)}%, transparent ${(a + 32).toFixed(2)}%)`;
  if (swd._m !== m) { swd.style.maskImage = swd.style.webkitMaskImage = m; swd._m = m; } });
// a soft warm light gathers behind the mark (no ring burst)
tl.set(blobs[2], { x: 160, y: LOCK_Y / 6 }, Math.max(0, tSif - 1));
tl.fromTo(blobs[2], { a: 0, r: 30 }, { a: 0.26, r: 80, duration: 2.2, ease: 'sine.out', immediateRender: false }, Math.max(0, tAt - 0.1));
const url = el('div', 'small abs', parent, 'sifars.com'); place(url, 960, URL_Y); url.style.color = '#b5a79e'; url.style.letterSpacing = '.03em';
gsap.set(url, { opacity: 0 });
tl.fromTo(url, { opacity: 0, y: URL_Y + 10 }, { opacity: 1, y: URL_Y, duration: 0.8, ease: 'enter', immediateRender: false }, tSif + 1.0);

// Keep outro text steady at scale: 1 (no slow scale drift that makes glyphs boil).
// When film.outro_sunset is enabled, glide the screen down gradually from "Sifars" in lockstep with the low-pass piano fade.
tl.set('#fade', { opacity: 0.004 }, Math.max(0, LS(lineId) - 0.12));
const fadeStart = film.outro_sunset ? Math.min(END - 1.2, tSif + 0.45) : END - 1.2;
tl.fromTo('#fade', { opacity: 0.004 }, { opacity: 1, duration: Math.max(1.2, END - fadeStart), ease: 'sine.inOut', immediateRender: false }, fadeStart);
};
