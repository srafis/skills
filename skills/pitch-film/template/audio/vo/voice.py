"""One natural take per act; audition targeted retakes when needed. No API call without --approved. Default is a free dry run.
python -I audio/vo/voice.py [act-id...] --approved
python -I audio/vo/voice.py [act-id...] --stt --approved  # Scribe timings, separate paid request
"""
import argparse
import base64
import json
import re
import sys
import uuid
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
import elevenlabs as e

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('acts',nargs='*');p.add_argument('--approved',action='store_true')
    p.add_argument('--stt',action='store_true');p.add_argument('--force',action='store_true')
    args=p.parse_args();spec=json.loads((HERE/'acts.json').read_text())
    wanted=set(args.acts or [a['id'] for a in spec['acts']])
    if wanted-{a['id'] for a in spec['acts']}:p.error('Unknown act id')
    for a in spec['acts']:
        if a['id'] not in wanted:continue
        if not re.fullmatch(r'[A-Za-z0-9_-]+',a['id']):p.error('Use a simple act id')
        out=HERE/f"{a['id']}.{'words.json' if args.stt else 'mp3'}"
        if not args.approved:
            print(f"DRY RUN: {a['id']}: {'Scribe transcription' if args.stt else str(len(a['text']))+' TTS characters'}; no credit spent")
            continue
        if out.exists() and not args.force:p.error(f'{out.name} exists; choose ids carefully or use --force after approval')
        if args.stt:
            boundary=uuid.uuid4().hex
            def part(n,v):return f'--{boundary}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode()
            data=part('model_id','scribe_v2')+part('timestamps_granularity','word')+part('tag_audio_events','false')
            data+=f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="take.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode()
            data+=(HERE/f"{a['id']}.mp3").read_bytes()+f'\r\n--{boundary}--\r\n'.encode()
            res=e.request('/v1/speech-to-text',data=data,content_type=f'multipart/form-data; boundary={boundary}')
            ws=[{k:w[k] for k in ['text','start','end']} for w in res['words'] if w.get('type')=='word']
            out.write_text(json.dumps(ws,indent=2)+'\n');print('Transcribed',a['id'],len(ws),'words')
        else:
            text=a['text']
            # The pronunciation belongs in TTS only; the captions always say Sifars.
            text=re.sub(r'\bSifars\b','Siffars',text,flags=re.I)
            # Sparse direction is a creative choice; accepted contextual samples decide tone.
            body={'text':text,'model_id':spec['model'],'voice_settings':spec['settings']}
            res=e.request(f"/v1/text-to-speech/{spec['voice_id']}/with-timestamps?output_format=mp3_44100_128",body)
            out.write_bytes(base64.b64decode(res['audio_base64']))
            (HERE/f"{a['id']}.alignment.json").write_text(json.dumps(e.words_from(res['alignment']),indent=2)+'\n')
            print('Voiced',a['id'],len(text),'characters')
if __name__=='__main__':main()
