# Motion, composition and sharpness

Read before staging scenes or fixing a transition. This style is a product launch film, not a sequence of captioned slides.

## Pacing and attention

Begin meaningful change within ~0.5s: an incoming notification, a moving inbox, multiplying dots, or text tied to the premise. The first glow/grain alone is insufficient. The second film's single dot held for two seconds and an empty desktop under "Then the documents arrive" both looked frozen. Start the inbox arrival on "Then" and keep documents visibly arriving through the line.

Every spoken line needs a meaningful action, a readable result hold, or kinetic caption progression. A reading hold is not a defect. Pauses may breathe, but should have deliberate anticipation, continued framing, a progressing state or a held discovery. Do not add arbitrary bobbing to disguise a scene with no story action. Make one hero discovery slower so it contrasts with the faster chores. Build a continuous centre of attention through cuts.

Use word times: an attachment lands on "email", a folder transfer completes on "filed", a missing-page annotation lands on "missing". An entrance may begin before the word to land on it; inspect the landing and its readability. Screen-lock subtitles/menubars when camera travel would crop or blur them.

## Curve and hierarchy

Entrances and exits share `CustomEase.create('enter','0.23,1,0.32,1')`. It is a strong ease-out with a gentler first-frame jump than expo.out. On-screen moves use `sine.inOut` or `power2.inOut`; a camera is not an entrance. Avoid bounce/elastic and abrupt high-order camera curves.

Pop-ins fade from ≥.9 of their final scale. One entrance per container; stagger children only when their order adds meaning, not as a second overall arrival. Vary timing by importance: hero object first, annotation next, secondary metadata last. Make exits shorter and let background elements leave first. Preserve enough hold for the viewer to read what matters.

Three-subframe blur cannot rescue a fast whip. A strong curve on a long camera move prints separate text copies; observed problem shots peaked at roughly 45–115 design pixels/frame. Those values are failures, not safe limits. Shorten the travel, extend the duration, choose sine.inOut, and check the blurred sequence. Split fade/blur from motion on outgoing objects so high-opacity sharp text does not streak across the frame.

Hold text-heavy scenes steady after a purposeful reframe: settle resting text shells to **exact `scale: 1` and integer geometry** with **critically damped springs (`springCD()`)** — zero underdamped ringing, zero slow `1.0 → 1.05` zoom creep, and zero slow `translateY` drift on text. Slow scale/drift plus interleaved Chromium workers caused 1.5px adjacent-frame text jumping across 48,000+ pixels ("vibrating and flickering"). A pure image or mascot may drift if it helps. A higher-resolution encode does not fix poor source assets, an unsuitable font, or a compositor rasterized at the wrong scale.

## Anti-HTMLish craft and visual metaphors

- **Ban HTML/Tailwind pill clutter:** Never float boxed uppercase status chips, dashed wireframe dropzones, or scattered label badges over scenes. Use native macOS surfaces, concentric border radii, real spring physics (`springCD()`), and cinematic visual metaphors (for example, a light pulse traveling along a connector instead of a bordered status pill).
- **Shared-element Magic Move over pop-up cards:** When zooming "into" a dragged file or UI object to inspect what's inside, morph that exact dragged element into the native document viewer (its filename smoothly becoming the Preview titlebar, unfolding the legal/document sheet with prose highlights, then folding back into the dragged pill) — never pop up an unrelated card over the screen.
- **Physical drag continuity:** Never materialize a dragged file mid-screen. Bring dragged files and cursor in from offscreen (e.g. bottom-right corner) onto the drop target, and if the user cancels, drag them back offscreen before moving to close the window.
- **Offer creative options for subjective beats:** When a key transition, metaphor or visual sequence is hard to specify in words, generate 4–6 genuinely distinct short 480p concepts so the user can pick a direction before full rendering.
- **Craft references:** Draw spring/surface polish from `emilkowalski/skills` (`aiforui.dev/skills`: `apple-design`, `emil-design-eng`, `choreograph`, `review-animations`), Magic Move / closed-form damped springs from `Rieranthony/product-film-skill`, shared-element transforms from `Leonxlnx/claude-launchvideo`, and visual unslop from `heydamir/unslop`.

When darkening a repetitive problem sequence, begin at normal exposure and dim gradually on each repeated action. Keep readable contrast and restore warmth at the turn; do not begin with a uniformly gloomy frame. Time passing needs changing dates/states, not a clock that stops on an unexplained arbitrary minute.

## Depth without soft text

Use z-depth, perspective, nesting and transitional rotation. Resting text planes must have `rotationX:0,rotationY:0`: Chrome rasterises a tilted composited text layer at 1x and stretches it; DSF=2 cannot fix that. A small 2D `rotation` is fine. Text, logos and line art must be crisp once the move settles.

Opacity/filter on a preserve-3D parent can flatten its descendants and collapse their z-planes in one frame. Prefer a flat shot wrapper with the same perspective (`1900px`, origin `50% 46%`), a transform-only camera inside it, then depth-bearing leaves. Fade/blur the flat wrapper; move the camera. If a one-level tone step occurs on first compositing, initialise composition during an already moving/dimming section, not on a static hold. The quality-bar source used opacity .9999 for this case.

Keep annotations in front of documents and outgoing stacks behind incoming cards for the entire move, including rotated edges. Do not assume DOM order beats z. Use an independent flat foreground shot for a scrim/counter that must sit above multiple depth planes; otherwise rotated windows can cut seams through the words.

## Type and lighting

Warm background `#0b0706`, off-white ink `#f6efe9`, orange `#ff5a1f`. One accent word or phrase, large regular/medium SF Pro, generous margins. The source's big/mid/small sizes are 132/58/26 design pixels; adapt to actual sentence width. Keep readable edges away from the frame; inspect a 1080p view even when delivering 4K. Do not cram a whole long VO sentence into one nowrap headline.

Canvas glow is 320×180, displayed pixelated at 1920×1080. Noise is deterministic and moving; blobs/rings are on GSAP. Warm the light on the turn rather than overlaying a generic orange gradient on every app. Tile surfaces get neutral shadow and a fine border; no coloured halo/shadow. Foreground must separate clearly from background.

Use a wide, feathered dimming field or a full-stage soft dim with depth-of-field blur behind captions. Never place a tight dark blob behind a headline. The viewer should see the room grow dim, not a shape stuck to the text. Keep primary type on a sharp plane and the context legible enough to recognise.

## Filter and seek safety

Never tween `className` in GSAP 3. Tween `backgroundColor`, `boxShadow`, `opacity`, etc. Maintain the same filter functions in the same order in all states: `blur(0px) grayscale(0) brightness(1)` → `blur(8px) grayscale(1) brightness(.55)`. Starting from `none` made brightness interpolate from zero, causing a black dip; dropping brightness on exit made the stack flash bright again.

Use explicit from/to camera poses for long reframings. Overlapping `.to()` calls with implicit captured starts jittered differently across workers. Set `immediateRender:false` on later fromTo transitions so they do not overwrite the beginning. If reusing a helper with intentional initial hidden state, set that state once at construction.

Per hooks must restore pre-start states when seeking backwards. Quantise typing/carets to output frames; preserve smooth geometry between sub-samples. Do not run CSS animations or wall-clock loops in the film.

## Evidence and continuity

Keep the viewer's attention on the same working object through an action: composer → Send → sent message → reply, rather than dismissing everything and popping up unrelated windows. A document catch should show the actual scrolling pages and footer with a readable hold; slow the scroll to avoid doubling instead of replacing an approved scroll with a dissolve. An email promise gets a left-to-right marker sweep; an overlay must not cover the sentence being highlighted.

Status indicators keep their position while their text/state morphs. Completed work stays completed across day changes; queued/running states progress into checks without replacing earlier history. Reframe a fan/deck before Slack enters, then fade its common wrapper so overlapping sheets stay opaque until they leave.

## Signature and ending

For the established Sifars series, the accepted sign-off is "We build agents like this, at Sifars." The trial "That’s what we do" was reverted. Keep the approved line/take; adapt only if a new brief asks. Display all the words, with the authentic Sifars wordmark completing the spoken name and `sifars.com` below. TTS text says "Siffars"; the screen never does.

The bundled `sifarsOutro(parent,lineId)` expects that full sentence in a single line. It uses the reference layout: sentence centre y390, lockup y550, URL y700. At scale .272, source lockup geometry is 2400×713 units, mark ~713 wide, gap44, wordmark1646 wide. The mark turns in on "at" and shifts left while the wordmark's feathered mask reveals on "Sifars"; both ride one mild inOut curve so the lockup stays centred. URL arrives last. No ring burst, logo sting or other SFX here.

Let the music's ongoing piano/pad ring cleanly into the tail hold. For the standard outro, picture and mix share the final 1.2s fade; when `film.outro_sunset` is enabled, `04-outro.js` and `mix.py` glide screen brightness and low-passed music volume down together over 3.5–5.5s starting right after `"Sifars."` (zero outro SFX, zero slow `scale: 1.02` text drift on the outro parent). A static overlay's first 8-bit opacity step can create a one-frame whole-screen dip: initialise a .004 fade during the outgoing type, then ramp from it. Inspect the encoded end rather than relying only on two stills.

## Bad vs. Good examples

- **Visual metaphor vs. HTML-ish badge pills & floating arrows**
  - **Bad:** Floating bordered uppercase status chips, dashed wireframe upload boxes, or floating curved SVG arrows cutting across a text heading.
  - **Good:** Native macOS surfaces with concentric radii, clean typographic hierarchy, visual metaphors (e.g. a light pulse traveling along a clean path), and in-place text morphs with subtle pulses strictly inside empty gutters between panes.
- **Shared-element Magic Move vs. pop-up card**
  - **Bad:** Fading in an unrelated floating summary card over the app when VO describes what's inside a dragged file.
  - **Good:** Morphing the exact dragged file pill into a native document viewer (its filename becoming the titlebar), highlighting the real lines as spoken, then folding back into the pill.
- **Drag entry/exit continuity**
  - **Bad:** Fading a dragged file + cursor into existence in the middle of the screen, then disappearing it on cancel.
  - **Good:** Entering from offscreen (e.g. bottom-right) while carrying the file, hovering over the target, and dragging a cancelled file back offscreen before the next action.
- **Resting text sharpness**
  - **Bad:** Slow `scale: 1 → 1.05` zoom creep, `rotationX/Y` resting tilt, or underdamped bouncing springs on a held document or outro (causes ~1.5px adjacent-frame text flicker).
  - **Good:** Critically damped `springCD()` settling to exact `scale: 1`, `rotationX/Y: 0`, and integer geometry with zero resting creep.
- **Subjective motion exploration**
  - **Bad:** Tweaking one rejected transition curve 4 times on full-film renders.
  - **Good:** Rendering 4–6 genuinely distinct 5–10s 480p concepts so the user picks the winning visual language in one round.
