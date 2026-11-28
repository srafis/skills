# Render, encode and two-machine split

All design coordinates are 1920×1080. Final captures and final encode are **3840×2160**. The Retina Mac review looked soft at 1080p; do not supersample and then downscale the delivered film. DSF=1 is for stills/general 1080p previews, not the final. Show a cheap preview before a new 4K picture render; 480p or just the changed scene is appropriate when the user asks to compare audio/timing. Do not start 4K speculatively while waiting for approval.

## Local setup and modes

From the new project's `video/`:

```bash
npm install
node build.mjs
DSF=1 node render.mjs stills 1 3
DSF=1 node render.mjs meta
node render.mjs bench 1 3
DSF=2 node render.mjs frames 4
```

`npm install` installs the pinned packages and Chromium headless shell via postinstall. If browser system libraries are missing on Linux, use `npx playwright install-deps chromium` as appropriate for that machine. Node 20+ is required. An installed `CHROME_PATH` may override the browser, but keep the same reviewed Chrome build on both machines.

The renderer starts its own loopback static server and closes it and all browsers when done; do not launch a separate dev server for rendering. It uses one headless Chrome browser/compositor per worker assigned to **contiguous frame chunks** (`[f0, f1)` per worker, not interleaved `f += workers`). Contiguous chunks prevent adjacent frames from jumping between different Chromium subpixel raster caches (which caused visible 1.5px text flicker on held shots). Each 60fps output frame gets three sample JPEGs at `f/60 + (k-1)/180`, clamped at 0, k=0..2. Capture quality is 92. `__seek()` is the only frame clock.

Modes:

- `stills <t...>`: PNG snapshots at explicit seconds in `video/stills/`; choose DSF=1 for fast review. The supplied command needs no voice/audio generation.
- `meta`: regenerate `sfx.json`, `sched.json` and `meta.json`; no film frames. Mix invokes this after building on every run.
- `bench <t...>`: seek+screenshot timing in ms/sample. Compare typical UI, glow, transition and text shots before choosing workers or split share.
- `frames <workers> [a0 a1]`: seconds. A full render clears its frame directory; a partial render preserves other frames and creates the directory if missing. **This starter uses a half-open interval [a0,a1)**, unlike the inclusive endpoint in the original renderer.

`meta.json` records duration, fps 60, sub 3, DSF/dimensions, output-frame count `ceil(END*60)` and a fingerprint of main/style/timeline/film. `sched.json` contains every registered shot's S/A/E times, not only a whole-film sentinel. Global JPEG names are `s000000.jpg`, `s000001.jpg`…: output frame f owns samples 3f..3f+2. Never renumber a partial range to zero.

## Per-change still review

After a change, unless the user waived verification:

```bash
node build.mjs
DSF=1 node render.mjs meta
python /path/to/pitch-film/scripts/qa_times.py .. | xargs env DSF=1 node render.mjs stills
uv run --with pillow python /path/to/pitch-film/scripts/contact_sheet.py stills --out review
```

Actually open every contact sheet and suspicious full-size PNG. Include transition points ±1/60s and ±.1s; sample first .1/.3/.5s, each line, every scene and every 2–3s. Motion blur defects need short encoded sequences or final-film playback, not just independent stills. Clean stale stills in the **new project only** when a changed schedule would leave unrelated old files on the sheet.

## Encode

Use the helper from any directory:

```bash
python /path/to/pitch-film/scripts/encode.py /path/to/project /path/to/project/final.mp4
```

It checks every expected subsample exists and the first image is 4K. `--allow-preview` permits 1080p only for an explicitly requested preview. Partial output-frame ranges use `--start-frame F0 --end-frame F1` with F1 exclusive; global input `-start_number` is3×F0. `--silent` creates matched video-only split pieces. `--dry-run` prints a command without accessing frames.

Equivalent full-film command, run from `video/` after DSF=2 capture:

```bash
ffmpeg -framerate 180 -i frames/s%06d.jpg -i ../audio/mix.wav \
  -vf "tmix=frames=3,select='eq(mod(n\,3)\,2)',setpts=N/(60*TB),format=yuv420p,sidedata=mode=delete:type=ICC_PROFILE,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709" \
  -r 60 -c:v libx264 -preset slow -crf 17 -tag:v avc1 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -movflags +faststart -c:a aac -b:a 256k ../final.mp4
```

CRF16–18 is the quality range. The helper also requests a BT.709 RGB→YUV matrix without changing width/height. It removes inherited screenshot ICC side data and sets frame colour parameters explicitly; newer ffmpeg builds can otherwise omit the BT.709 primaries/transfer tags despite output flags. Keep full frame dimensions; no `scale=1920:1080`. `tmix` is a rolling three-frame average; selecting each group's **third** sample gives one centred exposure per output frame. Reset PTS to 60fps. `-framerate180` is the sample input rate, not the delivered frame rate.

Check output with ffprobe:3840×2160, 60fps,yuv420p,H.264/avc1,BT.709,AAC256k, expected video-frame count and matching audio length. Total picture duration rounds up to a frame; a few milliseconds difference from exact audio duration is normal, a missing logo tail is not. Avoid `-shortest` as a fix for mismatched tails.

## M4 Mac + Linux split

Use only the machines authorized by the current request. When the request does not authorize the Mac, do not connect to or benchmark it. The user’s M4 Mac (`ssh mac`, over Tailscale) was ~1.6× faster on an earlier film, not a permanent guarantee. Start around60% Mac /40% Linux, but benchmark the current film. Do not assume all glow/UI scenes cost the same. Do not render to a small `/tmp` tmpfs; use a disk-backed project path with enough space on each machine.

Bundled helper:

```bash
python /path/to/pitch-film/scripts/split_render.py /path/to/project final.mp4 --split-sec 35.0
python /path/to/pitch-film/scripts/split_render.py /path/to/project final.mp4 --split-sec 35.0 --run
```

Default is a plan, no SSH. When both Linux and Mac are authorized, split in parallel rather than putting 100% on one machine (~2× faster). Pass `--split-sec` on a **clean dark scene-transition frame** (e.g. Act 1 → Act 2 cut) so even slight OS font-metric differences cannot create a mid-scene jump, and still bundle all CSS fonts via local `@font-face`. `--run` copies an allowlist of video source/assets/config plus the encoder, starts Mac and local jobs, encodes video-only halves, downloads the Mac piece, concatenates with the **concat demuxer**, and muxes the local final mix. No secrets, audio tracks, node_modules, frames or stills cross SSH. The remote directory defaults to `pitch-film-render`; choose a separate one per concurrent film. Review the plan and host/disk capacity first. A failing SSH connection can leave a remote render running; inspect that job before restarting it.

The remote shell needs:

```bash
export PATH=/opt/homebrew/bin:$PATH
npm install
npx playwright install chromium-headless-shell
```

Do not `tar -h` node_modules through SSH. It is huge, can follow links into unexpected trees, and mixes Linux/Mac binaries. Install native dependencies on the Mac. Keep identical package versions, assets, source, timing and Chrome build; compare a shared still to check font/render parity. **Never rely on OS-installed system fonts (such as `SF Mono`, `Menlo`, `Georgia`, or system sans/serif) in a cross-OS split render:** a Mac vs Linux split produced a visible `SF Mono` vs Linux monospace width jump right at the seam frame. Either bundle **every** font used in CSS via local `@font-face` in `video/assets/fonts/`, or render 100% of the film on one machine (e.g. M4 Mac when authorized).

Let N=`ceil(END*60)` and S=`round(.6*N)`. Mac owns output frames `[0,S)`, Linux `[S,N)`. Split time is exactly S/60. Mac samples 0..3S-1; Linux starts 3S. Render partial ranges in **seconds**, encode ranges in **output frames**, and pass `-start_number 3S` for Linux's JPEG sequence. Do not use S as the input JPEG start number. Do not overlap or skip the seam.

Both pieces use identical codec/pixel format/fps/colour/CRF settings and reset timestamps. Concatenate video-only pieces with `-f concat -safe 0 -c copy`, then mux one continuous audio track. Confirm exactly N video frames and inspect seam−1frame, seam, seam+1frame and normal-speed playback. Never concatenate file bytes with `cat`.

## Audio-only changes and operations

When the picture is unchanged, rebuild metadata/mix then remux:

```bash
ffmpeg -i final.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 256k -movflags +faststart final-new-audio.mp4
```

No picture rerender or remote machine is needed. Recheck duration/tail and the replaced audio; when practical, hash the copied video stream to confirm its identity. Keep the original deliverable. Do not add `-shortest` reflexively: it can shave an otherwise intact audio tail. An approved short audio preview is enough to finalize this remux. If narration timing changed, it is no longer audio-only: word-anchored picture and music must be retimed.

Avoid `pgrep` with a search string appearing in your own command line; it matched the waiting command and deadlocked queued jobs. Track PIDs/job handles directly. Wait for the known render process and fail on nonzero status. Do not kill unrelated Chrome/node processes.

Watch free disk and `/tmp` space. Headless Chrome crashes when tmpfs fills; more workers can make it worse. Use the renderer's normal cleanup, keep worker counts reasonable, and remove only your project's obsolete frames/temp data after preserving the needed deliverable.
