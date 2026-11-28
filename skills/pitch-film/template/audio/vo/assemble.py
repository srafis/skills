"""Assemble Scribe-aligned phrases at natural speed; emit audio/vo.wav and video/timeline.json.
Zero pause groups stay one continuous PCM segment: no cut or fade inside a word.
python -I audio/vo/assemble.py
"""
import array
import json
import math
import subprocess
import sys
import wave
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent))
from common import norm, ROOT
SR=44100

def pcm(path):
    raw=subprocess.run(['ffmpeg','-v','error','-i',str(path),'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    result=array.array('h',raw)
    if sys.byteorder!='little':result.byteswap()
    return result

def quietest(a,t0,t1):
    """Lowest-energy 10ms window, clamped to audio. Never inspect negative sample indices."""
    lo=max(0,int(t0*SR));hi=min(len(a),int(t1*SR));n=SR//100
    if hi-lo<n:return max(0,min(len(a)/SR,(t0+t1)/2))
    best=min(range(lo,hi-n+1,max(1,n//2)),key=lambda i:sum(abs(v) for v in a[i:i+n:4]))
    return (best+n//2)/SR

def main():
    plan=json.loads((HERE/'plan.json').read_text())
    lead=float(plan.get('lead',.4))
    if not math.isfinite(lead) or lead<0:raise ValueError('Invalid lead')
    out=array.array('h',[0]*round(lead*SR));lines=[];words=[];seen=set()
    for act in plan['acts']:
        a=pcm(HERE/f"{act['id']}.mp3");duration=len(a)/SR
        ws=json.loads((HERE/f"{act['id']}.words.json").read_text())
        ws=[w for w in ws if norm(w['text'])]
        prev_start=-1
        for w in ws:
            if not 0<=w['start']<=w['end']<=duration+.03 or w['start']<prev_start:
                raise ValueError(f"Invalid Scribe times in {act['id']}")
            prev_start=w['start']
        chunks=[];k=0
        for p in act['phrases']:
            if p['id'] in seen:raise ValueError(f"Duplicate line id: {p['id']}")
            seen.add(p['id'])
            expected=[norm(w) for w in p['text'].split() if norm(w)]
            chunk=ws[k:k+len(expected)];k+=len(expected)
            if [norm(w['text']) for w in chunk]!=expected:
                raise ValueError(f"{p['id']}: plan does not match Scribe. Correct punctuation/tokenisation/pronunciation aliases; never guess word times.")
            if not chunk:raise ValueError('Empty phrase')
            display=p.get('display',p['text'])
            dw=[w for w in display.split() if norm(w)]
            if len(dw)!=len(chunk):raise ValueError('display and spoken text must have equal token counts; align differing tokenisations explicitly')
            pause=float(p['pause'])
            if not math.isfinite(pause) or pause<0:raise ValueError('Invalid pause')
            chunks.append((p,chunk,dw,pause))
        if k!=len(ws):raise ValueError(f"{act['id']}: unconsumed Scribe words")
        groups=[];current=[]
        for item in chunks:
            current.append(item)
            if item[3]>0:groups.append(current);current=[]
        if current:groups.append(current)
        boundary=0.0
        for gi,group in enumerate(groups):
            first=group[0][1][0]['start'];last=group[-1][1][-1]['end']
            lo=max(boundary,first-.4);hi=max(lo,first-.15)
            s0=quietest(a,lo,hi) if hi-lo>=.01 else lo
            if gi+1<len(groups):
                nxt=groups[gi+1][0][1][0]['start']
                if nxt-last<.025:raise ValueError('No safe phrase gap; inspect STT and listen, or use a 0s continuous join')
                hi=min(last+.4,nxt-.012)
                lo=min(last+.15,hi-.01)
                lo=max(last+.005,lo)
                s1=quietest(a,lo,hi)
            else:s1=quietest(a,min(duration,last+.15),min(duration,last+.4))
            if s0>first or s1<last:raise ValueError('Cut would remove voiced audio; inspect word times')
            # One copy and 20ms fades only at the group's outer edges.
            i0=round(s0*SR);i1=round(s1*SR);base=len(out)/SR-i0/SR
            segment=a[i0:i1];fade=min(round(.02*SR),len(segment)//2)
            for i in range(fade):
                segment[i]=round(segment[i]*i/fade)
                segment[-1-i]=round(segment[-1-i]*i/fade)
            out.extend(segment)
            for p,chunk,dw,pause in group:
                lines.append({'id':p['id'],'act':act['id'],'text':p.get('display',p['text']),
                    'start':round(base+chunk[0]['start'],3),'end':round(base+chunk[-1]['end'],3)})
                for w,label in zip(chunk,dw):words.append({'line':p['id'],'w':label,'spoken':w['text'],'start':round(base+w['start'],3),'end':round(base+w['end'],3)})
            out.extend(array.array('h',[0]*round(group[-1][3]*SR)))
            boundary=s1
    dest=ROOT/'audio/vo.wav'
    if sys.byteorder!='little':out.byteswap()
    with wave.open(str(dest),'wb') as f:
        f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(out.tobytes())
    tl={'duration':round(len(out)/SR,3),'lines':lines,'words':words}
    (ROOT/'video/timeline.json').write_text(json.dumps(tl,indent=2)+'\n')
    rushed=[]
    for l in lines:
        lw=[w for w in words if w['line']==l['id']]
        dur=max(0.05,l['end']-l['start'])
        wpm=len(lw)/dur*60.0
        if len(lw)>=5 and wpm>175:rushed.append((l['id'],round(wpm),len(lw),round(dur,2)))
    spoken=sum(max(0.0,l['end']-l['start']) for l in lines)
    avg_wpm=round(len(words)/max(0.1,spoken)*60.0) if words else 0
    print(f"Assembled at natural speed: {tl['duration']} seconds; {len(lines)} lines; avg spoken pace {avg_wpm} WPM")
    for lid,wpm,cnt,dur in rushed:
        print(f"WARNING: line '{lid}' is rushed ({wpm} WPM; {cnt} words in {dur}s) — split run-on sentences instead of letting TTS sprint.")
if __name__=='__main__':main()
