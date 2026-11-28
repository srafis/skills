---
name: pitch-film
description: Create and revise cinematic 16:9 Sifars product pitch, demo, launch, and explainer films, including narration, faithful app interactions, music, sound, previews, and final exports. Use for follow-up edits to these films too.
---

# Sifars pitch films

Make the buyer understand a real problem, follow the work, and see it resolved. Use the self-contained `template/` as a starting engine, not as a fixed script. The user's latest choices override defaults. Keep film-specific selections in the project; [decisions.md](references/decisions.md) records the final Dot choices and reference links.

## Work from the current agreement

- Read the brief and existing approvals. Track outstanding notes and accepted takes in the project's existing record. Batch feedback before generating when the user asks to collect changes. Stop generation/rendering when asked; do not leave superseded jobs consuming resources.
- Keep replies brief and deliver playable audio/video in chat. A sound suggestion needs audible samples when requested. A file that only you inspected has not been shown to the user.
- Use existing capability evidence. Separate working, planned and illustrative behavior; no unmeasured speed/savings claims. Use fictional client data and `.example` addresses, and mark documents as demonstration data.
- For a new story, propose a few short directions, then obtain approval of exact VO/claims before paid TTS. An approved script needs no repeat gate. Explicit waivers and current instructions control review scope; do not disguise a waived check under another name.
- Preserve approved versions before changing them. Edit only the requested voice, picture or sound. When an example exposes a recurring defect, check the other uses of that component too; do not wait for the user to list them all.
- Push back honestly with a brief creative opinion when a suggestion weakens buyer clarity or pacing; do not blindly echo edits that hurt the film.
- For subjective motion, visual metaphors or outro treatments that are hard to specify in words, offer 4–6 genuinely distinct short 480p concepts (not minor parameter tweaks) so the user can pick a direction before a full render.

## Build and iterate

1. **Story:** read [script.md](references/script.md). Connect problem → consequence → turn → proof → payoff. Sell *what* you solve in plain buyer language, never *how* or implementation jargon ("frontier model", "train models", "reversible tokens"). Check physical causality and match spoken list order to UI choreography so nothing backtracks awkwardly. Every screen must be voiced or hold an explicit payoff — zero unvoiced filler screens or out-of-context headings. Mark Act 2 with a clear verbal + musical contrast ("Instead, ..."), keep pivot sentences continuous, and cover the full VO meaning with readable captions/type for muted viewing.
2. **Project:** copy `template/` into a separate product folder. Never make a film inside the installed skill. Keep credentials in that project's configuration and out of the bundle or render transfers.

   ```bash
   cp -R /path/to/pitch-film/template /path/to/new-product
   cd /path/to/new-product/video
   npm install
   node build.mjs
   DSF=1 node render.mjs stills 1 3
   ```

   Node 20+, Python 3, ffmpeg/ffprobe and pinned GSAP/Playwright are required. Browser libraries may need `npx playwright install-deps chromium` on Linux. No paid service is needed for the starter.
3. **Narration:** read [audio.md](references/audio.md). Hale/ElevenLabs is the established default; keep the current approved provider/voice. Aim for natural conversational warmth, a lightly curious opening and sincere expressiveness on keynote pivots. Avoid exhausted/sighing tags (`[calm, warm, unhurried]`, `[slower, thoughtful]`, `[warm, friendly, conversational]` all triggered tired drops) and avoid flat reads on emotional turns. For dry/wry lines (e.g. a subtle chuckle), weave the wry smile **through the words themselves** — never a detached `"heh"` before or after the sentence. Negative emotion belongs mainly in the music. Never speed up narration, pack 17–20 word run-on sentences (`assemble.py` warns above 175 WPM), or let `arrange.py` stretch intro music past ~1.04× (1.07× felt sped up) — keep real 0.5–1.3s pauses and cut scenes to shorten runtime.
4. **Choose takes by ear:** offer short A/B/current samples with the preceding/following line, synced to the new word timings when shown over video (or label rough sync explicitly). Reuse already-approved takes on disk with EQ/music fixes before spending new TTS credits. Pitch statistics and transcripts cannot establish whether a performance sounds right. Separate spoken speed, pause length and emotion; vary one at a time. For local/intro tweaks, voice **only** the changed 1–2 lines (~50–150 chars) and splice them in — never regenerate untouched acts. Verify every brand/acronym pronunciation in Scribe and audio ("Siffars" for TTS, "Sifars" on screen; check "AI", "Claude", etc.). No automatic paid retries or silent provider switches.

   ```bash
   python -I audio/vo/voice.py                       # free dry run
   python -I audio/vo/voice.py a1 --approved         # authorized paid TTS
   python -I audio/vo/voice.py a1 --stt --approved   # separate paid transcription
   python -I audio/vo/assemble.py
   ```

   Use original-speed measured word times. Keep natural breaths; a zero-pause boundary stays continuous.
5. **Picture:** read [engine.md](references/engine.md), [motion.md](references/motion.md) and [ui-parity.md](references/ui-parity.md). Replace example data/timing. Anchor actions to words with `W()` and line framing with `LS/LE`. Use the supplied seekable `pcur()`, `springCD()` and `morph()` helpers. Human and agent actions must have clearly identified actors and visible causes.
6. **Sound:** read [audio.md](references/audio.md). Arrange the music's tension/release to the story (`music_story` dip → swell/riser → Act 2 lift) while keeping speech ducking gentle and intro stretch near `1.00×`. Use warm, low-passed MKBHD-style velvet SFX (`<500 Hz` whooshes, muted tactile clicks, clean sub-drops — `audio/sfx/synth_studio.py` generates these locally for free; never harsh hiss, cheap template buzz, or cheesy bell chimes like `find.mp3` on serious proof beats). Give each SFX a visible cause (no click without a cursor, no unmotivated clock ticking), a deliberate start and a deliberate end. Use authentic app notifications. Keep payoff/sign-off on one continuous resolving musical phrase (never a jarring pre-outro splice) and voice+music alone — zero outro SFX; `outro_sunset` provides the preferred 3.5–5.5s gradual downhill piano + low-pass fade synced with the screen dim from "Sifars". Rebuild cue metadata before mixing.
7. **Review cheaply:** use [qa.md](references/qa.md) proportionately. For a new scene, inspect stills, short motion and consecutive-frame text stability (`scripts/check_stability.py`); for an audio tweak, review the changed sound in context. Still frames cannot verify motion, subpixel flicker, listening or causal ordering. A systemic visual defect warrants a wider sweep. Independent review is useful for substantial cuts when delegation is permitted/requested; it is not a new approval gate for every edit.
8. **Preview before expensive rendering:** show a low-cost preview and obtain approval before a new 4K picture render. Use 1080p for general visual review; 480p or only the changed scene is enough for vibe/motion/sound samples. Approval of an audio-only change permits a 4K remux using the approved picture; no frame rerender or extra confirmation is needed.
9. **Export:** read [render.md](references/render.md). Final: 3840×2160, 60fps, three blended subsamples, BT.709, H.264 and AAC, faststart. Reuse unchanged frames. Audio-only edits use `-c:v copy`. `render.mjs` uses contiguous worker chunks so adjacent frames never bounce between Chromium caches. Render only on machines the current request authorizes; "local only" or "don't use Mac" excludes the Mac. When both Mac and Linux are authorized, split in parallel (`scripts/split_render.py --split-sec <t>`) on a **clean dark scene-transition frame** and bundle every CSS font via `@font-face` so you get ~2× render speed with zero font seam. Benchmark before splitting a long render; do not assume a fixed speed advantage.
10. **Deliver:** check the actual changed encoded artifact to the extent tools allow, including duration/tail, held-text flicker and the seam when relevant. State precisely what was checked; do not claim listening or full playback from waveform/pitch/still checks. Embed the final file and keep the reply short. Preserve source and credits; refresh the shareable skill archive when this bundle is updated.

## Visual and interaction defaults

- Warm black, one orange `#ff5a1f`, restrained dithered light and cinematic depth. App brand and semantic status colours stay faithful. SF Pro for UI/captions, Lato for Slack; real logos from SVGL/Simple Icons and thin centered SVG chevrons (`THIN_CHEV`) / explicit SVG icons.
- Rebuild a current, recognizable app variant verified against real screenshots before coding. Labels on generic cards do not establish UI parity. Use evergreen selector/tier labels (e.g. `Auto`, `Pro`) unless a specific version is the point; never guess stale version names. Use `.mw.dark` for dark windows so rounded edges never show a white fringe.
- Ban HTML-ish clutter: no boxed uppercase badge pills, dashed wireframe dropzones or floating label tags. Replace explanatory chips with visual metaphors, native macOS surfaces, concentric radii and broad soft dimming (no compact dark blobs or coloured tile shadows).
- Begin meaningful action within ~0.5s. Reading holds can be still. Hold resting text at exact `scale: 1` and integer geometry with critically damped springs (`springCD()`) — zero slow zoom/drift creep (`1.0→1.05`) or underdamped ringing that makes glyphs vibrate. Resolve softness in fonts, rasterization, scale and assets before spending on more resolution.
- Use purposeful mild inOut camera moves and strong ease-out entrances; no bounce/elastic. No resting 3D text tilt or fast text travel that doubles under subframe blur. Check transition midpoints as well as endpoints.
- The cursor reaches the control before a click/change; do not sound a click without its cursor or duplicate a helper's click sound. Bring dragged files + cursor in from offscreen and drag cancelled files back offscreen; anchor dragged pills cleanly above-right of the cursor (drop tight cursor labels if needed) so nothing overlaps. Close whole multi-tab windows via the red window traffic light, not a single tab's `×`.
- Inspecting "inside" a dragged file should morph that exact dragged element into the native document viewer (Magic Move shared-element transition) and fold it back — not pop up an unrelated card.
- Model interactions as states: arrival → unread → opened; empty workspace → offscreen drag → native drag-over UI → dropped → sidebar/draft populates → Send → posted → approval available → approved. No pre-existing attachment, sidebar data, result or approval buttons before their cause.
- Keep completed work visible across day changes; append new steps in the same panel with meaningful queued/running/completed states. Keep status indicators anchored and mathematically centered on divider lines, and morph their text instead of teleporting it.
- Preserve discovery context: zoom/reframe the actual email/attachment, sweep a highlight left to right, and show the PDF scroll/footer proving a missing page. Do not cover the evidence with an explanatory overlay or replace an approved animation during unrelated fixes.
- Integration connectors meet tile edges and stay behind opaque tiles during scaling. Keep paired records on the same side. Compress/reframe decks before another window enters; dim stacked cards with brightness or fade their whole layer to avoid text bleeding through.
- Pure time only: backward/direct seeks must match. No CSS/WAAPI/wall-clock animation in film logic. The bundled morph recreates the desired text transition deterministically; avoid blanket claims that a library can never be adapted.

## Reference map

- [script.md](references/script.md): story, claims, exact VO and script approval.
- [audio.md](references/audio.md): tone, contextual samples, assembly, WPM checks, MKBHD SFX, music, outro sunset fade and mix.
- [motion.md](references/motion.md): pacing, anti-HTMLish craft, Magic Move, critically damped springs, sharpness, composition and ending.
- [ui-parity.md](references/ui-parity.md): builders, real-world app checks, dark chrome, cursor/drag physics, state ordering and app fidelity.
- [engine.md](references/engine.md): time model, helpers and deterministic seeks.
- [render.md](references/render.md): previews, contiguous worker chunks, local/split font parity, encoding and remux.
- [qa.md](references/qa.md): evidence appropriate to the change, flicker check and defect checklist.
- [learnings.md](references/learnings.md): consolidated reusable lessons and reasons.
- [decisions.md](references/decisions.md): film-specific accepted choices and supplied craft reference links; not defaults for every film.
- [provenance.md](references/provenance.md), [validation.md](references/validation.md): asset origins, external inputs and validation boundaries.
- `scripts/qa_times.py`, `contact_sheet.py`, `sample_frames.py`, `check_stability.py`: review sampling and consecutive-frame flicker checks; sheets require inspection.
- `scripts/encode.py`: full or half-open partial encode, explicit preview support.
- `scripts/split_render.py`: dry-run plan; `--run` uses the Mac only with current authorization.
