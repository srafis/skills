# Settled lessons and why

These rules preserve weeks of user feedback. The current request supersedes stale memories and older source code. Read the relevant section when choosing or repairing an approach; details and runnable commands live in the linked references.

## Process and story

- Keep user-facing messages to 2–5 short lines, no tables and one deliverable link. The user skims; long status recaps were ignored. This does not prohibit detailed internal scripts/reference files.
- Script first. Offer flavours and obtain explicit approval before paid TTS. Late wording changes waste credits and force word timing, visuals, music and SFX to be redone. A supplied approval persists; do not ask twice.
- Honour "skip review" and "don't verify" fully. They are instructions, not prompts to conduct the same work silently or with another reviewer. Disclose the verification boundary, not a fabricated pass.
- Use a causal bridge: problem → why it hurts → turn → proof → payoff → "We build agents like this, at Sifars." Buyers must understand why the product exists, not just watch unrelated attractive screens.
- Do not claim unmeasured time savings/accuracy or future features as current. The first film's real receipt applied only to that actual run; do not copy its 42s/19-steps number into another product.
- Use fictional companies and people, "Your firm"/"You", and reserved .example emails. Real client names (including WCAT), workspace names and actual users can leak via background rows, filenames and activity logs, not just headlines.
- Mark every document "Fictional demonstration data", including later pages, invoices, receipts and phone photos. Plausible-looking data must not imply a real financial/client record.
- Every VO line also appears as kinetic type. LinkedIn autoplays muted; a short related headline alone can leave a silent viewer missing most of the story.
- Recount words and check the natural read; source script runtimes/counts are estimates. Resolve placeholders, a malformed duplicate sign-off and speculative integration claims before synthesis.

## Voice and assembly

- Use ElevenLabs eleven_v4, Hale dXtC3XhB9GtPusIpNtQx. Keep it calm, warm and unhurried throughout, settings chosen by contextual audition, not a fixed stability/style recipe. Henry was rejected; the voice should not perform the story's negative emotion.
- Put tension and release in music, not `[brisk]`, `[crisp]`, `[building]` and other per-line emotion tags. The user disliked the overexpressive act reads; start with a restrained direction and audition local retakes; a fully flat read was also rejected.
- Never time-stretch narration. The 1.1× rubberband speed-up was rushed, grainy and not smooth. Old notes recommending speed-up are obsolete. Trim lines with user approval, or accept a longer film.
- Use measured ElevenLabs Scribe word times, cross-check with Parakeet when available. TTS character alignment is diagnostic and can drift; visual landings must follow actual audio.
- Normalise ALL punctuation, including straight and curly apostrophes. `.strip('.,')` left contractions unmatched and broke assembly/word lookup. Numbers and multi-token names also need explicit alignment.
- Spell the brand "Siffars" in TTS text and "Sifars" on screen. The desired pronunciation and the visual brand spelling are different inputs.
- Search for the quietest cut outside words, retain natural breaths roughly .15–.4s around phrases, apply 20ms outer fades and design real pauses. Hard cuts/no breathing sounded edited and could clip consonants.
- A zero-second pause is a continuous original segment, no internal cut or fade. A previous cut split "This" into "Th…is"; grouping zero-pause phrases prevents that class of failure.
- Fish Audio Drama 3 requires `model: drama-3` as an HTTP header and its own API credit. An app plan did not fund the API; a zero-credit attempt must not trigger repeated calls or a silent provider switch.
- Keep clients project-local and credentials out of the bundle/SSH transfer. A home-directory import or copied .env makes a starter neither portable nor safe to share.

## Music and sound

- Prefer a real royalty-free recording arranged to the story. The team chose "Enchanted" by Keys Of Moon after hearing alternatives. Credit the actual permitted recording; "likely CC BY 4.0" from memory is not a verified license.
- Beat-snap source sections, time-stretch music with pitch kept, crossfade .8s and keep stretch factors around .85–1.15. A poor-length section cannot be repaired by extreme stretch without audible damage.
- Never snap the last musical end to a beat. The natural resonance may be beyond the last beat; snapping it chops the song's resolution.
- The code-composed alternative was also loved: GeneralUser GS instruments with story-pinned intensity, minor→major at the turn, a dip on the catch, climax on ready, resolve under the logo. Generic AI music beds did not follow the narrative as well.
- Keep music roughly 13 LU below processed voice, only 2dB duck with .4s ramps and merge speech gaps under .9s. Strong ducking/short gaps made the music pump. Static gain preserves the arrangement's own dynamics.
- Mix toward −15 LUFS using one static gain plus limiter. Dynamic loudness flattening can erase the quiet act and the payoff build. Source gains are starting points, not a universal loudness measurement.
- Every SFX needs a visible cause, and Slack/Outlook notifications use their real sounds. Random stings and generic fake app pings undermine believable UI.
- No SFX during payoff/outro. The user said they "killed the vibe". This includes a logo sound, ticks and tails from preceding cues; use voice and music alone.
- Rebuild metadata before every mix. Stale sfx.json once made a Slack sound ring at the wrong moment. The template mixer now rebuilds main and render meta automatically.
- Pad both voice and music to END. A short voice/duration reference once cut the last music chord to silence three seconds before the picture ended.

## Visual taste and motion

- Warm black, one #ff5a1f orange accent, dithered pixel light, cinematic depth and real app UI. Static caption slides were "dead video" and a vertical reel engine felt "too htmlish"; use the dedicated 16:9 engine.
- Use real logos (SVGL; Simple Icons for QuickBooks/Xero/Sage), near-parity Slack light theme, Outlook web, OneDrive, Excel for Mac and macOS menus/notifications. Recognition comes from actual app geometry and conventions, not a label on a generic card.
- Use local SF Pro for UI/captions, Lato for Slack. Platform fallback glyphs changed icon shape/baselines and text metrics. Small icons should be explicit SVG with consistent boxes, strokes and cap alignment.
- No coloured shadows/glows on tiles. No compact dark blob scrims behind type. Use neutral surfaces and broad feathered dimming so the foreground separates cleanly without pasted-on shapes.
- Start meaningful motion within ~.5s and continue through every line. Film 2's two-second single dot and empty desktop under "Then the documents arrive" read as frozen. Ambient noise alone does not address that problem.
- Entrances/exits use CustomEase enter = .23,1,.32,1. On-screen camera moves use sine/power2 inOut; strong curves doubled moving text under the three-subframe exposure.
- No bounces/elastic. Pop-ins start ≥.9 of resting scale plus a fade, with varied priority staggers, one entrance per container and shorter exits. Avoid several independent moves stacking into one lunge.
- No resting 3D text tilts. Chrome rasterises tilted layers at 1x and stretches them even in a 4K capture, causing soft type. Tilt only while moving and settle to zero; 2D rotation is fine.
- Deliver 4K: DSF2 capture **and**3840×2160 encode, no downscale. The user watches on a Retina Mac and noticed soft 1080p.
- Land word-owned events on W(line,word), not estimated line offsets. The voice is the master clock; music/camera/UI follow it.
- GSAP3 removed className tweens. Animate concrete style properties; changing a class cannot substitute for supported interpolation.
- Keep filter functions in the same list/order with neutral defaults. From `none`, brightness dipped from 0 and made a black frame; a shorter exit filter dropped brightness and flashed the colour back.
- typer() writes an empty string before its start. An original filename needs an explicit pre-start state or it vanishes before the rename. Quantise type and caret changes to 60Hz to avoid subframe double text.
- display:none removes a grid child from layout. Reset gridTemplateColumns at the same time or remaining app panes shift into the wrong columns.
- Source fragments share a module. A duplicate const broke the whole page. Build and `node --check` a .mjs copy, not merely each fragment.
- Opacity/filter can flatten preserve-3D children in one frame. Put fades on a flat wrapper with matching perspective, transforms on the camera, and keep annotations on separate readable planes.
- Per-frame hooks must reset before/after their interval so backward seeks and workers agree. A deterministic renderer cannot rely on the last frame having run first.
- Unnecessary `will-change:transform` on a resting mail list retained a different raster after camera seeks in the starter test. Remove the blanket promotion; validate decoded pixels across worker/seek histories, not only DOM state.
- Scene exits need a complete fade before the visibility cut; registration of names/chips and depth ordering must hold throughout the transition, not just on two stills.
- The ending stays centred: sentence, authentic mark/wordmask reveal, URL, music resonance and a shared fade. Avoid a whole-frame 8-bit alpha step by seeding the fade during already moving content.

## Rendering and QA

- Use Playwright headless Chrome, one browser per worker,60fps and three sub-samples blended through ffmpeg tmix. Correct sample grouping and PTS are essential;180fps JPEG input is not a 180fps deliverable.
- Renderer modes are stills, frames with optional partial seconds, meta and bench. The starter fixes hardcoded browser paths, orphan cleanup, swallowed errors and missing partial directories.
- Encode at 4K using libx264 slow CRF16–18, avc1, BT.709, yuv420p, AAC256k and faststart. Do not silently downscale the final or mistake tags alone for dimensions.
- The M4 Mac over `ssh mac` was ~1.6× faster; split long renders roughly 60/40 after benchmarking. Use matching fonts/packages/browser and exact output-frame boundaries.
- On Mac export PATH=/opt/homebrew/bin:$PATH, install npm dependencies natively, and install chromium-headless-shell. Never tar -h node_modules across SSH; it follows links, bloats the transfer and mixes platform binaries.
- Encode each half with the correct global -start_number (three times its output-frame start), concatenate with the concat demuxer, then mux continuous audio. Byte concatenation or duplicated split frames creates a seam.
- Screenshot ICC side data can cause newer ffmpeg builds to omit requested transfer/primaries tags. The encoder removes that inherited side data and explicitly sets BT.709 frame parameters; inspect ffprobe output, not only the command flags.
- Audio-only changes use -c:v copy remux after fresh cues/mix. Rerender only if picture/word timing changed.
- Never pgrep a string appearing in the waiting command's own arguments. It once matched itself and deadlocked queued jobs. Keep process handles/PIDs instead.
- Keep /tmp tmpfs and render storage from filling. Headless Chrome crashes on exhausted temporary space; adding workers does not fix it.
- After every change: build/syntax check, DSF1 stills at scenes/transitions, contact sheets and actually LOOK. Check overlaps, clipping, off-frame text, dead frames, data consistency, caption/VO match, UI parity and legibility at 1080p. A render exit code is not a review.
- For substantial cuts, an independent review is useful when permitted/requested; routine edits do not require delegation. Be precise about what the reviewer could see/hear and fix real findings.
- Show a cheap preview (1080p for general picture, or a requested 480p/scene-only sample for sound) for the user's approval before the 4K final; the user objected to a 4K render started on an unapproved cut. The delivered final is 4K. Review the actual encoded version, including sound and split seam, before reporting it checked.

## From film 2's 36-issue independent review (2026-11-11)

- Captions: `src/90-captions.js` puts every VO line at the bottom with words lighting as spoken. List line ids already on screen as big type in `NOCAP`; spoken forms that differ from the written one ("Scan one-o-four") go in `CAP_TXT`. Move other bottom-edge labels (day captions etc.) out of the caption band.
- Story facts must agree everywhere: a file that is "missing page 4" cannot say "4 pages"; the selected inbox row must be the message in the reading pane (same sender, subject, time); a recap tracker must show the exact state the earlier scene left (build it from the same data, not a fresh copy); counters must match the marks on screen (61 green rows = 61, Copperleaf included); one mark per client in summaries.
- Demo data must survive an accountant's glance: deposits vs withdrawals by transaction type, chronological dates, realistic amounts with thousands separators.
- Don't flash success after a failure is known (no green "Received" under "Page 4 missing"); show arrivals and checks before turning cells green ("Received ≠ right").
- Cursor clicks must land on the visible control: measure the button's laid-out offset (offsetLeft/offsetTop chain) instead of guessing coordinates.
- Give every result a readable hold (≥0.6–1 s fully legible) before it flies away or the scene cuts; renamed filenames and chat answers were readable for 0.1–0.4 s.
- Dim background cards with `brightness()` filters, not opacity: semi-transparent stacked cards showed text through each other.
- Fast multi-page scrolls can triple text under motion blur. Preserve the selected scrolling discovery, slow/reframe it and hold the page footer; the later request explicitly restored it after a dissolve removed the proof.
- Tags/events tied to repeated words need the right occurrence: `W(line, 'a', 1)`.
- Each scene's chrome and headline leave with it (chapter chips, captions from the previous scene must not label the next one); hide persistent chips while a full-frame document covers them.
- Every app window must look finished: email composers have Send/Discard; reading panes have Reply/Reply all/Forward; Excel has sheet tabs, a status bar and filler rows; email threads look like an email conversation (sender, recipient, timestamp per message), not a chat; the macOS menubar names the foreground app.
- Integration "proof" beats need visible state changes in each app (a small window showing the record it touched), not just glowing logos and text labels.
- Brand identification lands with the spoken name: start the wordmark reveal ~0.35 s before the word.
- No slow camera creeps/drifts (e.g. scale 1→1.05 over several seconds) on shots with text: each glyph snaps to the pixel grid at its own moment, so text visibly "boils"/vibrates even though the camera motion is smooth. The user called it flaky. Hold text-heavy shots still (content changes carry the life) and keep camera moves short and purposeful; a pure image (logo, mascot) may drift.
- Pace list beats so each on-screen action gets ≈1 s: "Rename it, file it, update the sheet, chase the rest" read as one breath was incomprehensible; audition both phrase delivery and gap length. The final chosen Dot example used .8s gaps after multiple trials; no one gap fixes every list.
- Voice expression: the over-tagged, sped-up read was "too expressive", and the fully calm read (stability .7, style .1, one tag) was "extremely flat". Later A/B trials settled lightly curious/conversational delivery, neutral chores and the previously accepted outro. Sparse direction and original speed help; listening in context decides, not a tag recipe or pitch statistic.
- Music expression: an arranged royalty-free track may only move ~5 dB; add a story loudness curve in the mix (dips under the problem's low points and the catch, lifts on the reveal, "ready" and the end card) so the bed follows the narrative.
- Check every SFX sample for its number of hits before use (`silencedetect`): the old click.mp3 held two clicks, so every single on-screen click sounded like a double-click. The bundled click is now one 75 ms click. One visible action = one sound.
- Interaction realism: every click needs a visible cursor reaching the control; new mail lands unread (bold + blue bar) and turns read when opened; attachments sit on their own line; connectors run edge to edge and sit behind their tiles (opaque tiles, lines on a lower z); a card's wrapper background must match its content colour so rounded corners don't fringe; status chips in the film's own style (dark glass + coloured dot), not raw HTML badges; a big visual reveal needs a matching sound (rising swell into a soft hit); a comparison needs a headline saying what is compared.

## Later iterations: reusable corrections

- Separate wording, speaking speed, pauses and emotion. Offer short A/B/current clips with adjacent lines; preserve accepted clauses and batch requested changes. Pitch measurements cannot choose a voice performance.
- Human vs Dot work must be visible: use the bundled glassy cursor, actor labels and explicit cell editing/Send/drag/approval sequences. A drop is not a send; attachments and approval controls cannot appear before their causes.
- Keep work history and completed states across days; append queued/running/check states. Anchor status pills, morph their text and use one coherent panel rather than scattered duplicate badges.
- Evidence stays visible: sweep the promise highlight left to right, preserve the selected PDF/page-footer animation, and avoid overlays covering the object being discussed. Questions should not spoil a later discovery.
- Connector endpoints/layering must remain correct during scale and movement. Pack/reframe decks before another window arrives; opaque overlapping cards must not become separately translucent.
- Sound has an end as well as a trigger. A clock bed stops before the next discovery, not several words into it. Check the audible sample for accidental multiple hits; a deliberately chosen double-tap alert is different.
- Audition SFX in the mix: move a masked cue into the phrase gap before piling on volume. Trace unexplained sounds by soloing voice/music/SFX rather than deleting nearby cues blindly.
- A short low-resolution scene clip is the right comparison for a small sound timing change. Audio-only accepted edits reuse the approved 4K video stream; no frame rerender or extra approval loop.
- Current machine limits override old permissions. Stop superseded jobs; do not use a previously permitted Mac after a local-only instruction.
- The accepted outro returned to "We build agents like this, at Sifars". Keep trial choices and exact cue times in [decisions.md](decisions.md), not as global rules.

## Later multi-product film iterations (2026-11-26)

- **Sell WHAT you solve, never HOW:** LinkedIn/social buyers want outcomes, not implementation architecture. Cut internal engineering jargon ("frontier model", "train models", "reversible tokens", raw JSON) from VO and headings. Don't narrate literal button clicks when you can state the buyer benefit.
- **Physical causality, choreography and zero silent screens:** Never write physically impossible transitions (e.g. seeing inside a closed file while dragging it). Order spoken app/tab lists to match visual choreography so the target app lands last without switching back. Cut unintroduced late-act features and unvoiced/silent filler screens. Mark Act 2 with explicit verbal + musical contrast ("Instead, ..."), and keep keynote pivot sentences continuous rather than chopped.
- **Run-on sentences cause 200+ WPM sprinting without time-stretch:** Compressing 17–20 word run-ons and cutting pauses to hit a target duration makes TTS sound artificially sped up. Keep short breathable sentences (~130–160 WPM; `assemble.py` flags >175 WPM) and 0.5–1.3s pauses; shorten runtime by cutting scenes, never pace.
- **Warm neutral openings, expressive pivots, wry delivery & local re-voicing:** `[calm, warm, unhurried]`, `[slower, thoughtful]`, and `[warm, friendly, conversational]` tags all triggered tired/exhausted drops; stretching intro music to `1.07×` also made the opening feel sped up (keep intro music near `1.00×`). The winning voice chain in `mix.py` is warm broadcast EQ (`+1.8 dB @ 180 Hz`, `-1.0 dB @ 3.2 kHz`, `-1.2 dB @ 6.5 kHz` — cutting 3.2 kHz harshness instead of boosting it). Reuse existing approved takes on disk before spending new TTS credits; for single-line fixes, voice ONLY the changed 1–2 lines (~80–150 chars) and splice them in. On keynote pivots, use sincere lifted warmth instead of a flat read; on wry punchlines, weave a wry smile **through the words themselves** — never a detached `"heh"` before or after the sentence. Always verify brand/acronym pronunciation in Scribe and audio.
- **MKBHD-grade SFX, reveal energy, no cheesy chimes & Warm Sunset Low-Pass outro:** Generic template `whoosh`/`tick`/`thud` sounded cheap and harsh, and bell chimes (`find.mp3`) sounded cheesy on serious proof moments; use warm low-passed (`<500 Hz`) sub-air whooshes, muted felt clicks, clean sub drops and pure sine/Rhodes risers (`audio/sfx/synth_studio.py`), letting the music drop carry serious proof beats. Never leave an Act 1→Act 2 reveal flat: dip `music_story`, bridge with riser + visual pulse, lift into Act 2. Never emit click SFX without a visible cursor, and drop unmotivated clock ticks. Keep one continuous resolving musical phrase through the outro (no jarring pre-outro cut). Bespoke outro SFX on `"Sifars"` were rejected — keep zero outro SFX and use `outro_sunset` (3.5–5.5s gradual downhill volume + `14 kHz → 600 Hz` low-pass rolloff synced to screen dim from `"Sifars"`).
- **Real-world current UI, anti-HTMLish craft, no floating arrows & Magic Move:** Check real current apps before coding (never guess stale layouts or version strings); prefer evergreen selector labels (e.g. `Auto`, `Pro`), official `svgl.app` logos, thin centered SVG chevrons (`THIN_CHEV`), `.mw.dark` for dark windows (eliminates the 1px white rounded-corner fringe) and mathematically centered line-pills. Ban boxed uppercase badge pills, dashed wireframes, and floating curved arrows cutting through headings — use native macOS surfaces, critically damped springs (`springCD()`), in-place text morphs + empty-gutter light pulses, and visual metaphors. Bring dragged files + cursor in from offscreen and drag cancelled files back offscreen; anchor dragged pills above-right of the cursor (omit tight cursor labels) to prevent overlap; morph the exact dragged file into the document viewer (Magic Move) instead of popping up a separate card; start custom workspaces empty before drop with a real drag-over state; close whole multi-tab windows via the red traffic light, not a single tab `×`.
- **Root cause of text vibrating/flickering & fast seam-free split renders:** Interleaved worker rendering (`f += workers` in `render.mjs`) + subtle `1.0→1.05` zoom creep + underdamped springs caused ~1.5px adjacent-frame text jumps as Chromium workers cached different subpixel raster scales. Switching `render.mjs` to contiguous worker chunks, locking resting text to exact `scale: 1` + integer geometry + `springCD()`, removing `04-outro.js`'s `scale: 1.02` drift, and checking `scripts/check_stability.py` eliminated flicker. When both Mac and Linux are authorized, split in parallel (`scripts/split_render.py --split-sec <t>`) on a **clean dark scene-transition frame** (plus bundled `@font-face` fonts) to get ~2× speed with zero mid-scene font-width jump.
- **Process:** Give honest creative pushback instead of blindly following weak wording, and offer 4–6 distinct short 480p concepts for subjective transitions, visual metaphors or outro fades.
