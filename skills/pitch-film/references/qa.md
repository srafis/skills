# Required review checklist

Apply after every change and before delivery. If the user explicitly says "skip review" or "don't verify", honour the scope of that instruction fully: skip the corresponding checks rather than renaming or delegating them. Mark what was not checked; never claim a waived review happened.

## Choose the review scope

For a new/substantially changed cut, run the full applicable checklist. For an isolated revision, inspect the changed beat and its entry/exit/context; reuse evidence for untouched material. An audio-only trim needs cue/tail/audio checks, not a full visual rerender. Broaden to other instances when the defect is shared. A 480p scene clip can prove timing but cannot establish final text sharpness.

## Picture/timing review

- [ ] Build `node video/build.mjs`. It checks a `.mjs` copy before writing main.js. No duplicate declarations, missing words/line ids, browser exceptions, HTTP errors or undecoded images/fonts.
- [ ] Regenerate metadata. Scenes all register ids and S/A/E boundaries; END equals voice duration plus the same configured tail in picture, music and mix.
- [ ] Render DSF=1 stills at every scene start/anchor/middle/end and transition, including ±1/60s, ±.1s, entrance settle and exit finish. Include first 0/.1/.3/.5s, each line, and a2–3s sweep.
- [ ] Tile stills using `scripts/contact_sheet.py` and **LOOK at every sheet** with an image viewer. Open suspicious stills at full size. A tool exit code or a created sheet is not a visual review.
- [ ] Check overlaps, clipped headings, frame edges, descendants cut by overflow, annotations over text, off-frame words, accidental sidebars/slivers, cursor/control alignment, dark-window white fringes (`.mw.dark`), thin centered SVG chevrons, centered line-pills, offscreen drag entry/exit (with no cursor/label overlap), empty-before-drop app states, red-dot full-window closes, and empty desktop/dead frames.
- [ ] Run consecutive-frame stability checks on held text shots (`uv run --with numpy python /path/to/pitch-film/scripts/check_stability.py preview.mp4 --start <t> --dur 1.5`) — isolated stills miss 1px subpixel text flicker/boil.
- [ ] Check each line muted against the approved script: every VO line appears as kinetic type in full meaning, in readable order. Word-relevant actions land on `W()` times. Zero unvoiced/silent filler screens. A substitute slogan does not cover a whole unshown spoken sentence.
- [ ] Check buyer copy and craft: plain buyer language (no "frontier model", "train models", "reversible tokens"), no boxed uppercase HTML-ish badge pills or dashed wireframes, and current real-world app UIs with evergreen model labels.
- [ ] Reconcile names, dates, periods, amounts, currency, file sizes, page counts, state counts, recipients, addresses and activity-log events. No real client/user/workspace names; documents all say "Fictional demonstration data".
- [ ] Compare UI to its reference: Slack light theme/Lato/Message placeholder, Outlook suite/ribbon/rail, OneDrive breadcrumbs/columns, Excel Mac formula bar/grid, macOS menus/notification layout. Official logos, proper SVG icons, no platform-fallback glyphs.
- [ ] Inspect type/contrast at 1080p viewing scale. No resting 3D text tilt. No coloured tile halo, compact dark blob scrim, blurry held text, double-exposed text, distorted logos or excessive camera speed.
- [ ] Seek a late frame, then an earlier frame, then the same target from a fresh worker. They should match. Reset pre-start per-hook state; no stale typer text, one-way DOM changes, random values or overlapping camera ownership.
- [ ] After audio/timing/scene edits, run the mixer so it rebuilds `sfx.json` itself. Check the actual cue count and every visible cause. No SFX or tail into payoff/outro.

For an isolated change, cover affected scenes and neighbours; a whole-film sweep is useful after systemic changes, not mandatory for every cue trim. Resolve still-level defects before costly rendering. Show a low-cost preview before a new 4K picture render; honour a request for only the changed scene.

## Audio pass

- [ ] Listen to the whole narration at natural speed. The approved voice/provider, natural conversational warmth (no exhausted/sad intro sigh, no harsh 3kHz bite), verified pronunciation of every brand/acronym (`Sifars`, `AI`, `Claude`), and measured pace ~130–160 WPM (no >175 WPM run-on rushing; check `assemble.py` WPM warnings) with real 0.5–1.3s pauses. Do not infer tone from pitch statistics. When previewing re-voiced lines over video, sync the clip to the new word timings.
- [ ] Compare Scribe words with the approved wording; cross-check Parakeet if available. All punctuation/apostrophes normalise correctly. Every spoken word maps to the picture; no dropped or duplicated phrases.
- [ ] Listen to every phrase join. No "Th…is", chopped consonants, missing breath, click, double breath or unnatural silence. Zero pause means continuous original audio, no internal cut/fade. Around positive pauses, retain ~.15–.4s natural handles and 20ms edge fades.
- [ ] Music follows problem/turn/catch/proof/payoff (`music_story` dip → swell/riser → Act 2 lift) rather than staying flat. One continuous resolving phrase through the close/outro (no jarring cut right before the outro). No unapproved music source, unverified attribution or out-of-range stretch. Last musical end is not snapped away; `outro_sunset` glides volume and low-pass smoothly with the screen dim from "Sifars".
- [ ] Music approximately 13 LU below processed voice; gentle 2dB duck, .4s ramps, gaps<.9s merged. Listen for pumping and voice masking.
- [ ] Measure final integrated loudness/peak; target static −15 LUFS plus limiter, no clipping. The voice/music cover END, last chord survives the logo and picture/audio finish together.
- [ ] Authentic notification sound matches the app shown and arrives at the regenerated cue time. Every other SFX uses warm MKBHD-style low-passed sound design (no harsh noisy whooshes or cheap ticks) and has a visible cause (no click without a visible cursor, no unmotivated clock ticking). Payoff/outro are voice+music only — zero outro SFX.

## Independent full-film review

For substantial first cuts, use a separate reviewer when requested or permitted and useful. Routine reversible edits do not require a delegate; do not create an approval dependency when none was requested. A self-review cannot be reported as independent. A child agent should not start more agents unless its task permits it; return that review need to the coordinator if necessary.

Reviewer brief:

> Review the entire current Sifars product film against the approved script and this checklist. Read the claims evidence. Inspect the picture at normal speed and paused at scene/transition boundaries, listen to the full mix, and check muted comprehension. Report only concrete time-coded findings with severity and the observed symptom. Include privacy, misleading claims, data consistency, UI fidelity, caption coverage, legibility, dead frames, motion/blur, sound causes and the ending. State what you could not inspect. Do not modify source or spend credits.

Provide actual final source revision/timing, script, claims evidence, relevant full-size stills/contact sheets and current audio/movie. Do not give only your summary. Resolve findings, then recheck affected transitions and audio. If no independent reviewer is available, disclose the missing independent pass and provide a reviewable result; do not invent approval.

## Final encoded artifact

- [ ] 3840×2160 at 60fps; H.264/avc1,yuv420p,BT.709 tags; AAC~256k; faststart. No downscale. Stream duration and `ceil(END*60)` video frames agree with the schedule.
- [ ] Sample encoded frames every 2–3s (`scripts/sample_frames.py`), make sheets and look at them. Check fast transitions in playback too: stills cannot show all subframe-doubling problems.
- [ ] Full normal-speed playback with sound and a muted comprehension pass. Check opening<.5s, transitions, hero catch, payoff and sign-off.
- [ ] For split render: identical codec parameters, global3× sample indices, exact frame count, no missing/duplicate seam frame. Inspect seam neighbours and playback.
- [ ] No real-run receipt without actual matching evidence, no unmeasured saving claim, no hypothetical connector presented as implemented.
- [ ] Explicit cue start/end matches its visual cause; no clock/typing tail crosses a new narrative beat. Inspect the source sample for accidental double attacks and isolate VO/music/SFX when diagnosing a mystery sound.
- [ ] Cursor precedes each manual/agent change. Attachment/Send/posted-message/approval ordering is correct; completed work persists, queued state animates, and no overlapping translucent paper shows through.
- [ ] Status position is stable, breadcrumbs readable, markers sweep in reading direction, actual PDF evidence remains visible, and connector endpoints/layering hold during motion.
- [ ] Correct final deliverable link and exact music credit preserved. The delivered file is the checked version; if only audio changed, remux then check the new file's mix/tail.

## Common defects and direct fixes

- Black dip or colour flash on fade: maintain identical filter function list/order and neutral brightness 1; isolate flattening/compositing from 3D camera transforms.
- Soft held text even in 4K: remove resting rotationX/Y, then verify DSF2 **and**4K output dimensions.
- Mail-list text changes sharpness after a later→earlier seek: remove unnecessary permanent `will-change:transform` on resting text containers and check compositor raster scale. Compare decoded image pixels, not only DOM styles.
- Doubled moving text/cursor: reduce peak camera travel/speed, lengthen the move, use sine/power2 inOut, quantise type/caret to 60Hz.
- Header/card suddenly jumps depth: opacity/filter flattened a preserve-3D group; use a flat wrapper with matching perspective.
- Two filenames at touchdown: align chip/row text exactly, reveal row only under the covering chip, fade chip chrome.
- Wrong columns after hiding nav: update gridTemplateColumns with display:none.
- Original filename disappears too early: typer is empty before t0; explicitly write original text before the rename.
- Page blank after build: syntax-check concatenated module, look for duplicate const and missing W matches; source fragments are not separate modules.
- Early logo silence: pad both audio sources to END before mixing; do not let duration=first or a short sidechain cut the tail.
- Notification out of sync: rebuild main and regenerate render meta immediately before mixing; do not reuse old sfx.json.
- Truncated phrase: restore continuous zero-pause audio, verify STT boundaries, use quiet points outside words and 20ms fades only at real cuts.
- Resting text vibrates/flickers (~1–2px adjacent-frame jump): ensure `render.mjs` assigns contiguous worker chunks (never interleaved `f += workers`), lock resting text shells to exact `scale: 1` and integer geometry, replace underdamped springs with `springCD()`, remove slow `1.0→1.05` zoom/drift creeps (including outro `scale: 1.02`), and verify with `scripts/check_stability.py`.
- White 1px border/fringe around a dark window: pass `dark=true` to `mac()` / add `.mw.dark` so the white `.mw` wrapper background does not bleed around rounded corners.
- Font-width jump at Mac/Linux split seam: unbundled OS system font (e.g. `SF Mono`, `Georgia`) fell back differently across OSes. Bundle every CSS font via `@font-face` in `video/assets/fonts/` or render 100% on one machine.
- Harsh/hissy whooshes or cheap UI ticks: replace raw template whooshes with warm low-passed (`<500 Hz`) sub-air sweeps and tactile felt foley via `audio/sfx/synth_studio.py`.
- Voice sounds sped up despite no rubberband stretch: 17–20 word run-on sentences made Hale sprint at 200+ WPM. Split into short breathable sentences with real 0.5–1.3s pauses and verify `assemble.py` WPM (<175 WPM).
- Headless Chrome crash midrender: check disk/tmpfs, worker count and known job status before retrying. Do not pgrep a self-matching command string.

## Consistency pass (added after film 2's review)
- [ ] For every number, name, date, filename, page count and status: does each scene agree with every other scene and with the voiceover?
- [ ] Every VO line readable on screen (big type or caption); captions don't collide with bottom UI.
- [ ] Every click lands on its control; every result holds ≥0.6 s fully legible.
- [ ] No success state shown after a failure is known; no state change without a visible cause.
- [ ] Each app window complete (actions, chrome, tabs/status bars) and the menubar app name matches the foreground window.
- [ ] No stale headline/chip from the previous scene over the next one.
