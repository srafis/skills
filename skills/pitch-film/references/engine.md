# Engine and time model

Read this before writing or changing a scene. The render is a pure function of seconds, not a live recording.

## Files and build order

`video/build.mjs` sorts `src/*.js` lexically and concatenates them into one ES module. It syntax-checks a temporary `.mjs` with `node --check` before replacing `main.js`. No bundler, module imports between source fragments, dev server, or CSS animation is required.

- `00-base.js`: fetch timing/config, load local fonts, GSAP timeline, DOM/timing helpers.
- `01-glow.js`: seeded noise, Bayer dithering, animated blob/ring light.
- `02-ui.js`: macOS, Outlook, OneDrive, PDF, cursor, Excel and menu builders.
- `03-slack.js`: full light-theme Slack window and SVG icon set.
- `04-outro.js`: Sifars series lockup animation.
- `05-interactions.js`: seekable glassy actor cursor, curved motion, click ripple, measured hit targets and text morph.
- `10-example.js`: tiny replaceable example, isolated inside braces.
- `99-end.js`: seek, metadata, image/font readiness.

All fragments share top-level scope. Put each new scene in `{ ... }` or use a unique prefix; duplicate `const`/`let` breaks the whole page. Never edit generated `main.js` directly. The renderer reports browser/HTTP/image errors and closes all browsers on completion.

`index.html` defines a fixed 1920×1080 stage, canvas glow, perspective world, vignette, grain and final black overlay. `style.css` includes the original builders' CSS and useful generic scene components. It loads SF Pro and Lato locally. There is no font CDN dependency. `video/assets/` is the assets location; `/assets/...` means the video HTTP root, not the operating system root.

## Timeline schema

`timeline.json`:

```json
{
  "duration": 7.4,
  "lines": [{"id":"arrive","act":"a1","text":"Documents arrive.","start":0.4,"end":1.35}],
  "words": [
    {"line":"arrive","w":"Documents","start":0.4,"end":0.8},
    {"line":"arrive","w":"arrive.","start":0.9,"end":1.35}
  ]
}
```

`duration` includes assembled silence, not just the last word end. `film.json` adds `tail` seconds to hold the ending; engine, mixer, composer and renderer all use the same end. The example is illustrative and silent; do not reuse its synthetic times for actual narration.

`film.json` also owns `sfx_stop_line`, `sfx_stop_offset` (default -0.5s), source-specific `music_gain`, optional `music_story` dynamics points, and optional `outro_sunset` (`{"from":"word:build:Sifars","lp_start":14000,"lp_end":600,"exp":1.7}`). Set `sfx_stop_line` at the **first payoff line**. No sound tail may cross it. There is no universal hardcoded `same`/`team` line id.

## Timing and DOM helpers

`W(line, word, nth=0)` returns the start of the matching spoken word. It ignores all punctuation, including straight/curly apostrophes, and lowercases ASCII letters/numbers. `nth` is a zero-based occurrence within the line: `W('ask','asks',1)` is the second "asks". A missing match throws. Caption spelling is stored in `w`; assembler may also store the recogniser's original token in `spoken`.

`LS(id)` / `LE(id)` are line start/end, with a descriptive error on a missing line. Use them for a whole line's framing. Never estimate the word position as `LS()+1.2` when `W()` exists. A small offset is for the entrance lead/landing, not a second timing system.

`el(tag, className, parent, html)` creates an element. `html` is trusted authored markup, so escape external data before passing it. `img(src, className, parent)` creates a local image. Broken images fail readiness.

`shot(start, end, id?, anchor=start)` creates a full-stage hidden group whose visibility is scheduled on `tl`. It registers `{id,S:start,A:anchor,E:end}` in `window.__sched`. Use descriptive ids and a voiceover anchor so the QA sampler can cover every shot. Shots can overlap for a designed transition; manage opacity and depth so they do not double-expose readable text. End the shot after its exit finishes.

`cam(parent, origin='50% 50%')` creates a 1920×1080 preserve-3D plane with that transform origin. This is the virtual camera group; moving it reframes its children. Keep captions/menubars outside it when they should stay screen-locked.

`place(node, x,y,z=0, extra={})` centres a node at design-plane coordinates using `xPercent/yPercent:-50`. For a top-left-anchored cursor or left-anchored title, override those percentages explicitly. All framing uses 1920×1080 units even when DSF=2.

`focus(px,py,scale,qx=960,qy=540)` returns `{scale,x,y}` so a point on the camera plane lands at the specified screen point. It assumes the camera's usual central origin and a flat z=0 target. Non-zero depth needs projection-aware placement; inspect the actual cursor tip or object bounds.

```js
{
  const s = shot(LS('arrive')-.3, LE('arrive')+.8, 'inbox', LS('arrive'));
  const c = cam(s);
  const win = outlook(c, 1480, 700, { rows: fictionalRows });
  place(win,960,560);
  enter(win,LS('arrive')-.2,{y:620},.7);
  tl.to(c,{...focus(1200,600,1.2),duration:1.4,ease:'sine.inOut'},W('arrive','arrive'));
}
```

## Type, entrance, exit and UI state

`words(parent, text)` splits on spaces and returns `.w` spans, initially hidden. Prefix `*` on a word to make it orange. Include the full approved wording across short cards; an alternative headline is not a substitute for muted-viewing captions.

`wordsIn(nodes, times, duration=.55)` reveals each span with a fade, 14px→0 blur and 26px→0 y offset on the `enter` curve. Supply exactly one time per node. `words()` pre-hides nodes; when creating custom nodes yourself, hide them explicitly before scheduling `wordsIn`. Keep words on a readable screen plane.

`enter(node,t,from={},duration=.8,ease='enter')` captures the placed resting properties, starts at 94% of the resting scale with a fade/blur, and lands at the placed state. Do not give the same container a second overlapping entrance. If it already exists on screen, use an on-screen inOut move instead.

`out(nodeOrArray,t,duration=.5,extra={})` fades and blurs, accepting property overrides such as `{y:'-=30'}`. For an element using multiple filter functions, override `filter` with the entire original list in the same order. Exits usually finish sooner than entrances.

`typer(node,text,t0,t1,prefix='',caret=null)` updates text per frame at a 60Hz quantised time. It writes **empty text before t0**. `prefix` is trusted markup, e.g. a mention, while typed text is escaped. Hide the placeholder at t0 and return it on the same quantised frame when sending. For a filename rename, use an explicit branch so the old name stays visible before typing starts.

`cellTo(box,'rc:Received',t,pop=true)` adds a prebuilt state span, hides prior children at t, and fades/pops the new state at scale .92. State codes are `rq` requested, `rc` received, `ch` chasing/amber, `ms` missing/red, `pr` promised/clock and `ok` ready. It is reversible because the DOM is built once and visibility is on GSAP. `xlWin(...).cells[row][column]` returns the state boxes, excluding row numbers and client names.

`hl(node,t,duration=.45)` grows a `.hl` background highlight. `scrim(parent,x,y,sx=1,sy=1)` provides wide, soft dimming; do not make it a compact dark oval.

`burst(t,x=160,y=84,R=190)` expands a dithered light ring. Its coordinates are **320×180 canvas cells**: divide a 1920×1080 position by six. It is a rare reveal/catch accent, never a reason for an unmotivated sound.

`cue(t,id,gain=1,duration=0)` appends `{t,id,gain,dur?}`. `id` maps to `audio/sfx/<id>.mp3`. `dur` trims a tail. Metadata rounds cue times to milliseconds and sorts them. Add cues while constructing scenes, never in a per-frame hook. Mix always regenerates metadata after build.

## Cursor and text-state helpers

`pcur(parent,{label=null,col="#ff5a1f",size=36,W=1920,H=1080})` returns `.show(t,x,y)`, `.go(t,x,y,d?)`, `.click(t,gain=0)`, `.hide(t)`, `.pos(t)` and `.end()`. Schedule in time order, starting with `show`. Parent coordinates refer to the tip. Click gain emits its own cue; avoid duplicate sounds. A carried object uses `pos(t)` so it follows the same curved path. Curved spring response is seekable and settles without a bouncing container.

`ptIn(node,root,fx=.5,fy=.5)` measures the target in an untransformed common layout root. `springCD(u,omega=10)` returns a closed-form critically damped 0→1 step response (exact 0/1 endpoints, zero underdamped ringing) for Magic Move and UI geometry transitions. `morph(node,first,[[time,next],...],duration=.42)` measures letter layouts, moves shared glyphs, fades others and eases box width. Keep the containing status pill anchored. The implementation is pure time and needs no Torph/WAAPI dependency. Both helpers are portable; no original slack-dot checkout is required.

## Per-frame hooks and seek determinism

`per.push(t => {...})` runs after `tl.time(t,false)` and before glow drawing. Use it for text, caret, counters, packets and procedural light. Compute every visible value from the supplied t and write the state on **both sides** of its active interval. A bare `if(t<t0)return` leaves a later state behind when seeking backwards.

Do not append/remove DOM, push cues, increment counters or integrate velocity inside hooks. Cache a last string only to avoid redundant writes; the resulting value must still be determined by t. Use seeded `hash()` for variation, never Math.random. Avoid simultaneous ownership of a property by a per hook and a GSAP tween; use a nested wrapper for idle motion.

Quantise text/caret state to `Math.round(t*60)/60` so adjacent motion-blur samples do not print half-typed glyphs or doubled carets. Geometric motion stays continuous across sub-samples.

`window.__seek(t)` clamps to `[0,END]`, seeks GSAP, runs hooks, draws the glow. `__ready` becomes true only after fonts and all images decode. `__duration`, `__sched`, `__sfx` are renderer inputs. Verify direct seeks and a later→earlier→same-time sequence match; render workers do not share history.

## Differences fixed in this starter

- Dynamic Playwright browser selection replaces a hardcoded Linux cache path.
- Build checks syntax atomically; renderer treats browser errors and missing assets as failures and closes resources normally.
- Partial ranges are half-open `[a0,a1)` and create their output directory; there is no shared split frame.
- Story data is passed to builders; DOCS/INBOX/client names are not embedded.
- All audio paths are project-relative; the ElevenLabs client is bundled.
- Phrase continuity, natural-speed voice, shared film end and fresh cue metadata are enforced by the audio tools.
- The default mail-list `will-change:transform` was removed: it let Chrome retain a raster at a previous camera scale during backward seeks. Promote moving layers only deliberately and compare actual pixels after seek changes.
