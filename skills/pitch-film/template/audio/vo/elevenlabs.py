"""Portable subset of sifars-insta/tools/elevenlabs.py. No embedded credential or default Henry voice."""
import json
import os
import urllib.error
import urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
API = 'https://api.elevenlabs.io'
def key():
    found = os.environ.get('ELEVEN_LABS_API_KEY')
    env = ROOT / '.env'
    if not found and env.exists():
        for line in env.read_text().splitlines():
            if line.strip().startswith('ELEVEN_LABS_API_KEY='):
                found = line.split('=',1)[1].strip().strip('"').strip("'")
    if not found: raise SystemExit('ELEVEN_LABS_API_KEY is missing; configure it privately in this project.')
    return found
def request(path, body=None, data=None, content_type=None, raw=False):
    # A failed paid POST may have succeeded upstream. Do not automatically retry and double-charge.
    headers = {'xi-api-key':key()}
    if body is not None:
        data = json.dumps(body).encode(); content_type = 'application/json'
    if content_type: headers['Content-Type'] = content_type
    req = urllib.request.Request(API+path, data=data, headers=headers, method='POST' if data is not None else 'GET')
    try:
        with urllib.request.urlopen(req, timeout=300) as res: payload=res.read()
    except urllib.error.HTTPError as e:
        raise SystemExit(f'ElevenLabs HTTP {e.code}; check account/credit privately before retrying.') from None
    except (urllib.error.URLError, TimeoutError):
        raise SystemExit('ElevenLabs connection failed; check whether the paid request completed before retrying.') from None
    return payload if raw else json.loads(payload)
def words_from(alignment):
    words=[]; cur=None
    for c,s,e in zip(alignment['characters'],alignment['character_start_times_seconds'],alignment['character_end_times_seconds']):
        if c.isspace():
            if cur: words.append(cur)
            cur=None; continue
        if cur is None: cur={'w':'','start':s,'end':e}
        cur['w']+=c;cur['end']=e
    if cur:words.append(cur)
    return words
