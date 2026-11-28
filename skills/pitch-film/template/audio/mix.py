"""Voice, score, visible SFX -> mix.wav. Always rebuild metadata immediately before mixing.
python -I audio/mix.py [--music score/arranged.wav] [--music-gain 0.234]
Paths are relative to audio/. Measure music about 13 LU below the processed voice before choosing the gain.
"""
import argparse
import math
import re
import struct
import subprocess
import sys
import wave
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import AUDIO,VIDEO,load,timing,at

def apply_outro_sunset(src_path, dst_path, t_start, t_end, lp_start=14000.0, lp_end=600.0, exp=1.7, sr=48000):
    """Gradual downhill volume + warm low-pass rolloff from t_start to t_end (e.g. from 'Sifars' through the screen dim)."""
    raw=subprocess.run(['ffmpeg','-v','error','-i',str(src_path),'-ar',str(sr),'-ac','2','-f','f32le','-'],capture_output=True,check=True).stdout
    vals=struct.unpack(f'<{len(raw)//4}f',raw)
    n=len(vals)//2
    i0=max(0,min(n,int(round(t_start*sr))))
    dur=max(0.1,t_end-t_start)
    out=bytearray(n*4)
    lpL=lpR=0.0
    for i in range(n):
        l=vals[2*i]; r=vals[2*i+1]
        if i<i0:
            lpL,lpR=l,r
            oL,oR=l,r
        else:
            u=min(1.0,((i-i0)/sr)/dur)
            fc=lp_start*((lp_end/lp_start)**(u**0.85))
            alpha=1.0-math.exp(-2.0*math.pi*fc/sr)
            lpL+=alpha*(l-lpL); lpR+=alpha*(r-lpR)
            g=(1.0-u)**exp
            oL,oR=lpL*g,lpR*g
        struct.pack_into('<hh',out,i*4,
            max(-32767,min(32767,int(round(max(-1.0,min(1.0,oL))*32767)))),
            max(-32767,min(32767,int(round(max(-1.0,min(1.0,oR))*32767)))))
    with wave.open(str(dst_path),'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(out)

def run(cmd,**kw):return subprocess.run(cmd,check=True,**kw)
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--music',default='score/arranged.wav');p.add_argument('--music-gain',type=float)
    args=p.parse_args()
    run(['node','build.mjs'],cwd=VIDEO);run(['node','render.mjs','meta'],cwd=VIDEO)
    tl,config,end=timing();cues=load(VIDEO/'sfx.json')
    lid=config['sfx_stop_line'];stop=next(l['start'] for l in tl['lines'] if l['id']==lid)+config.get('sfx_stop_offset',-.5)
    # Trim a cue's tail too: an earlier event must not ring into the payoff.
    cues=[c for c in cues if 0<=c['t']<stop]
    gain=args.music_gain if args.music_gain is not None else config.get('music_gain',.234)
    if not math.isfinite(gain) or gain<0:raise ValueError('Invalid music gain')
    spans=[]
    for l in sorted(tl['lines'],key=lambda l:l['start']):
        a0=max(0,l['start']-.25);a1=min(end,l['end']+.15)
        if spans and a0-spans[-1][1]<.9:spans[-1][1]=max(spans[-1][1],a1)
        else:spans.append([a0,a1])
    # Product of only nonoverlapping envelopes. 2dB dip, linear 0.4s ramps.
    duck=10**(-2/20);expr='1'
    for a0,a1 in spans:
        env=f'if(lt(t,{a0:.6f}),1-(1-{duck})*clip((t-{a0-.4:.6f})/0.4,0,1),if(lt(t,{a1:.6f}),{duck},{duck}+(1-{duck})*clip((t-{a1:.6f})/0.4,0,1)))'
        expr+=f'*({env})'
    # Narrative dynamics are separate from the small dialogue duck. dB points
    # can use the same line/word anchors as the rest of the film.
    points=[(at(anchor,tl,end),float(db)) for anchor,db in config.get('music_story',[])]
    if points:
        if any(not math.isfinite(t) or not math.isfinite(db) or not 0<=t<=end for t,db in points):
            raise ValueError('Invalid music_story time/gain')
        if any(b[0]<=a[0] for a,b in zip(points,points[1:])):
            raise ValueError('music_story points must increase strictly')
        story=str(points[-1][1])
        for (t0,g0),(t1,g1) in reversed(list(zip(points,points[1:]))):
            story=f'if(lt(t,{t1:.6f}),({g0})+({g1-g0})*clip((t-{t0:.6f})/{t1-t0:.6f},0,1),{story})'
        expr+=f'*pow(10,({story})/20)'
    music_src=AUDIO/args.music
    sunset=config.get('outro_sunset')
    if sunset:
        sunset_path=AUDIO/'score'/'arranged-sunset.wav'
        apply_outro_sunset(music_src,sunset_path,at(sunset['from'],tl,end),end,
            float(sunset.get('lp_start',14000)),float(sunset.get('lp_end',600)),float(sunset.get('exp',1.7)))
        music_src=sunset_path
    inputs=['-i',str(AUDIO/'vo.wav'),'-i',str(music_src)]
    fc=[f'[0:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=2.3:attack=10:release=140,equalizer=f=180:t=q:w=1.0:g=1.8,equalizer=f=3200:t=q:w=1.2:g=-1.0,treble=g=-1.2:f=6500,volume=1.35,apad=whole_dur={end},atrim=0:{end}[vo]',
        f"[1:a]aresample=48000,asetpts=PTS-STARTPTS,apad=whole_dur={end},atrim=0:{end},afade=t=in:d=1.2,volume='{expr}':eval=frame,volume={gain}[mus]"]
    labels=['[vo]','[mus]']
    levels={}
    for i,c in enumerate(cues):
        if not re.fullmatch(r'[a-z0-9_-]+',c['id']):raise ValueError('Invalid SFX id')
        source=AUDIO/'sfx'/f"{c['id']}.mp3"
        duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(source)]))
        length=min(c.get('dur',duration),duration,stop-c['t'])
        if not math.isfinite(length) or length<=0:raise ValueError('Invalid SFX duration')
        key=(c['id'],length)
        if key not in levels:
            stats=run(['ffmpeg','-nostats','-i',str(source),'-t',str(length),'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
            mean=float(re.search(r'mean_volume: ([-\d.]+)',stats)[1])
            peak=float(re.search(r'max_volume: ([-\d.]+)',stats)[1])
            levels[key]=min(-25-mean,-6-peak)
        inputs+=['-i',str(source)]
        fade=min(.06,length/2)
        ms=round(c['t']*1000)
        cue_gain=.55*c['gain']*10**(levels[key]/20)
        fc.append(f"[{i+2}:a]aresample=48000,atrim=0:{length},afade=t=out:st={length-fade}:d={fade},volume={cue_gain},adelay={ms}|{ms}[s{i}]")
        labels.append(f'[s{i}]')
    end_fade=0.15 if sunset else 1.2
    fc.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:duration=first,apad,atrim=0:{end},afade=t=out:st={end-end_fade}:d={end_fade}[out]")
    raw=AUDIO/'mix-raw.wav'
    run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',';'.join(fc),'-map','[out]','-ar','48000','-ac','2',str(raw)])
    result=run(['ffmpeg','-nostats','-i',str(raw),'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    loudness=float(result.rsplit('I:',1)[1].split('LUFS')[0])
    if not math.isfinite(loudness):raise ValueError('Mix is silent')
    run(['ffmpeg','-v','error','-y','-i',str(raw),'-af',f'volume={-15-loudness:.3f}dB,aresample=192000,alimiter=limit=0.75:attack=2:release=60:level=disabled:latency=1,aresample=48000','-ar','48000',str(AUDIO/'mix.wav')])
    print('mix.wav',round(end,3),'seconds; static gain then limiter. Measure final LUFS/peak and listen.')
if __name__=='__main__':main()
