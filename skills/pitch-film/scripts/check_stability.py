#!/usr/bin/env python3
"""Check consecutive-frame stability (subpixel text flicker / worker jitter) on an encoded video.
uv run --with numpy python check_stability.py video.mp4 --start 16.5 --dur 1.5
Flags held shots where adjacent frames jump unexpectedly (e.g. Chromium subpixel raster flicker or slow zoom boil).
"""
import argparse, json, subprocess, sys
from pathlib import Path
import numpy as np

def probe_size(path):
    out = subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0',
        '-show_entries', 'stream=width,height', '-of', 'json', str(path)
    ], text=True)
    s = json.loads(out)['streams'][0]
    return int(s['width']), int(s['height'])

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('video', type=Path)
    p.add_argument('--start', type=float, required=True, help='Start time in seconds (inside a held text shot)')
    p.add_argument('--dur', type=float, default=1.0, help='Duration in seconds to scan')
    p.add_argument('--threshold', type=float, default=0.35, help='Warn if mean adjacent-frame abs diff exceeds this')
    args = p.parse_args()
    w, h = probe_size(args.video)
    raw = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-ss', str(args.start), '-t', str(args.dur),
        '-i', str(args.video), '-f', 'rawvideo', '-pix_fmt', 'gray', '-'
    ])
    frame_bytes = w * h
    n = len(raw) // frame_bytes
    if n < 2:
        sys.exit('Need at least 2 decoded frames in the requested window')
    arr = np.frombuffer(raw[:n * frame_bytes], dtype=np.uint8).reshape(n, h, w).astype(np.float32)
    diffs = np.abs(arr[1:] - arr[:-1])
    per_frame_mean = diffs.mean(axis=(1, 2))
    changed_px = (diffs > 8).sum(axis=(1, 2))
    mean_d1 = float(per_frame_mean.mean())
    max_d1 = float(per_frame_mean.max())
    max_px = int(changed_px.max())
    print(f'{args.video.name} [{args.start:.2f}s..{args.start+args.dur:.2f}s] ({n} frames {w}x{h}): mean_d1={mean_d1:.4f}, max_d1={max_d1:.4f}, max_changed_px(>8)={max_px}')
    if mean_d1 > args.threshold:
        print(f'WARNING: mean_d1={mean_d1:.4f} > {args.threshold} — check for subpixel text boil, underdamped springs, or interleaved workers.')
        sys.exit(2)

if __name__ == '__main__':
    main()
