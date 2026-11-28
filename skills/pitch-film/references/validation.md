# Bundle validation

Validated on the supplied Linux machine on 2026-11-11. This is a starter/bundle validation, not a claim that a new product film has been voiced, independently reviewed or delivered.

## Passed

- Copied template into a new `/tmp` project; installed pinned gsap 3.15.0 and Playwright 1.63.0, including Chromium headless shell through npm postinstall.
- Ran the required `cd video`, `npm install`, `node build.mjs`, `DSF=1 node render.mjs stills 1 3` sequence successfully with no TTS.
- Inspected the 1s/3s stills, the example's scene/transition contact sheet, the Sifars ending, and separate generic Slack/Outlook/OneDrive/Excel/document/macOS notification/cursor renders.
- Compared decoded pixels at 1s, 3s and 8s across fresh workers and reversed seek order. They match after removing unnecessary permanent mail-list compositor promotion.
- Rendered a partial 4K range with two browser workers and global sample names; encoded six output frames. ffprobe confirmed 3840×2160, 60fps, H.264/avc1,yuv420p and BT.709 matrix/transfer/primaries. Tested encoded-frame sampling too.
- Tested phrase assembly using synthetic offline audio. Audio spanning a zero-pause boundary remained bit-identical to the original decoded PCM. TTS pronunciation spelling maps to Sifars caption spelling without retiming.
- Tested beat-snapped arrangement/crossfade and mixing with synthetic audio. Both cover the entire 10.9s example including tail; the mix rebuilt current metadata automatically.
- Ran the composer using an external read-only GeneralUser GS file; generated its score/stems in scratch only.
- Voice/SFX dry runs spent no credit. The split-render helper's dry-run plan assigns disjoint ranges covering the exact frame count.
- Python syntax, JSON parsing, local Markdown links, skill frontmatter/name validation, 44 copied asset SHA256 identities, and a bundle audit for credential patterns/prohibited outputs passed.
- Temporary test projects and generated outputs were removed after validation. No source project was written by this implementation.

## Boundaries

No paid ElevenLabs/Scribe/Fish call was made. No Mac SSH render was executed. Track/font/SFX redistribution rights were not independently verified; music attribution remains a production input. A real full-length film still requires approved claims/script, measured narration, production music, listening review and the independent review specified in QA.

The final source fingerprint check detected concurrent edits in 10 dot-close files after the initial source snapshot. This implementation used read/copy access only and did not restore or overwrite those files. Dot-accounting fingerprints were unchanged. The bundle's copied assets were verified by its own manifest, so these external edits do not create a runtime dependency.

## Session-learning update validation (2026-11-13)

- Reviewed the session messages through the accepted v13 audio/export changes; resolved the stale voice settings, camera-drift, pause, PDF-animation, review-scope and preview guidance. Film-specific selections and supplied reference links are kept separately from defaults.
- Copied the updated starter into a clean temporary project on Linux; installed pinned packages and ran build, metadata and 1080p still rendering. Inspected the starter frames and the cursor/morph fixture.
- Exercised the bundled actor cursor and text morph at intermediate/final times. Correct Received → Incomplete → Verified text states, exact cursor landing, no browser errors, and identical screenshot bytes after late → early → target seeks passed. The default email example also passed unread/open/read state and backward-seek pixel checks.
- Mixed synthetic offline voice/score using anchored story dynamics and the bundled notification/click cues. Exact 10.9s shared end, stereo 48kHz, -15.0 LUFS and -7.7 dBTP measured on that fixture. This validates the pipeline; synthetic tones do not validate subjective narration/music quality.
- Rendered/encoded a six-frame 4K smoke test locally: 3840×2160, 60fps, BT.709 matrix/transfer/primaries, exactly six output frames.
- Skill frontmatter validation, Python syntax, JSON, local Markdown links, Codex discovery link and all 44 asset fingerprints passed. Corrected the already-stale manifest entry for the accepted 75ms single-click file; the file itself was unchanged.
- Updated archive contains the skill and portable starter without credentials, generated audio/video, node_modules, frame/still output or test fixtures. No paid API calls or Mac access were used. This update does not claim new full-film playback, human listening, music-license verification or an independent model review.

## Law-firm privacy feedback consolidation validation (2026-11-27)

- Audited all user feedback and fixes across runs 15–39 of the `law-firm-privacy` iterations (`v1–v10`, settled) and folded every recurring defect and `Bad → Good` contrast pair into `SKILL.md`, `references/*.md`, template code, `scripts/split_render.py`, and `scripts/check_stability.py`.
- Verified Python syntax across all 16 `.py` files, JSON parsing, all local Markdown links across 12 `.md` files, and all 44 SHA256 asset entries in `asset-manifest.json` (including updated velvet `whoosh.mp3` and `window.mp3`).
- Verified `scripts/split_render.py --split-sec` dry-run plan, clean `/tmp` starter `node build.mjs` + `node --check render.mjs`, `synth_studio.py --list`, `assemble.py` WPM rush warnings (`300 WPM` synthetic test triggered `WARNING`), and `mix.py`'s warm broadcast EQ + `apply_outro_sunset` output.
- Tested `scripts/check_stability.py` on `law_firm_privacy_v8_1080p_60fps.mp4` (`17.0s–18.0s`, 60 frames, `mean_d1=0.0041`).
- Linked `~/.gemini/skills/pitch-film -> ~/.claude/skills/pitch-film` and refreshed `pitch-film-skill.zip` without credentials, `node_modules`, rendered frames or stills. No paid API calls, Playwright renders or Mac SSH jobs were run in this update.
