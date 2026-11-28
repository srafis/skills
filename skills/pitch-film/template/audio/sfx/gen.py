"""Sound effects for the film from ElevenLabs. Usage: python -I audio/sfx/gen.py click --approved"""
import argparse, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vo"))
import elevenlabs as e

here = Path(__file__).parent
SFX = {
 "notify":  ("soft modern desktop notification chime, two gentle glassy notes, clean, short", 1.0),
 "window":  ("subtle soft UI whoosh of a window opening on a computer, airy, very short, clean", 0.6),
 "scroll":  ("quiet trackpad scroll through a long email list, soft ticking, close mic", 1.4),
 "click":   ("single soft mouse click, clean, close, quiet", 0.5),
 "typing":  ("quiet laptop keyboard typing, steady medium pace, soft keys, close mic", 2.5),
 "sent":    ("soft email sent swoosh, short, gentle", 0.7),
 "clock":   ("clock ticking fast like time passing in a time-lapse, soft wall clock, slightly muffled, building", 1.6),
 "swell":   ("warm cinematic reverse swell rising into a soft shimmer, hopeful, smooth, no impact", 2.0),
 "pop":     ("soft playful bubbly pop with a tiny sparkle, cute, clean UI sound", 0.6),
 "tick":    ("tiny crisp UI tick, soft click of a highlight appearing, very short", 0.5),
 "whoosh":  ("smooth soft cinematic air whoosh pass by, short, clean, not aggressive", 0.8),
 "send":    ("satisfying soft message send sound, a light swoop with a tiny click, modern chat app", 0.6),
 "scan":    ("fast soft digital data scanning shimmer, light rapid ticks, subtle, futuristic but gentle", 1.6),
 "count":   ("quick rising digital counter ticks speeding up then a soft settle, subtle", 1.3),
 "find":    ("soft bright discovery chime, single sparkly ping, clean", 0.7),
 "drop":    ("soft satisfying file drop into folder, gentle low thump with a tiny click", 0.5),
 "thud":    ("deep soft cinematic low hit with a short muffled tail, a moment of realization, not aggressive", 1.4),
 "chime":   ("warm satisfying success chime, three ascending soft bell notes, positive, clean", 1.6),
 "logo":    ("elegant soft brand logo sting, warm shimmering pad with a gentle sparkle, short", 2.4),
}
parser = argparse.ArgumentParser(description='Generate specific SFX after approval; Slack/Outlook stay real.')
parser.add_argument('ids', nargs='+', choices=sorted(SFX))
parser.add_argument('--approved', action='store_true')
parser.add_argument('--force', action='store_true')
args = parser.parse_args()
want = args.ids
for k in want:
    if not args.approved:
        print('DRY RUN:', k, '(no credit spent)'); continue
    if (here / f'{k}.mp3').exists() and not args.force:
        parser.error(f'{k}.mp3 already exists; use --force only for an approved regeneration')
    text, dur = SFX[k]
    body = {"text": text, "duration_seconds": dur, "prompt_influence": 0.5}
    (here / f"{k}.mp3").write_bytes(e.request("/v1/sound-generation?output_format=mp3_44100_128", body, raw=True))
    print("sfx", k)
