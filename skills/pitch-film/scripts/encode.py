#!/usr/bin/env python3
"""Encode global subsamples without downscaling. Requires freshly generated video/meta.json.
python encode.py PROJECT final.mp4
python encode.py PROJECT part.mp4 --start-frame 0 --end-frame 360 --silent
1080p is allowed ONLY when a preview was requested: --allow-preview.
"""
import argparse,json,subprocess
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__);p.add_argument('project',type=Path);p.add_argument('out',type=Path)
p.add_argument('--start-frame',type=int,default=0);p.add_argument('--end-frame',type=int);p.add_argument('--silent',action='store_true');p.add_argument('--allow-preview',action='store_true');p.add_argument('--crf',type=int,default=17);p.add_argument('--dry-run',action='store_true')
a=p.parse_args();root=a.project.resolve();v=root/'video';meta=json.loads((v/'meta.json').read_text())
start=a.start_frame;end=a.end_frame if a.end_frame is not None else meta['frames']
if meta['fps']!=60 or meta['sub']!=3:p.error('Expected 60fps and 3 subsamples')
if not 0<=start<end<=meta['frames']:p.error('Invalid frame range [start,end)')
first=v/'frames'/f's{start*3:06}.jpg'
if not a.dry_run:
    for n in range(start*3,end*3):
        if not (v/'frames'/f's{n:06}.jpg').is_file():p.error(f'Missing global sample {n}; do not encode a gap')
    shape=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=width,height','-of','json',str(first)],capture_output=True,text=True,check=True).stdout)['streams'][0]
    if (shape['width'],shape['height'])!=(3840,2160) and not a.allow_preview:p.error('Final must be 3840x2160. Re-render with DSF=2')
# tmix outputs a rolling average. Keep only each group's THIRD sample; resetting PTS gives 60fps.
filters="tmix=frames=3,select='eq(mod(n\\,3)\\,2)',setpts=N/(60*TB),scale=iw:ih:out_color_matrix=bt709:out_range=tv,format=yuv420p,sidedata=mode=delete:type=ICC_PROFILE,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709"
cmd=['ffmpeg','-v','error','-y','-framerate','180','-start_number',str(start*3),'-i',str(v/'frames/s%06d.jpg')]
if not a.silent:cmd+=['-ss',str(start/60),'-i',str(root/'audio/mix.wav')]
cmd+=['-vf',filters,'-frames:v',str(end-start),'-r','60','-c:v','libx264','-preset','slow','-crf',str(a.crf),'-tag:v','avc1','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv','-movflags','+faststart']
cmd+=['-an'] if a.silent else ['-c:a','aac','-b:a','256k','-t',str((end-start)/60)]
cmd+=[str(a.out.resolve())]
if a.dry_run:
    import shlex
    print(shlex.join(cmd))
else:subprocess.run(cmd,check=True)
