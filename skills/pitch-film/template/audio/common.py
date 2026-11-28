"""Shared paths/time model. Imported explicitly so `python -I path/to/script.py` works."""
import json
import re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
VIDEO = ROOT / 'video'
AUDIO = ROOT / 'audio'
def load(path): return json.loads(Path(path).read_text())
def norm(text): return re.sub(r'[^a-z0-9]', '', text.lower())
def timing():
    tl = load(VIDEO / 'timeline.json')
    config = load(VIDEO / 'film.json')
    return tl, config, tl['duration'] + config['tail']
def at(spec, tl, end):
    """A number, 'END', 'line:id', or 'word:id:token[:zero-based occurrence]'."""
    if isinstance(spec, (int,float)): return float(spec)
    if spec == 'END': return end
    bits = spec.split(':')
    if bits[0] == 'line': return next(l['start'] for l in tl['lines'] if l['id'] == bits[1])
    if bits[0] == 'word':
        hits = [w['start'] for w in tl['words'] if w['line'] == bits[1] and norm(w['w']) == norm(bits[2])]
        return hits[int(bits[3]) if len(bits)>3 else 0]
    raise ValueError(f'Invalid time anchor: {spec}')
