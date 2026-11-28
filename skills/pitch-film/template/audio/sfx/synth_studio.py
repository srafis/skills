"""Free local MKBHD-style minimalist tech-film 48kHz stereo SFX synthesizer.
Warm, velvet, low-passed transitions (<500 Hz — zero harsh high-freq white-noise static),
pure warm Rhodes/sine risers (zero sawtooth buzz), muted Apple-tactile felt clicks, and clean sub bumps.
Run via:
  uv run --with numpy --with scipy python -I audio/sfx/synth_studio.py --list
  uv run --with numpy --with scipy python -I audio/sfx/synth_studio.py whoosh window
  uv run --with numpy --with scipy python -I audio/sfx/synth_studio.py --all
Never touches authentic app notifications (slack.mp3, outlook.mp3). Backs up replaced files to orig/.
"""
import argparse
import subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR = 48000
HERE = Path(__file__).resolve().parent
ORIG = HERE / 'orig'
rng = np.random.default_rng(42)

def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def sos_lp(f, o=2): return signal.butter(o, min(f, SR * 0.45), 'low', fs=SR, output='sos')
def sos_hp(f, o=2): return signal.butter(o, max(f, 15), 'high', fs=SR, output='sos')
def sos_bp(lo, hi, o=2): return signal.butter(o, [max(lo, 15), min(hi, SR * 0.45)], 'band', fs=SR, output='sos')
def filt(x, sos): return signal.sosfilt(sos, x, axis=0)
def sine(freq, d):
    n = int(d * SR)
    f = np.full(n, freq) if np.isscalar(freq) else freq[:n]
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def sweep_lp(x, cutoffs, q_order=2, block=256):
    y = np.zeros_like(x); zi = None
    for s in range(0, len(x), block):
        c = float(np.mean(cutoffs[s:s + block]))
        sos = sos_lp(c, q_order)
        if zi is None: zi = np.zeros((sos.shape[0], 2) + x.shape[1:])
        seg, zi = signal.sosfilt(sos, x[s:s + block], axis=0, zi=zi)
        y[s:s + block] = seg
    return y
def make_ir(rt60=0.85, pre=0.010, lp=3600, seed=5):
    r = np.random.default_rng(seed); n = int(rt60 * 1.2 * SR); t = np.arange(n) / SR
    ir = np.stack([r.standard_normal(n), r.standard_normal(n)], axis=1) * np.exp(-6.9 * t / rt60)[:, None]
    ir = filt(ir, sos_lp(lp, 1))
    ir = np.concatenate([np.zeros((int(pre * SR), 2)), ir])
    return ir / (np.sqrt(np.sum(ir ** 2)) + 1e-9)

IR_ROOM = make_ir(0.65, 0.008, 3400, 5)
IR_HALL = make_ir(1.6, 0.016, 2800, 7)
def reverb(x, ir, wet=0.22):
    if x.ndim == 1: x = np.stack([x, x], axis=1)
    y = np.stack([signal.fftconvolve(x[:, 0], ir[:, 0])[:len(x)], signal.fftconvolve(x[:, 1], ir[:, 1])[:len(x)]], axis=1)
    return x * (1 - wet) + y * wet

def save_mp3(name, audio, ceil=0.82):
    ORIG.mkdir(exist_ok=True)
    target = HERE / f'{name}.mp3'
    bak = ORIG / f'{name}.mp3'
    if target.exists() and not bak.exists():
        target.replace(bak)
    x = audio if audio.ndim == 2 else np.stack([audio, audio], axis=1)
    peak = np.max(np.abs(x)) + 1e-9
    x = (x / peak) * ceil
    nf = min(len(x), int(0.012 * SR))
    x[-nf:] *= np.linspace(1, 0, nf)[:, None]
    pcm = np.clip(x * 32767, -32768, 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '192k', str(target)], input=pcm, check=True)
    print(f'synthesized {name}.mp3 ({len(x)/SR:.2f}s)')

def mk_click():
    d = 0.11; t = tt(d)
    tap = filt(noise(d), sos_bp(700, 2200, 2)) * np.exp(-t / 0.0022) * 0.75
    body = np.sin(2 * np.pi * (120 + 50 * np.exp(-t / 0.007)) * t) * np.exp(-t / 0.020) * 0.80
    return tap + body

def mk_tick():
    d = 0.14; t = tt(d)
    wood = np.sin(2 * np.pi * 620 * t) * np.exp(-t / 0.018) * 0.55
    over = np.sin(2 * np.pi * 1240 * t) * np.exp(-t / 0.009) * 0.18
    th = np.sin(2 * np.pi * 145 * t) * np.exp(-t / 0.018) * 0.35
    return reverb((wood + over + th) * np.minimum(1, t / 0.002), IR_ROOM, 0.14)

def mk_drop():
    d = 0.24; t = tt(d)
    n = filt(noise(d) * np.exp(-t / 0.004), sos_bp(450, 950, 2)) * 4.5 * np.exp(-t / 0.028)
    low = sine(110 * (1 + 0.45 * np.exp(-t / 0.014)), d) * np.exp(-t / 0.055) * 0.78
    return reverb(n + low, IR_ROOM, 0.18)

def mk_pop():
    d = 0.34; t = tt(d)
    body = sine(220 * (1 + 0.65 * np.exp(-t / 0.012)), d) * np.exp(-t / 0.042) * 0.55
    low = sine(72 * (1 + 0.4 * np.exp(-t / 0.022)), d) * np.exp(-t / 0.11) * 0.85
    felt = filt(noise(d), sos_bp(600, 1800, 2)) * np.exp(-t / 0.004) * 0.28
    return reverb((body + low + felt) * np.minimum(1, t / 0.002), IR_ROOM, 0.20)

def mk_thud():
    d = 1.4; t = tt(d)
    f = 36.0 + 16.0 * np.exp(-t / 0.25)
    x = sine(f, d) * np.exp(-t / 0.52) + sine(f * 2.0, d) * np.exp(-t / 0.14) * 0.14
    thump = filt(noise(d), sos_lp(125, 2)) * np.exp(-t / 0.045) * 0.45
    x = filt((x + thump) * np.minimum(1, t / 0.006), sos_lp(180, 2))
    return reverb(x, IR_HALL, 0.14)

def mk_swell():
    d = 2.0; n = int(d * SR); t = np.arange(n) / SR; u = t / d
    def brown():
        b = filt(np.cumsum(noise(d)), sos_hp(32, 2))
        return b / (np.max(np.abs(b)) + 1e-9)
    air = np.stack([brown(), brown()], axis=1)
    air = sweep_lp(air, 95 + 520 * (u ** 1.9), q_order=2) * (u ** 2.2)[:, None] * 0.72
    pad = (sine(130.81, d) * 0.42 + sine(196.00, d) * 0.34 + sine(293.66, d) * 0.20 + sine(392.00, d) * 0.10)
    pad = sweep_lp(pad, 240 + 760 * (u ** 2.0), q_order=2) * (u ** 2.1) * 0.55
    y = air + np.stack([pad, pad], axis=1)
    y = reverb(y, IR_HALL, 0.32)
    nt = int(0.10 * SR)
    y[-nt:] *= np.linspace(1, 0, nt)[:, None] ** 1.5
    return y

def mk_whoosh(d=0.46, f0=95, f1=480, f2=110, peak=0.44):
    n = int(d * SR); t = np.arange(n) / SR; u = t / d
    cut = np.where(u < peak, f0 + (f1 - f0) * np.sin((u / peak) * np.pi / 2), f2 + (f1 - f2) * np.exp(-(u - peak) / 0.22))
    def brown():
        b = filt(np.cumsum(noise(d)), sos_hp(38, 2))
        return b / (np.max(np.abs(b)) + 1e-9)
    x = np.stack([brown(), brown()], axis=1)
    y = sweep_lp(x, cut, q_order=3)
    env = np.sin(np.pi * np.clip(u, 0, 1)) ** 1.45
    body = sine(95 + 45 * np.sin(np.pi * u), d) * env * 0.14
    y = y * env[:, None] + np.stack([body, body], axis=1)
    pan = np.linspace(-0.28, 0.28, n); ang = (pan + 1) * np.pi / 4
    y[:, 0] *= np.cos(ang) * 1.3; y[:, 1] *= np.sin(ang) * 1.3
    return reverb(y, IR_ROOM, 0.16)

def mk_window():
    return mk_whoosh(d=0.34, f0=100, f1=420, f2=110, peak=0.40)

def mk_find():
    d = 1.15; t = tt(d)
    def rhodes(fc, tau):
        return (np.sin(2 * np.pi * fc * t) + 0.12 * np.sin(2 * np.pi * fc * 2 * t) * np.exp(-t / 0.08)) * np.exp(-t / tau) * np.minimum(1, t / 0.005)
    x = rhodes(523.25, 0.45) * 0.62 + rhodes(783.99, 0.38) * 0.44 + rhodes(1174.66, 0.24) * 0.16
    return reverb(x, IR_HALL, 0.34)

def mk_scan():
    d = 0.85; t = tt(d)
    y = np.zeros(len(t))
    for k, freq in enumerate([523.25, 659.25, 783.99, 1046.5]):
        st = int(k * 0.12 * SR)
        seg_d = d - k * 0.12
        if seg_d <= 0.05: continue
        st_t = tt(seg_d)
        ping = np.sin(2 * np.pi * freq * st_t) * np.exp(-st_t / 0.085) * np.minimum(1, st_t / 0.004) * 0.30
        y[st:st + len(ping)] += ping
    return reverb(y, IR_ROOM, 0.28)

GENERATORS = {
    'click': (mk_click, 0.82),
    'tick': (mk_tick, 0.82),
    'drop': (mk_drop, 0.82),
    'pop': (mk_pop, 0.82),
    'thud': (mk_thud, 0.82),
    'swell': (mk_swell, 0.82),
    'whoosh': (mk_whoosh, 0.72),
    'window': (mk_window, 0.68),
    'find': (mk_find, 0.82),
    'scan': (mk_scan, 0.82),
}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('names', nargs='*', help='SFX ids to synthesize')
    p.add_argument('--all', action='store_true', help='Synthesize all studio SFX')
    p.add_argument('--list', action='store_true', help='List available SFX ids')
    args = p.parse_args()
    if args.list or (not args.all and not args.names):
        print('Available studio SFX:', ', '.join(GENERATORS))
        return
    wanted = list(GENERATORS) if args.all else args.names
    bad = [n for n in wanted if n not in GENERATORS]
    if bad: p.error(f'Unknown SFX id(s): {", ".join(bad)}')
    for name in wanted:
        fn, ceil = GENERATORS[name]
        save_mp3(name, fn(), ceil=ceil)

if __name__ == '__main__':
    main()
