"""
Turns the flat drawings into lit, physical-looking reliefs (runs at build time, costs nothing in the browser).

usage: python art/relight.py <in.png> <out.png> <material> [scale]

For every picture: find the edges between painted shapes, inflate each shape from its edges (height map),
light it from the upper left (diffuse + specular + crease shadow), then add the grain of its material.
"""

import sys
import cv2
import numpy as np

MATERIALS = {
    #           bevel radii (px at 1000 wide), depth, specular, crease, grain, texture
    "stone": dict(radii=(2.5, 9), depth=1.15, spec=0.10, crease=0.30, grain=0.035, tex="stone"),
    "wood": dict(radii=(4, 15), depth=1.3, spec=0.20, crease=0.36, grain=0.03, tex="wood"),
    "figure": dict(radii=(5, 26), depth=1.0, spec=0.16, crease=0.26, grain=0.022, tex="cloth"),
    "flower": dict(radii=(3, 9), depth=1.25, spec=0.14, crease=0.34, grain=0.02, tex=None),
    "object": dict(radii=(5, 20), depth=1.15, spec=0.28, crease=0.30, grain=0.018, tex=None),
    "stone-soft": dict(radii=(2.5, 9), depth=0.95, spec=0.08, crease=0.24, grain=0.012, tex="stone-soft"),
    "haze": dict(radii=(16, 90), depth=0.45, spec=0.02, crease=0.07, grain=0.01, tex=None),
    "plate": dict(radii=(3, 12), depth=0.55, spec=0.12, crease=0.09, grain=0.006, tex=None),
    "land": dict(radii=(10, 60), depth=0.9, spec=0.03, crease=0.16, grain=0.05, tex="rock"),
    "sand": dict(radii=(16, 110), depth=0.8, spec=0.02, crease=0.06, grain=0.06, tex="sand"),
    "petal": dict(radii=(5, 22), depth=0.9, spec=0.10, crease=0.15, grain=0.015, tex=None),
    "paper": dict(radii=(3, 10), depth=0.6, spec=0.04, crease=0.16, grain=0.03, tex="paper"),
    "portrait": dict(radii=(2.2, 34), depth=0.85, spec=0.12, crease=0.20, grain=0.018, tex="cloth"),
    "brass": dict(radii=(3, 10), depth=1.2, spec=0.45, crease=0.28, grain=0.015, tex=None),
}


def noise(shape, scale, seed, aspect=1.0):
    h, w = shape
    r = np.random.default_rng(seed)
    n = r.standard_normal((max(2, int(h / (scale * aspect)) + 2), max(2, int(w / scale) + 2))).astype(np.float32)
    return cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC)


def fbm(shape, scale, seed, octaves=5, aspect=1.0):
    total, amp = np.zeros(shape, np.float32), 1.0
    for i in range(octaves):
        total += amp * noise(shape, max(1.0, scale / 2**i), seed + i, aspect)
        amp *= 0.5
    return total / 2


def normals(h):
    gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3) / 8
    gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3) / 8
    nz = np.ones_like(h)
    ln = np.sqrt(gx * gx + gy * gy + 1)
    return -gx / ln, -gy / ln, nz / ln


def relight(rgba, mat, k):
    m = MATERIALS[mat]
    a = rgba[..., 3].astype(np.float32) / 255
    bgr = rgba[..., :3].astype(np.float32) / 255
    h, w = a.shape
    # bleed colours under the transparent edge so shading never picks up black fringes
    mask = (a > 0.02).astype(np.uint8)
    filled = bgr.copy()
    if mask.min() == 0:
        blur_c = cv2.GaussianBlur(bgr * a[..., None], (0, 0), 6)
        blur_a = cv2.GaussianBlur(a, (0, 0), 6)[..., None]
        filled = np.where(mask[..., None] > 0, bgr, blur_c / np.maximum(blur_a, 1e-3))

    lab = cv2.cvtColor(filled, cv2.COLOR_BGR2LAB)
    g = np.zeros((h, w), np.float32)
    for c, weight in ((0, 1.0), (1, 1.2), (2, 1.2)):
        gx = cv2.Sobel(lab[..., c], cv2.CV_32F, 1, 0, ksize=3)
        gy = cv2.Sobel(lab[..., c], cv2.CV_32F, 0, 1, ksize=3)
        g = np.maximum(g, weight * np.hypot(gx, gy))
    edge = (cv2.GaussianBlur(g, (0, 0), max(0.6, 0.7 * k)) > (40 if mat == "portrait" else 24)).astype(np.uint8)
    edge |= ((cv2.morphologyEx(mask, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8))) > 0).astype(np.uint8)
    dist = cv2.distanceTransform(1 - edge, cv2.DIST_L2, 5).astype(np.float32)

    # inflate every shape: a quarter-circle bevel at two sizes
    height = np.zeros((h, w), np.float32)
    for i, r0 in enumerate(m["radii"]):
        r = max(1.2, r0 * k)
        t = np.clip(dist / r, 0, 1)
        height += r * np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1)) * (0.9 if i == 0 else 0.55)
    L = lab[..., 0] / 100
    height += (cv2.GaussianBlur(L, (0, 0), max(0.6, 1.2 * k)) - 0.5) * 2.2 * k  # light paint sits proud
    height = cv2.GaussianBlur(height, (0, 0), max(0.9, 1.9 * k)) * m["depth"]

    tex = np.zeros((h, w), np.float32)
    if m["tex"] == "stone":
        tex = fbm((h, w), 46 * k, 11) * 0.030 + fbm((h, w), 5 * k, 5, 2) * 0.022
        rough = fbm((h, w), 4 * k, 3, 2) * 0.3 * k
    elif m["tex"] == "stone-soft":
        tex = fbm((h, w), 60 * k, 11) * 0.014
    elif m["tex"] == "wood":
        grain = fbm((h, w), 5 * k, 21, 4, aspect=26)
        tex = grain * 0.075 + fbm((h, w), 120 * k, 8) * 0.05
        height += grain * 0.55 * k
    elif m["tex"] == "cloth":
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        weave = np.sin(xx * 2.2 / max(k, 0.5)) * np.sin(yy * 2.2 / max(k, 0.5))
        tex = weave * 0.012 + fbm((h, w), 60 * k, 31) * 0.03
    elif m["tex"] == "rock":
        rock = fbm((h, w), 80 * k, 41, 6)
        tex = rock * 0.05
        height += rock * 5 * k + fbm((h, w), 14 * k, 47, 4) * 1.1 * k
    elif m["tex"] == "sand":
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        warp = fbm((h, w), 150 * k, 81) * 26 * k
        ripple = np.sin((yy * 1.5 + xx * 0.16 + warp) / (3.6 * k))
        patch = np.clip(fbm((h, w), 190 * k, 85) + 0.35, 0, 1)
        height += ripple * patch * 0.42 * k + fbm((h, w), 120 * k, 88) * 7 * k
        tex = fbm((h, w), 240 * k, 91) * 0.05
    elif m["tex"] == "paper":
        tex = fbm((h, w), 3 * k, 61, 2) * 0.03 + fbm((h, w), 160 * k, 66) * 0.05

    hsv = cv2.cvtColor(filled, cv2.COLOR_BGR2HSV)
    gold = np.clip(1 - np.abs(hsv[..., 0] - 41) / 13, 0, 1) * np.clip((hsv[..., 1] - 0.3) / 0.3, 0, 1) * np.clip((hsv[..., 2] - 0.4) / 0.3, 0, 1)
    gold = cv2.GaussianBlur(gold, (0, 0), 1)
    if m["tex"] == "stone":
        height += rough * (1 - gold)  # polished metal stays smooth
    nx, ny, nz = normals(height)
    lx, ly, lz = -0.46, -0.62, 0.635
    flat = lz
    diff = nx * lx + ny * ly + nz * lz
    hx, hy, hz = lx, ly, lz + 1
    ln = np.sqrt(hx * hx + hy * hy + hz * hz)
    spec = np.clip(nx * hx / ln + ny * hy / ln + nz * hz / ln, 0, 1)

    shade = 1 + (diff - flat) * 0.95
    shade = np.where(shade > 1, 1 + (shade - 1) * 0.75, 1 + (shade - 1) * 1.1)
    crease = 1 - m["crease"] * np.exp(-dist / max(1.5, 4.2 * k))
    bounce = 1 - 0.10 * np.clip((np.arange(h, dtype=np.float32)[:, None] / h - 0.35), 0, 1)  # softer light low down
    lit = filled * (shade * crease * bounce)[..., None]

    # warm light, cool shadow
    warm = np.array([0.93, 1.0, 1.05], np.float32)
    cool = np.array([1.06, 0.98, 0.94], np.float32)
    t = np.clip((shade - 0.75) / 0.5, 0, 1)[..., None]
    lit *= warm * t + cool * (1 - t)

    base_spec = np.clip((spec - 0.955) / 0.045, 0, 1) ** 2
    facing = np.clip((diff - flat) * 2.6, 0, 1)
    lit += (base_spec * facing * m["spec"])[..., None] * np.array([0.82, 0.93, 1.0], np.float32)
    # metal: high contrast bands that follow the form
    band = 0.5 + 0.5 * np.sin((diff - flat) * 13 + 0.6)
    metal = filled * (0.62 + 0.62 * band)[..., None] + (np.clip((diff - flat) * 3.4, 0, 1) ** 2)[..., None] * np.array([0.42, 0.62, 0.72], np.float32)
    gm = (gold * 0.72)[..., None]
    lit = lit * (1 - gm) + metal * crease[..., None] * gm

    r = np.random.default_rng(99)
    fine = cv2.GaussianBlur(r.standard_normal((h, w)).astype(np.float32), (0, 0), 0.7)
    lit *= (1 + tex + fine * m["grain"])[..., None]

    # filmic shoulder, slightly richer blacks
    lit = np.clip(lit, 0, None)
    lit = lit * (1 + lit * 0.06) / (1 + lit * 0.10) * 1.03
    grey = lit.mean(axis=2, keepdims=True)
    lit = grey + (lit - grey) * 0.96
    out = np.dstack([np.clip(lit, 0, 1) * 255, a * 255]).round().astype(np.uint8)
    return out


if __name__ == "__main__":
    src, dst, material = sys.argv[1:4]
    img = cv2.imread(src, cv2.IMREAD_UNCHANGED)
    if img.shape[2] == 3:
        img = np.dstack([img, np.full(img.shape[:2], 255, np.uint8)])
    scale = float(sys.argv[4]) if len(sys.argv) > 4 else img.shape[1] / 1000
    tile = "tile" in sys.argv
    if tile:  # repeat-x borders: light three copies, keep the middle one, so the seams match
        img = np.hstack([img, img, img])
    h, w = img.shape[:2]
    # the input is drawn at twice the final size: shade large, shrink after, so bevels come out smooth
    out = relight(img, material, scale)
    pre = out.astype(np.float32)
    al = pre[..., 3:4] / 255
    pre[..., :3] *= al
    small = cv2.resize(pre, (w // 2, h // 2), interpolation=cv2.INTER_AREA)
    sa = small[..., 3:4] / 255
    small[..., :3] = np.where(sa > 0.003, small[..., :3] / np.maximum(sa, 0.003), small[..., :3])
    if tile:
        t = small.shape[1] // 3
        small = small[:, t : t * 2]
    cv2.imwrite(dst, np.clip(small, 0, 255).round().astype(np.uint8))
