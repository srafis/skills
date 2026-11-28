"""Small Fish Audio client (Drama 3). Key from FISH_API_KEY in the project .env; never printed."""
import json, os, urllib.request, urllib.parse
from pathlib import Path
API = "https://api.fish.audio"
def key():
    k = os.environ.get("FISH_API_KEY")
    if k: return k
    env = Path(__file__).resolve().parents[2] / ".env"
    for line in env.read_text().splitlines() if env.exists() else []:
        if line.startswith("FISH_API_KEY="): return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("FISH_API_KEY missing")
def get(path, **q):
    req = urllib.request.Request(f"{API}{path}?{urllib.parse.urlencode(q, doseq=True)}", headers={"Authorization": f"Bearer {key()}"})
    return json.loads(urllib.request.urlopen(req, timeout=60).read())
def tts(text, voice, out, model="drama-3", approved=False, **kw):
    if not approved: raise ValueError("Explicit script approval is required before spending Fish API credit")
    body = {"text": text, "reference_id": voice, "format": "wav", "sample_rate": 44100, "latency": "normal", "normalize": True, "language": "en", **kw}
    req = urllib.request.Request(f"{API}/v1/tts", data=json.dumps(body).encode(), method="POST",
                                 headers={"Authorization": f"Bearer {key()}", "Content-Type": "application/json", "model": model})
    Path(out).write_bytes(urllib.request.urlopen(req, timeout=300).read())
    return out
