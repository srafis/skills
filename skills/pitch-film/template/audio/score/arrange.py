"""Arrange a licensed real track onto story anchors. Pitch-preserving stretch applies ONLY to music.
python -I audio/score/arrange.py track.mp3 beats.json parts.json arranged.wav
Paths are relative to audio/score/. beats.json = [seconds,...]; parts.json schema is in references/audio.md.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent))
from common import timing,at

def main():
    p=argparse.ArgumentParser(description=__doc__)
    for name in ['track','beats','parts','out']:p.add_argument(name)
    args=p.parse_args();tl,_,end=timing();xf=.8
    track=HERE/args.track;beats=json.loads((HERE/args.beats).read_text());parts=json.loads((HERE/args.parts).read_text())
    if not beats:raise ValueError('Supply a measured beat grid for the selected recording')
    beats=sorted(float(x) for x in beats)
    snap=lambda t:min(beats,key=lambda b:abs(b-t))
    track_dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(track)],capture_output=True,text=True,check=True).stdout)
    fc=[];labels=[];previous=0
    for i,part in enumerate(parts):
        f0=at(part['film_from'],tl,end);f1=at(part['film_to'],tl,end)
        if abs(f0-previous)>.001 or f1<=f0:raise ValueError('Parts must cover contiguous film time from 0 to END')
        last=i==len(parts)-1
        s0=snap(part['source_from']);s1=part['source_to'] if last else snap(part['source_to'])
        tempo=(s1-s0)/(f1-f0)
        if not .85<=tempo<=1.15:raise ValueError(f'part {i}: stretch {tempo:.3f} outside 0.85..1.15; pick a better section')
        length=f1-f0+(0 if last else xf);source_length=length*tempo
        if s0<0 or s0+source_length>track_dur+.02:raise ValueError('Selected source plus crossfade exceeds track duration')
        if length<=xf and len(parts)>1:raise ValueError('Part too short for 0.8s crossfade')
        fc.append(f'[0:a]atrim=start={s0:.6f}:duration={source_length:.6f},asetpts=PTS-STARTPTS,aresample=48000,rubberband=tempo={tempo:.8f}:pitchq=quality,apad,atrim=0:{length:.6f}[p{i}]')
        labels.append(f'[p{i}]');previous=f1
        print(f'Part {i}: film {f0:.2f}..{f1:.2f}; source {s0:.2f}..{s1:.2f}; tempo {tempo:.3f}')
    if not labels or abs(previous-end)>.001:raise ValueError('Last part must end at END')
    chain=labels[0]
    for i in range(1,len(labels)):
        fc.append(f'{chain}{labels[i]}acrossfade=d={xf}:c1=tri:c2=tri[x{i}]');chain=f'[x{i}]'
    fc.append(f'{chain}atrim=0:{end:.6f},afade=t=out:st={max(0,end-1.5):.6f}:d=1.5[out]')
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(track),'-filter_complex',';'.join(fc),'-map','[out]','-ar','48000','-ac','2',str(HERE/args.out)],check=True)
if __name__=='__main__':main()
