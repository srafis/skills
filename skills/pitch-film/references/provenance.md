# Provenance and external inputs

The bundle was assembled from user-supplied local material. Both source projects were read only. Runtime scripts use the new project's relative paths; none imports source-project code or depends on past memory.

## Source mapping

- Quality bar: `/home/mohiwalla/code/product-demo-videos/dot-accounting/`, finished ~91s film. Read `video/main.js`, `style.css`, `index.html`, `render.mjs`; voice/assembly/acts; mixer; composer/arranger; SFX generator and asset inventory. Its full Slack builder and orchestral composition are preserved in generic form.
- New engine: `/home/mohiwalla/code/product-demo-videos/dot-close/`, ~120s film. Read all numbered `video/src/*.js`, build/render/HTML/CSS, voice/assembly/Fish client, mixer/arranger. Base/glow/UI/render conventions come from this version; Excel and menubar pieces were lifted out of its story-specific act.
- Preferences: `/home/mohiwalla/.claude/projects/-home-mohiwalla-code-pitch-sifars/memory/*.md`. Current user instructions supersede old emotion-tag settings, obsolete narration speed-up guidance and tentative music licensing.
- Script input: the supplied attachment `eb642067-b8d8-4ab0-8fdb-ac393f15c5dc-ffd02d96-69b9-40bd-abca-d2c51243cd97-md.md`. The scene format/story-review lessons are explained in script.md; film-specific characters, malformed fragments and speculative claims are not copied into the starter.
- ElevenLabs protocol/client: `/home/mohiwalla/code/sifars-insta/tools/elevenlabs.py`. The starter includes a portable, smaller client, no key or `.env`, no external home-directory import, and no automatic retries of paid calls.

## Bundled assets

`template/video/assets/fonts/` contains the supplied actual SF-Pro.ttf and Lato400/700/900 WOFF2 fonts. `assets/logos/` contains the supplied brand SVGs. `dot.png`, `dot-avatar.png` and the two white Sifars marks are copied without modification. The Dot assets are examples; do not imply every new product is named Dot.

`template/audio/sfx/` contains the small supplied MP3s. `slack.mp3` and `outlook.mp3` are the authentic notification files used in the films; other clips came from the supplied ElevenLabs generator. The generator is included but runs as a dry run unless approved. Sound provenance/license beyond the supplied project was not independently established; do not describe these as public-domain assets.

The machine-readable [asset-manifest.json](asset-manifest.json) lists copied asset size, SHA256 and source-relative location. It is a copy/identity record, not a new license grant. Retain the supplied fonts/brand assets under the rights appropriate to the user's work; do not infer unrestricted redistribution from their presence here. Official logo origins named in the task are SVGL and Simple Icons; SVG icon comments preserve Fluent/Lucide attribution where present.

## Intentionally excluded

No credentials, `.env`, node_modules, frames, stills, rendered MP4/WAV audio, old takes, source documents/screenshots containing client-specific data, large music tracks or soundfont are bundled. `main.js` and cue metadata are generated in each new project, not shipped as stale outputs.

The film's final music pick was "Enchanted" by Keys Of Moon. The source recording/beat analysis lives under each film's `audio/score/tracks/`; obtain an authorised copy and verify its exact license/credit. The earlier memory says "likely CC BY 4.0", not confirmed. GeneralUser GS is external; author/download guidance is in audio.md. Network credentials and paid API credit remain external too.

## Deliberate starter changes

The starter adds a small example timeline, shared film.json tail/cutoff, script-approved paid-call flags, a bundled API client, phrase grouping for zero-pause joins, generic story-score configuration, atomic syntax checking, portable browser setup, strict missing-asset errors, browser cleanup and half-open partial ranges. It removes inherited client data and hardcoded source line ids, browser cache paths and home-directory imports.

The engine and palette are copied from the supplied work; the tiny example is a runnable convention demonstration. Producing the reference films' quality still requires an approved story, measured voice, deliberate scene work, music arrangement and the full QA/reviewer workflow.

See [validation.md](validation.md) for the runnable checks performed and their boundaries.

## Session consolidation (2026-11-13)

Reviewed the inherited iterations plus the Dot close-film changes through v13. Updated contradictory voice/pacing/review guidance; preserved the later accepted sign-off and discovery animation. Exact project selections and supplied reference links are isolated in [decisions.md](decisions.md).

`template/video/src/05-interactions.js` and its `.pcur` CSS were copied from the accepted dot-close cursor/morph implementation, without importing its story data. The source traces the arrow/movement to slack-dot/Codex and the text-transition appearance to torph; the bundled implementation computes every state from film time and needs neither external checkout nor live WAAPI. The template no longer drifts its text-heavy camera, and its email example now demonstrates cursor-led opening after unread arrival.

The portable mixer now includes the later source’s trimmed-sample SFX calibration/peak cap, optional anchored narrative music curve, and oversampled final limiter. No new voice, music recording, secrets or rendered outputs were added. The click asset itself was unchanged; its manifest entry was stale from the earlier single-hit replacement and now records that accepted sample. The Codex discovery link points to this same canonical bundle, and the older project-local product-demo-video entry routes here instead of maintaining conflicting defaults.

## Law-firm privacy consolidation (2026-11-27)

Consolidated the feedback and fixes from the `law-firm-privacy` iterations (`v1–v8`) into `SKILL.md`, all relevant references, and the portable template:
- `template/video/render.mjs` now assigns contiguous frame chunks per Chromium worker (eliminating interleaved-worker subpixel text flicker).
- `template/video/style.css` and `src/02-ui.js` add `.mw.dark` / `mac(..., dark=true)` (preventing white rounded-corner fringes on dark windows) and `THIN_CHEV` (thin vertically centered SVG chevron).
- `template/video/src/04-outro.js` removes slow `scale: 1.02` text drift, starts the wordmark reveal `-0.38s` before "Sifars", and supports `film.outro_sunset` gradual screen dimming.
- `template/video/src/05-interactions.js` adds closed-form critically damped `springCD(u, omega)` alongside `pcur()` and `morph()`.
- `template/audio/mix.py` switches to the accepted warm broadcast voice chain (`ratio=2.3`, `+1.8 dB @ 180 Hz`, `-1.0 dB @ 3.2 kHz`, `-1.2 dB @ 6.5 kHz`) and adds optional `outro_sunset` downhill low-pass rolloff.
- `scripts/split_render.py` adds `--split-sec` to snap Mac/Linux parallel renders onto a clean dark scene-transition frame.
- `template/audio/vo/assemble.py` measures spoken WPM and warns on rushed lines (`>175 WPM`).
- `template/audio/sfx/synth_studio.py` is bundled for free local MKBHD-style studio SFX synthesis, and `whoosh.mp3` / `window.mp3` were upgraded to the approved warm low-passed (`<480 Hz`) velvet sweeps (recorded in [asset-manifest.json](asset-manifest.json)).
- `scripts/check_stability.py` adds consecutive-frame flicker verification. Symlinked `~/.gemini/skills/pitch-film` so Antigravity/Gemini agents auto-discover this canonical bundle.
