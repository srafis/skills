#!/usr/bin/env python3
"""Sample the encoded deliverable, including its last frame. Does not create a preview movie."""
import argparse,subprocess
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__);p.add_argument('film',type=Path);p.add_argument('--out',type=Path,default=Path('encoded-stills'));p.add_argument('--step',type=float,default=2.5)
a=p.parse_args()
if a.step<=0:p.error('step must be positive')
duration=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(a.film)],capture_output=True,text=True,check=True).stdout)
a.out.mkdir(parents=True,exist_ok=True);times=[];k=0
while k*a.step<duration:times.append(k*a.step);k+=1
times.append(max(0,duration-1/60))
for t in times:
    output=a.out/f"t{t:.3f}".replace('.','_');output=output.with_name(output.name+'.png')
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(a.film),'-frames:v','1',str(output)],check=True)
print('Sampled',len(times),'frames into',a.out)
