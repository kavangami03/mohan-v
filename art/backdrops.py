"""Procedural skies: soft volumetric-looking cloud banks, dusk and a starry night. usage: python art/backdrops.py <out dir>"""

import sys
import cv2
import numpy as np

out = sys.argv[1]


def fbm(h, w, scale, seed, aspect=1.0, octaves=6):
    total, amp, norm = np.zeros((h, w), np.float32), 1.0, 0
    for i in range(octaves):
        s = max(1.5, scale / 2**i)
        r = np.random.default_rng(seed + i)
        n = r.standard_normal((int(h / (s * aspect)) + 3, int(w / s) + 3)).astype(np.float32)
        total += amp * cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)
        norm += amp
        amp *= 0.52
    return total / norm


def grad(h, w, stops):
    y = np.linspace(0, 1, h)
    cols = np.array([[int(c[i : i + 2], 16) for i in (5, 3, 1)] for _, c in stops], np.float32)
    pos = [p for p, _ in stops]
    g = np.stack([np.interp(y, pos, cols[:, k]) for k in range(3)], axis=1)
    return np.repeat(g[:, None, :], w, axis=1).astype(np.float32)


def clouds(base, seed, light, shadow, cover, strength, flat=0.34, soft=0):
    h, w = base.shape[:2]
    warp = fbm(h, w, 260, seed + 50) * 60
    d = fbm(h, w, 420, seed, aspect=flat)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = cv2.remap(d, xx + warp, yy + warp * 0.4, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    dens = np.clip((d - cover) * 3.2, 0, 1)
    dens = dens * dens * (3 - 2 * dens)
    if soft:  # hazy, out-of-focus edges
        dens = cv2.GaussianBlur(dens, (0, 0), soft)
    # light from below (low sun): compare density with the sample towards the sun
    lit = np.clip(0.5 + (d - cv2.GaussianBlur(np.roll(d, -18, axis=0), (0, 0), 14)) * 2.6, 0, 1)[..., None]
    col = np.array(shadow, np.float32) * (1 - lit) + np.array(light, np.float32) * lit
    a = (dens * strength)[..., None]
    return base * (1 - a) + col * a


def save(name, img, q=80):
    cv2.imwrite(f"{out}/{name}.webp", np.clip(img, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])


# calm dawn over the lake: soft enough for text to sit on
H, W = 1100, 1800
sky = grad(H, W, [(0, "#e2a596"), (0.3, "#f1c3a6"), (0.55, "#f9ddc0"), (0.8, "#fcecd6"), (1, "#fff5e6")])
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
glow = np.exp(-(((xx - W / 2) / 560) ** 2 + ((yy - H * 0.4) / 380) ** 2))[..., None]
sky = sky * (1 - glow * 0.55) + np.array([206, 238, 255], np.float32) * glow * 0.55
sky = clouds(sky, 3, (232, 244, 255), (196, 186, 230), 0.16, 0.34, soft=7)
sky = clouds(sky, 19, (240, 248, 255), (205, 196, 236), 0.24, 0.26, flat=0.18, soft=9)
sky = cv2.GaussianBlur(sky, (0, 0), 1.2)
save("sky-golden", sky)

# dusk over the desert
sky = grad(H, W, [(0, "#3a1038"), (0.25, "#7d1d42"), (0.5, "#c9423c"), (0.72, "#ee8240"), (1, "#fbc070")])
sky = clouds(sky, 41, (90, 150, 255), (60, 25, 85), 0.08, 0.7)
sky = clouds(sky, 60, (110, 180, 255), (70, 40, 120), 0.22, 0.45, flat=0.16)
save("sky-dusk", sky)

# night for the sangeet: milky way and real star magnitudes
H, W = 1200, 1800
sky = grad(H, W, [(0, "#050823"), (0.5, "#0d1240"), (1, "#2b2f74")])
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
axis = (xx * 0.42 + yy - H * 0.82) / 190
milk = np.exp(-(axis**2)) * np.clip(0.55 + fbm(H, W, 200, 5) * 1.3, 0, 1.4)
sky += milk[..., None] * np.array([92, 62, 70], np.float32)
r = np.random.default_rng(4)
layer = np.zeros((H, W, 3), np.float32)
for _ in range(1500):
    x, y = int(r.random() * W), int((r.random() ** 1.3) * H * 0.9)
    m = r.pareto(2.4) + 0.2
    tint = [(255, 235, 215), (225, 245, 255), (255, 255, 255)][r.integers(3)]
    cv2.circle(layer, (x, y), 1 if m < 2.2 else 2, tuple(float(min(255, c * min(1, 0.22 + m * 0.3))) for c in tint), -1, cv2.LINE_AA)
halo = cv2.GaussianBlur(layer, (0, 0), 3) * 1.6
save("sky-night", sky + layer + halo, 78)

# moon with maria and craters
S = 520
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
u, v = (xx - S / 2) / (S / 2 - 6), (yy - S / 2) / (S / 2 - 6)
rr = u * u + v * v
z = np.sqrt(np.clip(1 - rr, 0, 1))
alb = 0.86 + fbm(S, S, 170, 8) * 0.22 + fbm(S, S, 24, 22) * 0.06
hgt = fbm(S, S, 30, 33) * 5
for _ in range(70):
    cx, cy, cr = r.random() * S, r.random() * S, 4 + r.random() ** 3 * 30
    d = np.hypot(xx - cx, yy - cy) / cr
    hgt += np.where(d < 1.35, np.where(d < 1, (d * d - 1) * 4, (1.35 - d) * 5), 0)
gx, gy = cv2.Sobel(hgt, cv2.CV_32F, 1, 0) / 8, cv2.Sobel(hgt, cv2.CV_32F, 0, 1) / 8
lam = np.clip((u * -0.32 + v * -0.3 + z * 0.9) + (-gx * -0.5 - gy * -0.5) * 0.16, 0, 1.2)
img = (np.clip(alb * lam * 1.45 + 0.1, 0, 1.12)[..., None] * np.array([196, 232, 250], np.float32)).clip(0, 255)
a = np.clip((1 - np.sqrt(rr)) * (S / 2 - 6), 0, 1) * 255
cv2.imwrite(f"{out}/moon.webp", np.dstack([img, a]).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])

# handmade paper, seamless
P = 640
f = fbm(P, P, 5, 71, octaves=3) * 5 + fbm(P, P, 120, 75) * 5
fib = np.zeros((P, P), np.float32)
for _ in range(420):
    x, y, ang, ln = r.random() * P, r.random() * P, r.random() * 6.28, 8 + r.random() * 34
    pts = np.array([[x + np.cos(ang + t * 0.5) * ln * t, y + np.sin(ang + t * 0.5) * ln * t] for t in np.linspace(0, 1, 6)], np.int32)
    cv2.polylines(fib, [pts], False, float(r.choice([-9, 8])), 1, cv2.LINE_AA)
tex = f + cv2.GaussianBlur(fib, (0, 0), 0.6)
wrap = 80  # cross-fade the borders so it tiles
for ax in (0, 1):
    t = np.moveaxis(tex, ax, 0)
    w_ = np.linspace(0, 1, wrap)[:, None]
    t[:wrap] = t[:wrap] * w_ + t[-wrap:] * (1 - w_)
    tex = np.moveaxis(t[: P - wrap] if t.shape[0] == P else t, 0, ax)
col = np.array([221, 243, 253], np.float32) + tex[..., None] * np.array([1.15, 1.0, 0.9], np.float32)
save("paper", col, 74)
