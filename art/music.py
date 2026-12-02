"""
Masters the background music: a real bansuri recording + a tuned tanpura drone + concert-hall reverb.
Source: "Indian Folk Classical Flute Music (1)" by MayankSingh33, Wikimedia Commons, CC BY-SA 4.0.
usage: python art/music.py <flute.wav> <out.wav>
"""

import subprocess
import sys
import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def tonic(x):
    """Finds the strongest pitch class near E and returns its exact frequency in the 4th octave"""
    n = 32768
    best = {}
    for i in range(0, len(x) - n, n // 2):
        sp = np.abs(np.fft.rfft(x[i : i + n] * np.hanning(n)))
        fq = np.fft.rfftfreq(n, 1 / SR)
        k = np.argmax(sp * ((fq > 250) & (fq < 1400)))
        if 1 <= k < len(sp) - 1:
            a, b, c = np.log(sp[k - 1 : k + 2] + 1e-12)
            f = (k + 0.5 * (a - c) / (a - 2 * b + c)) * SR / n
            midi = 69 + 12 * np.log2(f / 440)
            best.setdefault(round(midi) % 12, []).append(midi - round(midi))
    cents = {k: (len(v), float(np.median(v)) * 100) for k, v in best.items()}
    print("pitch classes (count, cents off):", {k: (c, round(o, 1)) for k, (c, o) in sorted(cents.items(), key=lambda t: -t[1][0])})
    off = cents.get(4, (0, 0))[1]
    return 440 * 2 ** ((64 + off / 100 - 69) / 12)


def string(freq, seconds, bright):
    """One tanpura string: harmonics that bloom one after another (the jivari shimmer)"""
    t = np.arange(int(SR * seconds)) / SR
    out = np.zeros_like(t)
    for h in range(1, 36):
        f = freq * h * np.sqrt(1 + 0.00006 * h * h)
        if f > 7000:
            break
        bloom = 1 - np.exp(-t * (9 - 0.12 * h))
        sweep = 0.55 + 0.45 * np.sin(2 * np.pi * (0.16 * t) + h * 0.55)
        decay = np.exp(-t * (0.42 + 0.028 * h))
        out += (h ** -(1.05 - 0.35 * bright)) * bloom * sweep * decay * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28))
    fade = int(SR * 0.4)
    out[-fade:] *= np.linspace(1, 0, fade)
    return out / np.max(np.abs(out))


def drone(sa, total):
    out = np.zeros((2, total))
    pa_low, sa_mid, sa_low = sa * 0.75, sa, sa / 2  # Pa, Sa, Sa, low Sa around the middle octave
    notes = [string(f, 7.5, b) for f, b in ((pa_low, 0.5), (sa_mid, 0.6), (sa_mid * 1.0012, 0.55), (sa_low, 0.8))]
    step, i, pos = 1.22, 0, 0.0
    while int(pos * SR) < total:
        s = notes[i % 4]
        a = int(pos * SR)
        b = min(total, a + len(s))
        pan = (0.36, 0.5, 0.62, 0.5)[i % 4]
        g = 0.9 + 0.1 * rng.random()
        out[0, a:b] += s[: b - a] * g * np.sqrt(1 - pan)
        out[1, a:b] += s[: b - a] * g * np.sqrt(pan)
        pos += step + (0.5 if i % 4 == 3 else 0) + rng.normal(0, 0.012)
        i += 1
    return out / np.max(np.abs(out))


def hall(seconds=3.0):
    n = int(SR * seconds)
    t = np.arange(n) / SR
    ir = rng.standard_normal((2, n)) * np.exp(-t * 2.3)
    # darker tail: smooth progressively
    k = np.exp(-np.arange(24) / 5.0)
    k /= k.sum()
    dark = np.vstack([np.convolve(ch, k, "same") for ch in ir])
    mix = np.clip(t / 0.9, 0, 1)
    ir = ir * (1 - mix) + dark * mix
    ir[:, : int(0.018 * SR)] = 0
    return ir / np.sqrt((ir**2).sum(axis=1, keepdims=True))


def convolve(x, ir):
    n = 1 << int(np.ceil(np.log2(len(x) + ir.shape[1])))
    fx = np.fft.rfft(x, n)
    return np.vstack([np.fft.irfft(fx * np.fft.rfft(ch, n), n)[: len(x)] for ch in ir])


def shelf_air(x):
    """gentle presence lift and rumble cut"""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    gain = 1 + 0.9 / (1 + np.exp(-(f - 2400) / 500)) - 0.25 * np.exp(-(((f - 420) / 180) ** 2))
    gain *= 1 / (1 + np.exp(-(f - 150) / 18)) * 1 / (1 + np.exp((f - 12500) / 600))
    return np.fft.irfft(X * gain, len(x))


flute = load(sys.argv[1])
sa = tonic(flute)
print("tonic Sa", round(sa, 2), "Hz")
intro, outro = 4.0, 4.0
total = len(flute) + int(SR * (intro + outro))
dry = np.zeros(total)
start = int(SR * intro)
clean = shelf_air(flute)
ramp = int(SR * 1.5)
clean[:ramp] *= np.linspace(0, 1, ramp)
clean[-ramp * 2 :] *= np.linspace(1, 0, ramp * 2)
dry[start : start + len(clean)] = clean
dry /= np.max(np.abs(dry))
wet = convolve(dry, hall())
wet /= np.max(np.abs(wet))
tan = drone(sa / 2, total)
tan_wet = convolve(tan.mean(axis=0), hall(2.2))
tan_wet /= np.max(np.abs(tan_wet))
mix = 0.62 * np.vstack([dry, dry]) + 0.34 * wet + 0.17 * tan + 0.06 * tan_wet
edge = int(SR * 2.5)
mix[:, :edge] *= np.sin(np.linspace(0, np.pi / 2, edge)) ** 2
mix[:, -edge:] *= np.sin(np.linspace(np.pi / 2, 0, edge)) ** 2
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.15) / np.tanh(1.15) * 0.89
pcm = (mix.T * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", sys.argv[2]], input=pcm, check=True)
