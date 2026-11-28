"""Story-shaped orchestral score, extracted from the quality-bar film.
uv run --with tinysoundfont --with numpy python -I audio/score/compose.py --soundfont audio/score/GeneralUser-GS.sf2
The soundfont is intentionally not bundled. Obtain GeneralUser GS from its author; retain its license.
Sections, intensity and hit anchors live in story-score.json. No voice stretching.
"""
import argparse, json, wave, sys
from pathlib import Path
import numpy as np
import tinysoundfont

HERE = Path(__file__).parent
SR = 44100
sys.path.insert(0,str(HERE.parent))
from common import timing, at
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--soundfont', type=Path, default=HERE/'GeneralUser-GS.sf2')
args=parser.parse_args()
if not args.soundfont.is_file(): parser.error('GeneralUser GS soundfont is missing; see references/audio.md')
tl, _, END = timing()
config=json.loads((HERE/'story-score.json').read_text())
def anchor(spec): return at(spec,tl,END)

# ---------- harmony ----------
PC = {"C": 0, "C#": 1, "D": 2, "Eb": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "Bb": 10, "B": 11}
CH = {  # chord -> (bass pc, chord pcs)
    "Am": ("A", "A C E"), "Am/G": ("G", "A C E"), "F": ("F", "F A C"), "Fmaj7": ("F", "F A C E"), "Dm": ("D", "D F A"), "Dm7": ("D", "D F A C"),
    "E": ("E", "E G# B"), "Esus4": ("E", "E A B"), "C": ("C", "C E G"), "G/B": ("B", "G B D"), "G": ("G", "G B D"), "Gsus4": ("G", "G C D"),
    "Fadd9": ("F", "F A C G"), "Em": ("E", "E G B"), "Csus2": ("C", "C D G"),
}
def pcs(ch): return [PC[n] for n in CH[ch][1].split()]
def voicing(ch, lo, hi): return [n for n in range(lo, hi + 1) if n % 12 in pcs(ch)]
def bass(ch, octave=36): return octave + PC[CH[ch][0]]

BPM = 108
BEAT = 60 / BPM
BAR = 4 * BEAT

# sections: (name, start, end, progression, bars per chord)
S = [(v['name'],anchor(v['from']),anchor(v['to']),v['chords'],v.get('bars_per_chord',1)) for v in config['sections']]
if not S or S[0][1]!=0 or abs(S[-1][2]-END)>.001: raise ValueError('Score sections must cover 0 to END')
for i,sec in enumerate(S):
    if sec[2]<=sec[1] or (i and abs(sec[1]-S[i-1][2])>.001):raise ValueError('Invalid score sections')
def chords(sec):
    name, t0, t1, prog, per = sec
    out, t, i = [], t0, 0
    while t < t1 - 0.05:
        d = min(BAR * per, t1 - t)
        out.append((t, d, prog[i % len(prog)])); t += BAR * per; i += 1
    return out

# ---------- intensity: one curve (0..1) drives every stem; keyframes on the story ----------
KEYS = sorted((anchor(x), float(y)) for x,y in config['intensity'])
def intensity(t):
    xs, ys = zip(*KEYS); return float(np.interp(t, xs, ys))

# ---------- stems: each a separate synth so the mix can shape them ----------
STEMS = {  # name: (preset, base gain)
    "piano": (0, 0.9), "strings": (49, 0.75), "cello": (42, 0.7), "bass": (43, 0.55), "choir": (52, 0.5),
    "horns": (60, 0.45), "violins": (48, 0.5), "glock": (9, 0.28), "timp": (47, 0.6),
}
ev = {k: [] for k in STEMS}   # (t_on, dur, key, vel)
def note(stem, t, d, key, vel): ev[stem].append((max(0,t), d, key, max(1, min(127, int(vel)))))

for sec in S:
    name, t0, t1, prog, per = sec
    for (t, d, ch) in chords(sec):
        k = intensity(t + 0.1)
        major = name in ("turn", "proof", "payoff", "logo")
        # piano: arpeggios (8ths when moving, quarters when sad/still)
        step = BEAT / 2 if name in ("problem", "turn", "proof", "payoff") else BEAT
        if name == "question": step = BEAT * 2
        arp = voicing(ch, 57, 81)
        arp = arp[:6] if len(arp) > 6 else arp
        pattern = arp + arp[-2:0:-1]
        n = int(d / step + 1e-6)
        for i in range(n):
            if name == "loop" and i % 4 == 3: continue          # the loop thins out
            note("piano", t + i * step, step * 1.6, pattern[i % len(pattern)], 34 + 52 * k + (8 if i % 4 == 0 else 0))
        note("piano", t, d, bass(ch, 48), 40 + 40 * k)
        # cello pedal / pulse, double bass under the build
        if name == "proof" or (name == "payoff" and k > .7):
            for i in range(int(d / (BEAT / 2) + 1e-6)): note("cello", t + i * BEAT / 2, BEAT / 2 * .9, bass(ch, 36), 46 + 50 * k)
            note("bass", t, d, bass(ch, 28), 60 + 40 * k)
        elif name != "question":
            note("cello", t, d, bass(ch, 36), 40 + 45 * k)
        # sustained strings (from the end of the problem on)
        if k > .22 or name == "question":
            for p in voicing(ch, 52, 72): note("strings", t, d * 1.02, p, 30 + 70 * k)
        # choir pad when the light is back
        if major and k > .4:
            for p in voicing(ch, 60, 76)[:4]: note("choir", t, d * 1.02, p, 25 + 70 * (k - .3))
        # horns at the top
        if major and k > .7:
            for p in voicing(ch, 53, 65)[:3]: note("horns", t, d, p, 40 + 70 * (k - .6))
        # sparkle: glockenspiel on chord tones, every half bar, in the major sections
        if major and .4 < k:
            tones = voicing(ch, 84, 96)
            for i in range(int(d / (BEAT * 2) + 1e-6)): note("glock", t + i * BEAT * 2 + BEAT * (0.5 if i % 2 else 0), BEAT, tones[(i * 2) % len(tones)], 40 + 40 * k)

# a violin melody over the proof's last bars and the payoff (scale degrees of C major, quarter-note grid)
MOTIF = [(76, 2), (74, 1), (72, 1), (74, 3), (71, 1), (72, 1), (76, 1), (81, 1), (79, 1), (77, 4)]
for sec in S:
    if sec[0] not in ("payoff",): continue
    t = sec[1]
    while t < sec[2] - 1:
        for key, beats in MOTIF:
            if t >= sec[2] - .3: break
            note("violins", t, beats * BEAT * .98, key, 50 + 50 * intensity(t)); t += beats * BEAT
# the turn and "ready" get a timpani swell into a soft hit; the logo gets a low C
for spec, v in config.get("hits", []):
    hit = anchor(spec)
    for i in range(10): note("timp", hit - 1.0 + i * 0.1, 0.1, 43, 20 + i * 7 * v / 100)
    note("timp", hit, 2.0, 36, v)

# ---------- render ----------
def render(stem):
    preset, gain = STEMS[stem]
    s = tinysoundfont.Synth(samplerate=SR, gain=-6)
    sf = s.sfload(str(args.soundfont.resolve()))
    s.program_select(0, sf, 0, preset)
    msgs = []
    for (t, d, key, vel) in ev[stem]:
        msgs.append((int(t * SR), 1, key, vel)); msgs.append((int((t + d) * SR), 0, key, 0))
    msgs.sort(key=lambda m: (m[0], m[1]))
    total = int(END * SR) + SR * 4
    out = np.zeros((total, 2), dtype=np.float32); pos = 0
    for (at, on, key, vel) in msgs + [(total, 0, 0, 0)]:
        at = min(at, total)
        if at > pos:
            buf = np.frombuffer(s.generate(at - pos), dtype=np.float32).reshape(-1, 2); out[pos:at] = buf; pos = at
        if key: (s.noteon(0, key, vel) if on else s.noteoff(0, key))
    return out[: int(END * SR)] * gain

mix = None
(HERE / "stems").mkdir(exist_ok=True)
for stem in STEMS:
    a = render(stem)
    np.save(HERE / "stems" / f"{stem}.npy", a)
    mix = a if mix is None else mix + a
    print(stem, len(ev[stem]), "notes")
# the story's dynamics: an 18 dB range from the quiet "better way?" to the "ready" climax, on top of the velocities
tt = np.arange(len(mix)) / SR
kk = np.interp(tt, *zip(*KEYS))
mix *= (10 ** ((kk - 1) * 18 / 20))[:, None].astype(np.float32)
peak = float(np.abs(mix).max()); mix = mix / max(peak,1e-9) * 0.89
with wave.open(str(HERE / "score.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("score.wav", round(END, 2), "s; peak scale", round(peak, 3))
