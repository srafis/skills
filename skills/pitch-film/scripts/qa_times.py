#!/usr/bin/env python3
"""Print still times for all scenes, line starts, transitions and regular samples.
From project/video: python /path/to/skill/scripts/qa_times.py .. | xargs env DSF=1 node render.mjs stills
Run render.mjs meta first. Does not render or spend credits itself.
"""
import argparse,json
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__);p.add_argument('project',type=Path);p.add_argument('--step',type=float,default=2.5)
a=p.parse_args()
if a.step<=0:p.error('step must be positive')
v=a.project/'video';tl=json.loads((v/'timeline.json').read_text());meta=json.loads((v/'meta.json').read_text());end=meta['duration']
sched=json.loads((v/'sched.json').read_text());times={0,.1,.3,.5,end-1/60}
k=0
while k*a.step<end:times.add(k*a.step);k+=1
for s in sched:
    times.add((s['S']+s['E'])/2)
    for t in [s['S'],s['A'],s['E']]:
        for off in [-.1,-1/60,0,1/60,.1,.4]:times.add(t+off)
for l in tl['lines']:
    times.update([l['start'],(l['start']+l['end'])/2,l['end']])
print(' '.join(f'{t:.4f}' for t in sorted({round(max(0,min(end,t)),4) for t in times})))
