# Voice, assembly, music and mix

Read before any paid voice operation or audio change. Use the current approval state; explicit review/verification waivers apply to the checks here too. Never copy or print a credential.

## Inputs and commands

All bundled scripts resolve paths from their own file locations, not from dot-close or the shell's working directory. `python -I` works because each script explicitly adds its bundled module directory. `audio/common.py` defines project root, the shared end, normalisation and score time anchors. System dependency: ffmpeg/ffprobe; arrangement requires ffmpeg's `rubberband` filter. Composition requires numpy, tinysoundfont and an external GeneralUser GS soundfont.

`audio/vo/elevenlabs.py` is a portable subset of the supplied client. It reads `ELEVEN_LABS_API_KEY` from the environment or **this new project's** `.env` (last definition wins). It contains no key, no default Henry voice and no dependency on sifars-insta. Do not copy a source project's `.env`. `FISH_API_KEY` is separate. Do not transmit either to the render Mac; video rendering needs no secret.

The template's voice commands are free dry runs unless `--approved` is present. That flag records the operator's decision; it does not replace actual user approval. `--force` allows replacing an existing take only after an intentional regeneration decision. Paid POSTs have no automatic retries: a timeout may occur after the service spent credit. Check the existing result/account before retrying.

## The read

Established provider/voice: ElevenLabs `eleven_v4`, Hale `dXtC3XhB9GtPusIpNtQx`, unless the current project chooses another. Use natural, warm, clear conversation with lightly curious openings and a restrained smile where appropriate. **Exhausted, frustrated, tired, whisper-sad, sighing, aggressive, breathless, harsh and sales-presentation reads are strictly rejected.** The attempt to fix them by making the entire read robotic/flat was rejected too. Put the problem's negative emotion in the music and visuals — never in a weary narrator voice. A chuckle or proud ending is a specific take choice, never a blanket direction.

**Act 1 anti-exhaustion rule (critical — prevents repeated tired/sighing intros on `eleven_v4` Hale):**
- **Never pass `speed < 1.0`** (e.g. `0.92–0.94`) to `eleven_v4` — omit `speed` completely (`1.0` default). Slowing `speed` combined with non-zero `style` makes `eleven_v4` act out problem copy with heavy audible sighs and slumped phrasing.
- **Act 1 settings:** Use crisp, steady neutral settings (`"stability": 0.76–0.80, "similarity_boost": 0.82, "style": 0.0, "use_speaker_boost": true`, **no `speed`**, **no emotion/direction tags**). Reserve higher `style` / lower `stability` exclusively for the keynote pivot (`piv`) and warm close (`cl`).
- **Act 1 copy:** Write problem lines as crisp, active, matter-of-fact reporting — avoid sigh-baiting or melancholy phrasing (`"stares at a blank..."`, `"Still can't tell..."`, `"hoping..."`, `"feel forgotten"`) that cues `eleven_v4` to exhale heavily.
- **Mandatory DRY audition gate before mixing or rendering:** Always listen to every newly generated `a1.mp3` **dry (with zero music)** before assembling or mixing. Soft intro piano masks heavy exhales and weary downward drops. Reject and retake any `a1` take that contains an audible sigh, tired slump, or frustrated tone.

Watch out for ElevenLabs direction tags that induce a tired sigh or sad drop (e.g. `[calm, warm, unhurried]`, `[slower, thoughtful]`, `[conversational, warm, lightly curious]`, or `[warm, friendly, conversational]` on openings). Reuse already-approved takes on disk with EQ/music tweaks before spending new TTS credits. Start with clean/minimal direction, then audition warm vs neutral or expressive takes locally; blanket per-line `[brisk]`, `[crisp]` or `[building]` tags caused overacting. On key emotional turns, give the pivot sincere warmth and lift rather than a flat read; on dry/ironic punchlines, weave an amused **wry smile through the spoken words themselves** — never a detached `"heh"` laugh before or after the sentence. Keep an accepted take over any numerical default.

Copy the **approved spoken text** into `acts.json`. TTS spells Sifars as "Siffars"; the screen remains "Sifars". Keep an act continuous where it flows naturally, but allow separately auditioned phrase overrides. **Never re-voice untouched acts for a local or intro tweak:** voice only the changed 1–2 lines (~50–150 chars) and splice them in.

```json
{
  "voice_id":"dXtC3XhB9GtPusIpNtQx",
  "model":"eleven_v4",
  "settings":{"stability":0.55,"similarity_boost":0.8,"style":0.2,"use_speaker_boost":true},
  "acts":[{"id":"a1","text":"The approved script in short, breathable sentences."}]
}
```

```bash
python -I audio/vo/voice.py                       # list work; no request
python -I audio/vo/voice.py a1 a2 --approved       # paid TTS
python -I audio/vo/voice.py a1 a2 --stt --approved # paid Scribe
```

TTS writes `<act>.mp3` and `<act>.alignment.json`. Character alignment is diagnostic; **use Scribe word timings** for the final edit. Scribe writes `<act>.words.json` as `[{text,start,end},...]`. **Check every brand name and acronym in Scribe AND by ear** (`Sifars` → `Siffars`, `AI`, `Claude`, etc. — even `"AI"` and `"Claude"` have been mispronounced in takes). Cross-check by listening and, when available, local Parakeet via `~/code/sifars-insta/bin/hf transcribe --engine parakeet`; inspect that installed CLI's help for its file/output syntax instead of inventing flags. Parakeet is optional; the bundle does not require its installation to run.

Do not speed narration **or** pack 17–20 word run-on sentences to hit a target: a 1.1× rubberband stretch sounds rushed and grainy, eleven_v4's speed setting is unreliable, and dense run-ons make Hale sprint at 200+ WPM even at 1.0× speed. `assemble.py` now reports average spoken WPM and flags lines above 175 WPM — keep calm conversational pace (~130–160 WPM) with real 0.5–1.3s pauses between beats. Trim scenes/lines with user approval or accept a longer film. Pitch-preserving time-stretch below applies to **music only**.

### Fish Audio alternative

`audio/vo/fish.py` implements a small standard-library client. `tts(text,voice,out,model='drama-3',approved=True)` sends `model: drama-3` as an **HTTP header**, with voice/reference id in the body. Use an approved Fish voice, not Hale's ElevenLabs id. Account API credit is separate from an app subscription: the earlier attempt failed with $0 API credit. Do not silently switch services. For Fish WAV output, convert to the expected `<act>.mp3` only if needed by the bundled Scribe/assembly filenames, preserving speed, then measure it with Scribe. Reconfirm phrase mapping from actual speech.

## Contextual auditions and pacing

For subjective delivery edits, provide playable A/B/current clips **in chat**, including the neighbouring sentence and, for a music/SFX decision, the current mix. **When showing a re-voiced section over video, re-render that short segment synced to the new Scribe timings** (if sending an audio-only rough overlay on old video, say explicitly that visuals are not yet resynced so the viewer isn't jarred by out-of-sync captions/actions). Judge the splice in context, not only a naked word. Preserve selected original clauses when combining takes. If listening is unavailable, let the user choose; pitch range, duration and a clean transcript do not prove tone or smoothness.

Separate three controls: the spoken phrase's pace, the real silence between actions, and its emotional delivery. Increasing every gap does not fix a rushed word; re-voicing every word does not fix an overlong pause. For timing-only trials, reuse the same approved take and show a few gaps. The final Dot chores used .8s gaps after rejecting both faster and excessively spaced versions; that is an example, not a universal spacing rule. Let the visible action finish and hold the result before the next beat.

Keep sample ids mapped to exact paths and approved clauses in the existing project record. Do not infer a winner from flattest pitch, and do not treat a request to collect all changes as permission to generate immediately.

## Breath-safe phrase assembly

`audio/vo/plan.json` is ordered by acts and phrases:

```json
{
  "lead":0.4,
  "acts":[{"id":"a1","phrases":[
    {"id":"build","text":"We build agents like this,","pause":0},
    {"id":"sifars","text":"at Siffars.","display":"at Sifars.","pause":1.0}
  ]}]
}
```

The example shows the continuous-join rule. If using the bundled `sifarsOutro`, keep the whole sign-off in one line id instead; it expects `We … Sifars` within that line.

`text` matches what **Scribe actually heard** (including tokenisation), not what character alignment guessed. Compare after removing ALL punctuation with `[^a-z0-9]`, including both kinds of apostrophe. Plain `.strip('.,?')` is insufficient: it failed on contractions. Numbers, hyphenated names and "one o four" may be tokenised differently; inspect and explicitly reconcile. Never pad/truncate the word list to make it fit.

`display` can correct pronunciation spelling when the token count is unchanged. The assembler writes display tokens to `timeline.words[].w` and retains the actual token as `spoken`. If display and recogniser token counts differ, align the differing words explicitly rather than inventing per-word times. Line ids must be unique across acts.

For a positive pause, the assembler searches for a quiet 10ms region outside the voiced word, retains natural ~.15–.4s breath handles when available, fades outer edges over 20ms, and adds exactly the requested silence. There is no hidden pause scaling. Listen to every join in context, especially consonants, breaths and sign-off.

For `pause:0`, adjacent phrases are one PCM group. There is **no internal cut, no fade, no inserted silence**. This prevents a cut through "This" becoming "Th…is". If no safe gap exists for a requested positive pause, the assembler fails; inspect STT/phrase boundaries or keep the take continuous. Do not push the cut inside a word to make it pass.

```bash
python -I audio/vo/assemble.py
```

It writes `audio/vo.wav` and `video/timeline.json` with original-speed times offset to the assembled PCM. Keep the approved wording intact. Rebuild all word-anchored picture, music anchors, cues and mix after changing the take/phrase plan.

## Music choice and rights

The team's final pick was **"Enchanted" by Keys Of Moon**, arranged to the story. Credit it. The supplied memory called its license "likely CC BY 4.0"; that is **not a verified license**. Check the actual recording's author/download page and retain exact title, artist, source, license version and required attribution before release. Do not claim it is CC BY solely from memory. The bundle intentionally includes no large music recording.

Original recording and measured beat grid were under each source project's `audio/score/tracks/enchanted.mp3` and `enchanted.beats.json`; Film 2 also has `enchanted.film2.parts.json`. They are provenance, not a runtime dependency. Obtain a permitted recording or an authorised local copy. A different version/upload may have different beats. Original `arrange.py` docstrings still said "Bittersweet" by PunchDeck despite the final Enchanted workflow; trust the actual selected recording and credit.

### Arrange a real recording

Measure beat times for the exact source into `beats.json` (seconds as an array). Select sections by narrative: tension/problem, turn, build/proof, payoff, sign-off. Bind film boundaries to the actual timeline. `parts.json` is an array of objects:

```json
[
  {"film_from":0,"film_to":"line:decide","source_from":10.0,"source_to":12.15},
  {"film_from":"line:decide","film_to":"END","source_from":20.0,"source_to":28.75}
]
```

Those source seconds are **schema examples**, not usable selections for Enchanted. Choose musical phrases whose lengths suit your film. Accepted anchors: seconds, `END`, `line:<id>`, `word:<id>:<token>[:occurrence]`. Parts must cover the entire film contiguously from 0 to END.

```bash
python -I audio/score/arrange.py tracks/track.mp3 tracks/beats.json parts.json arranged.wav
```

Arguments resolve relative to `audio/score/`. Boundaries snap to measured source beats except the **last source end**; the song's final resonance can extend beyond its last beat and must remain whole. Rubberband preserves musical pitch. Tempo factor is source seconds / film seconds; the script rejects outside .85–1.15, **but keep intro music tempo close to `1.00×` (`~0.98–1.04×`)** — stretching the opening bar to `1.07×` made the entire opening feel unnaturally sped up even when the voice was at original speed. Non-final parts extend .8s for crossfades; ensure enough source material after each selected end. Use .8s crossfades, then listen for downbeat/harmony discontinuities. Do not snap the last end merely to make the beat grid tidy.

### Compose the alternative score

The user also loved the code-composed cinematic orchestral score. It uses GeneralUser GS through tinysoundfont: piano, strings, cello/bass, choir, horns, violins, glock and timpani. Reference mood: Scott Buckley "Resolutions" / "Bring Me the Sky", Miguel Johnson "A Better Future"; borrow the dramatic shape, not a melody.

`story-score.json` defines sections `{name,from,to,chords,bars_per_chord}`, intensity `[[anchor,0..1],...]`, and optional hits `[[anchor,velocity],...]`. Use names `problem`, `loop`, `question`, `turn`, `proof`, `payoff`, `logo` to select the composer's orchestration patterns. A minor under the problem, C major at the turn, a dip at the catch, a climax on ready, then a resolving logo chord were the source recipe. The intensity curve shapes an 18dB dynamic range as well as note velocities.

Get GeneralUser GS from [S. Christian Collins](https://schristiancollins.com/generaluser.php), or use a permitted existing copy. Original: `dot-accounting/audio/score/GeneralUser-GS.sf2`. Do not bundle that 32MB soundfont or fabricate its license. Pass its path explicitly when outside the project.

```bash
uv run --with tinysoundfont --with numpy python -I audio/score/compose.py --soundfont audio/score/GeneralUser-GS.sf2
```

This writes dry `score.wav` plus stems. Listen before adding reverb. The original memory described a hall-reverb ffmpeg `afir` finishing pass; it is not implemented in the supplied composer. If using an impulse response, obtain a licensed IR, keep the dry voice clear, pad/trim the wet score to END, and do not claim that the dry render includes it.

## SFX timing and auditions

Every sound needs a visible narrative cause and a meaningful endpoint, not merely a matching timestamp. A clock bed needs a clear clock/time-passing visual and should stop before the next discovery line. Derive its duration from the stop word/line; trim and fade the sample itself so its tail cannot cross that boundary.

A reveal may justify a restrained swell/hit; a whoosh needs matching travel; decorative logo highlights do not justify pings. Inspect the sample's actual attacks as well as the cue count: one on-screen click must not play a two-hit click sample. A deliberately selected double-tap error cue is a separate choice, not a broken click.

When an error cue is masked by speech, audition placing it just after the phrase and adjusting gain modestly, then compare a short clip. Use the measured end/word anchor plus an explicit offset; do not hardcode the film's minute mark. The final Dot error cue was a hollow double tap at `LE('page') - .12`, with gain .605; +10% and a subsequent 200ms advance were accepted **for that mix only**.

Trace unexplained sounds by isolating VO, music and SFX around the exact time. A bell in the song can sound like a notification even when the cue list is empty. Offer the isolated segment instead of deleting nearby sounds speculatively. Choose another musical ending if its chime breaks the outro.

## SFX and mixing

Bundled small SFX include authentic Slack/Outlook notifications plus MKBHD-inspired studio SFX. **Quality bar (MKBHD minimalist tech film):** transitions and UI foley must sound warm, velvet and low-passed (`<500 Hz` sub-air whooshes, muted Apple-trackpad/felt clicks, clean sub-bass drops, pure warm Rhodes/sine risers — zero harsh 2–8 kHz white-noise static, sawtooth buzz or cheap generic ticks). The template bundles `audio/sfx/synth_studio.py` (`uv run --with numpy --with scipy python -I audio/sfx/synth_studio.py --list`) to synthesize warm 48 kHz studio SFX locally for free while backing up originals to `orig/`.

Use `cue()` only for visible causes: **never emit a click without a visible cursor arriving at and clicking that control**, and never add `clock.mp3` unless a real ticking/deadline visual justifies it. Trim typing at the last keystroke. Avoid repeated pings merely because narration lists apps. **No sounds during payoff/outro**, including logo chimes/stings on "Sifars", ticks, whooshes, or tails from earlier cues (6 bespoke "Sifars" SFX options were explicitly tested and rejected in favour of a musical fade). `logo.mp3` is preserved as a source asset, not a recommendation to use it.

`audio/sfx/gen.py click --approved --force` is a paid, intentional regeneration, using the bundled ElevenLabs client. Default without `--approved` is dry. Slack and Outlook are not generation choices: retain the authentic files.

Run from the project root:

```bash
python -I audio/mix.py --music score/arranged.wav --music-gain 0.234
```

The mixer builds the visual module and runs `render.mjs meta` **on every invocation**, then reads current cues. This prevents a Slack sound at yesterday's cue time. `sfx_stop_line` and offset determine the first payoff; the mixer filters later cues and trims earlier tails at that boundary.

The mixer normalizes each trimmed SFX to a comparable source loudness before artistic gain, with a peak cap; equal numeric gains on raw files are not equal perceived loudness. Keep the actual source duration in the fade calculation so short cues cannot bypass their fade.

Use `film.json`'s `music_story` list of `[anchor, dB]` points to choreograph narrative energy — never leave a major Act 1 → Act 2 reveal flat! Dip the music into the end of the problem (e.g. `-8` to `-10.5 dB`), bridge with a warm swell/riser and visual pulse, then lift into Act 2 on the track's energy drop/drums. Keep **one continuous resolving musical phrase** through the close and outro — never splice an unrelated musical section right before the outro.

For the preferred **Warm Sunset Low-Pass outro** (no outro SFX), set `outro_sunset` in `film.json`:

```json
"outro_sunset": { "from": "word:build:Sifars", "lp_start": 14000, "lp_end": 600, "exp": 1.7 }
```

Starting on `"Sifars"`, `mix.py` lets the ongoing piano/pad continue while gliding volume down (`exp 1.7`) and softly rolling off high frequencies (`14 kHz → 600 Hz`) over 3.5–5.5s in lockstep with `04-outro.js`'s screen dim.

Target music ~13 LU under the **processed** voice. The source Enchanted gain .234 and composed gain ~.5 are starting points for those recordings, not universal calibration. Measure voice/music loudness, adjust a static gain, then listen at normal and quiet playback volume. Voice clarity wins; music should keep its story dynamics.

Only 2dB duck over speech, .4s ramps. Merge speech gaps under .9s so short breaths do not cause pumping. Voice uses warm broadcast processing: 70Hz highpass, gentle compression (2.3:1, 10ms attack, 140ms release), low-mid warmth at 180Hz (+1.8dB), a gentle cut at 3.2kHz (-1.0dB, removing upper-mid harshness instead of boosting +2.5dB), and soft de-essing at 6.5kHz (-1.2dB). Both sources are padded to END before amix; otherwise a short voice once killed the last music chord in dead air three seconds early.

Mix at 48kHz stereo, apply one static gain to -15 LUFS, then an oversampled true-peak limiter, targeting encoded peaks at or below -2 dBTP. This preserves quiet acts; do not flatten the whole score with dynamic loudness normalisation. The limiter may lower final integrated loudness slightly; measure the encoded result and listen. Check for clipping, clicks, chopped consonants, awkward breaths, phase/doubling, music pumping, misplaced notifications and the full tail. Do not claim a listening pass when only ffmpeg succeeded.

## Bad vs. Good examples

- **Natural pace vs. hidden rushing**
  - **Bad:** Packing 17–20 word run-on sentences with tiny gaps to squeeze under 1:30 (Hale sprints at 200+ WPM and sounds sped up even at 1.0×).
  - **Good:** Short, breathable sentences at ~130–160 WPM with real 0.5–1.3s pauses between beats; cut scenes to shorten runtime, never pace.
- **Warm neutral opening vs. sighing or harsh reads**
  - **Bad:** Adding `[calm, warm, unhurried]`, `[slower, thoughtful]`, or `[warm, friendly, conversational]` tags (triggered tired/exhausted drops), stretching intro music to `1.07×`, or boosting `+2.5 dB @ 3 kHz`.
  - **Good:** Clean conversational take (reusing approved takes on disk before spending credits), intro music near `1.00×`, warm broadcast EQ (`+1.8 dB @ 180 Hz`, `-1.0 dB @ 3.2 kHz`, `-1.2 dB @ 6.5 kHz`), and verified pronunciations for brand names and acronyms (`Siffars`, `AI`, product names).
- **Expressive pivots & wry delivery (never detached laughs)**
  - **Bad:** Flat delivery on the main keynote pivot, OR a chuckle *before* a wry line starts, OR a separate `"heh"` *after* the sentence ends (sounds like someone laughing at the viewer).
  - **Good:** Sincere lifted warmth on the keynote pivot with a soft landing on the final word, and an amused **wry smile woven through the spoken words** on dry punchlines with zero separate `"heh"`.
- **Targeted re-voicing & synced previews**
  - **Bad:** Regenerating all acts on ElevenLabs to test an intro or single-line tweak, or overlaying a new intro VO onto old out-of-sync video without saying so.
  - **Good:** Voicing only the changed 1–2 lines (~80–150 chars), splicing them into the existing mix for context, and rendering a short clip resynced to the new Scribe word timings (or explicitly flagging an audio-only audition overlay).
- **MKBHD-style SFX & reveal energy**
  - **Bad:** Harsh 2–8 kHz hissy whooshes, cheap metallic ticks, cheesy bell chimes (`find.mp3`) on serious proof moments, click sounds with no visible cursor, unmotivated `clock.mp3`, and a flat `music_story` across the Act 1 → Act 2 reveal.
  - **Good:** Warm low-passed (`<500 Hz`) velvet whooshes and felt clicks from `synth_studio.py`, every click paired with a visible cursor, letting the music carry serious proof beats without bell chimes, and a choreographed reveal (`-10.5 dB` dip → warm riser + visual burst → Act 2 music lift).
- **Outro continuity & fade**
  - **Bad:** Splicing an unrelated music clip right before the outro, or placing a chime/sting SFX on the word `"Sifars."`
  - **Good:** One unbroken resolving musical phrase through the close, zero outro SFX, and `outro_sunset` gliding ongoing piano volume + low-pass (`14 kHz → 600 Hz`) down over 3.5–5.5s in lockstep with the screen dim.
