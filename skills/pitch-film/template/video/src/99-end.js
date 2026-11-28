// ---------- hooks for the renderer ----------
window.__duration = END;
window.__sfx = sfx.sort((a, b) => a.t - b.t);
window.__sched = scenes;
window.__seek = (t) => { t = Math.min(Math.max(t, 0), END); tl.time(t, false); per.forEach((f) => f(t)); drawGlow(t); };
await document.fonts.ready;
await Promise.all([...document.images].map((i) => i.decode()));
if (!document.fonts.check('500 20px "SF Pro"')) throw new Error('SF Pro did not load');
window.__seek(0);
window.__ready = true;
