// Derived from the dot-close renderer. 1920x1080 design space, 60fps, 3 samples/frame.
// DSF=2 means 3840x2160 captures AND final encode. Never downscale the final.
// frames <workers> [a0 a1]: seconds, half-open [a0,a1); filenames use global sample indices.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const FPS = 60, SUB = 3, DSF = Number(process.env.DSF || 2);
if (![1, 2].includes(DSF)) throw new Error('DSF must be 1 (QA) or 2 (4K final)');
const MIME = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.ttf':'font/ttf' };
const browsers = new Set();
const errors = [];
const server = http.createServer((req, res) => {
  let file;
  try { file = path.resolve(ROOT, '.' + decodeURIComponent(req.url.split('?')[0])); }
  catch { res.writeHead(400); res.end(); return; }
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const url = `http://127.0.0.1:${server.address().port}/index.html`;
const failIfErrors = () => { if (errors.length) throw new Error(errors.join('\n')); };
async function openPage() {
  // Playwright chooses its installed browser on Linux AND Mac; no machine-specific cache path.
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
    args: ['--font-render-hinting=none', '--disable-lcd-text'] });
  browsers.add(browser);
  const ctx = await browser.newContext({ viewport: { width:1920, height:1080 }, deviceScaleFactor:DSF });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`); });
  await page.goto(url);
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 60000 }).catch(e => { failIfErrors(); throw e; });
  failIfErrors();
  return page;
}
async function seek(page, t) { await page.evaluate(t => window.__seek(t), t); failIfErrors(); }
async function metadata(page) {
  const data = await page.evaluate(() => ({ duration:window.__duration, sched:window.__sched, sfx:window.__sfx }));
  for (const k of ['sched', 'sfx']) fs.writeFileSync(path.join(ROOT, `${k}.json`), JSON.stringify(data[k], null, 2) + '\n');
  const fingerprint = crypto.createHash('sha256');
  for (const f of ['main.js', 'style.css', 'timeline.json', 'film.json']) fingerprint.update(fs.readFileSync(path.join(ROOT, f)));
  const meta = { duration:data.duration, fps:FPS, sub:SUB, dsf:DSF, width:1920*DSF, height:1080*DSF,
    frames:Math.ceil(data.duration*FPS), fingerprint:fingerprint.digest('hex') };
  fs.writeFileSync(path.join(ROOT, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');
  return meta;
}
const [mode, ...rest] = process.argv.slice(2);
try {
  if (!['stills', 'meta', 'bench', 'frames'].includes(mode)) throw new Error('Usage: node render.mjs stills <t...> | meta | bench <t...> | frames <workers> [a0 a1]');
  const probe = await openPage();
  const meta = await metadata(probe);
  console.log(`Duration ${meta.duration.toFixed(3)}s; ${meta.width}x${meta.height}; ${meta.frames} output frames`);
  if (mode === 'stills' || mode === 'bench') {
    if (!rest.length || rest.some(x => !Number.isFinite(Number(x)) || Number(x) < 0 || Number(x) > meta.duration)) throw new Error('Give valid times within the film');
    if (mode === 'stills') fs.mkdirSync(path.join(ROOT, 'stills'), { recursive:true });
    for (const t of rest.map(Number)) {
      if (mode === 'stills') {
        await seek(probe, t);
        await probe.screenshot({ path:path.join(ROOT, 'stills', `t${String(t).replace('.', '_')}.png`) });
      } else {
        const start = Date.now();
        for (let k=0;k<SUB;k++) { await seek(probe, t+k/(FPS*SUB)); await probe.screenshot({ type:'jpeg', quality:92 }); }
        console.log(t, `${Math.round((Date.now()-start)/SUB)}ms/sample`);
      }
    }
  } else if (mode === 'frames') {
    const workers = Number(rest[0] || 4);
    if (!Number.isInteger(workers) || workers<1 || workers>32 || ![0,1,3].includes(rest.length)) throw new Error('frames <1..32 workers> [a0 a1]');
    const partial = rest.length === 3;
    const a0 = partial ? Number(rest[1]) : 0, a1 = partial ? Number(rest[2]) : meta.duration;
    if (!Number.isFinite(a0) || !Number.isFinite(a1) || a0<0 || a1<=a0 || a1>meta.duration+1e-6) throw new Error('Invalid [a0,a1) seconds');
    const startFrame = Math.ceil(a0*FPS-1e-7), endFrame = Math.min(meta.frames, Math.ceil(a1*FPS-1e-7));
    const fdir = path.join(ROOT, 'frames');
    if (!partial) fs.rmSync(fdir, { recursive:true, force:true });
    fs.mkdirSync(fdir, { recursive:true });
    let done=0; const start=Date.now();
    const activeWorkers = Math.min(workers, endFrame - startFrame);
    const chunk = Math.ceil((endFrame - startFrame) / activeWorkers);
    console.log(`Frames [${startFrame},${endFrame}), ${activeWorkers} browsers (contiguous chunks of ~${chunk}), global sNNNNNN.jpg names`);
    const results = await Promise.allSettled(Array.from({ length: activeWorkers }, async (_, w) => {
      const f0 = startFrame + w * chunk;
      const f1 = Math.min(endFrame, f0 + chunk);
      if (f0 >= f1) return;
      const page = w === 0 ? probe : await openPage();
      await seek(page, Math.max(0, f0 / FPS));
      for (let f = f0; f < f1; f++) {
        for (let k = 0; k < SUB; k++) {
          await seek(page, Math.max(0, f / FPS + (k - 1) / (FPS * SUB)));
          await page.screenshot({ path: path.join(fdir, `s${String(f * SUB + k).padStart(6, '0')}.jpg`), type: 'jpeg', quality: 92 });
        }
        if (++done % 600 === 0) console.log(`${done}/${endFrame - startFrame}; ${Math.round((Date.now() - start) / 1000)}s`);
      }
    }));
    const failure = results.find(r => r.status === 'rejected');
    if (failure) throw failure.reason;
    console.log(`Rendered ${done} output frames in ${((Date.now()-start)/1000).toFixed(1)}s`);
  }
  failIfErrors();
} finally {
  await Promise.allSettled([...browsers].map(b => b.close()));
  await new Promise(resolve => server.close(resolve));
}
