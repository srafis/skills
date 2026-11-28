#!/usr/bin/env python3
"""Plan or run a Linux + ssh mac split. Mac gets 60%; only allowlisted video inputs cross SSH.
python split_render.py PROJECT final.mp4              # plan only; no SSH
python split_render.py PROJECT final.mp4 --run        # renders and encodes both parts, concats, muxes
Requires local+remote ffmpeg, node>=20, npm, and `ssh mac` already configured.
"""
import argparse,json,math,os,re,shlex,shutil,subprocess,tarfile,tempfile
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__);p.add_argument('project',type=Path);p.add_argument('out',type=Path)
p.add_argument('--host',default='mac');p.add_argument('--remote-dir',default='pitch-film-render');p.add_argument('--mac-share',type=float,default=.60)
p.add_argument('--split-sec',type=float,help='Optional clean scene-transition second for the Mac/Linux split (avoids mid-scene font seams)')
p.add_argument('--workers-local',type=int,default=4);p.add_argument('--workers-mac',type=int,default=4);p.add_argument('--run',action='store_true')
a=p.parse_args();root=a.project.resolve();scripts=Path(__file__).resolve().parent
if not 0<a.mac_share<1:p.error('mac-share must be between 0 and 1')
if not re.fullmatch(r'[A-Za-z0-9_.-]+',a.host) or not re.fullmatch(r'[A-Za-z0-9_./-]+',a.remote_dir) or a.remote_dir.startswith('-'):p.error('Use a simple SSH alias and remote directory')
if min(a.workers_local,a.workers_mac)<1:p.error('Workers must be positive')
tl=json.loads((root/'video/timeline.json').read_text());film=json.loads((root/'video/film.json').read_text());duration=tl['duration']+film['tail']
count=math.ceil(duration*60)
if a.split_sec is not None:
    if not 0<a.split_sec<duration:p.error('split-sec must lie strictly inside (0, duration)')
    split=max(1,min(count-1,round(a.split_sec*60)))
else:
    split=max(1,min(count-1,round(count*a.mac_share)))
print(f'Mac [0,{split}) output frames; Linux [{split},{count}); exactly {count} frames. Global sample split={split*3}.',flush=True)
print('Remote PATH=/opt/homebrew/bin:$PATH; npm install; npx playwright install chromium-headless-shell.',flush=True)
print('No node_modules, .env, audio, frames or stills are transferred. Fresh partial folders are created by the renderer.',flush=True)
if not a.run:raise SystemExit(0)
if not (root/'audio/mix.wav').is_file():p.error('Build the final audio/mix.wav before running the split')
run=lambda cmd,**kw:subprocess.run(cmd,check=True,**kw)
run(['node','build.mjs'],cwd=root/'video')
env={**os.environ,'DSF':'2'}
run(['node','render.mjs','meta'],cwd=root/'video',env=env)
with tempfile.TemporaryDirectory(prefix='pitch-split-', dir=root) as td:
    tmp=Path(td);payload=tmp/'inputs.tar'
    with tarfile.open(payload,'w') as tar:
        for name in ['index.html','style.css','build.mjs','render.mjs','package.json','film.json','timeline.json','src','assets']:
            path=root/'video'/name
            items=[path] if path.is_file() else [x for x in path.rglob('*') if x.is_file()]
            for item in items:
                if item.is_symlink():raise ValueError('Resolve reviewed assets to regular files before transfer')
                tar.add(item,arcname='video/'+str(item.relative_to(root/'video')),recursive=False)
        tar.add(scripts/'encode.py',arcname='scripts/encode.py',recursive=False)
    remote=shlex.quote(a.remote_dir)
    with payload.open('rb') as f:run(['ssh',a.host,f'mkdir -p {remote} && tar -xf - -C {remote}'],stdin=f)
    command=(f'export PATH=/opt/homebrew/bin:$PATH; cd {remote}/video && npm install && '
        f'npx playwright install chromium-headless-shell && node build.mjs && DSF=2 node render.mjs frames {a.workers_mac} 0 {split/60:.12f} && '
        f'cd .. && python3 scripts/encode.py . part-mac.mp4 --end-frame {split} --silent')
    remote_job=subprocess.Popen(['ssh',a.host,command])
    try:
        run(['node','render.mjs','frames',str(a.workers_local),f'{split/60:.12f}',str(duration)],cwd=root/'video',env=env)
        run(['python3',str(scripts/'encode.py'),str(root),str(tmp/'part-linux.mp4'),'--start-frame',str(split),'--end-frame',str(count),'--silent'])
        if remote_job.wait()!=0:raise RuntimeError('Mac render failed; see its log above')
    except BaseException:
        if remote_job.poll() is None:remote_job.terminate();remote_job.wait()
        # SSH termination may leave remote work alive. Inspect its recorded process/job before retrying.
        raise
    run(['scp',f'{a.host}:{a.remote_dir}/part-mac.mp4',str(tmp/'part-mac.mp4')])
    listing=tmp/'concat.txt';listing.write_text("file 'part-mac.mp4'\nfile 'part-linux.mp4'\n")
    joined=tmp/'joined.mp4'
    run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(listing),'-c','copy',str(joined)])
    run(['ffmpeg','-v','error','-y','-i',str(joined),'-i',str(root/'audio/mix.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',str(a.out.resolve())])
print(a.out)
