"""Makes the volcano's three pictures from mathematics: no photos, no licences. Every one repeats without a seam.
Run: v/bin/python build-textures.py <out-folder>
rock.webp: colour of the stone.  bumps.webp: red/green = which way the surface leans, blue = 1 in deep cracks (lava shows there).
flow.webp: red = soft clouds, green = edges of plates, blue = fine grain; the lava, smoke and heat are made from it."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
OUT, N = sys.argv[1], 1024
rng = np.random.default_rng(11)
Y, X = np.mgrid[0:N, 0:N] / N

def fbm(n, start, octaves, gain=.5, seed=0, ridge=False):
    r = np.random.default_rng(seed); out = np.zeros((n, n)); a = 1; fx = np.fft.fftfreq(n) * n; k = np.hypot(*np.meshgrid(fx, fx)); s = 0
    for o in range(octaves):
        f = start * 2 ** o; w = np.fft.ifft2(np.fft.fft2(r.standard_normal((n, n))) * np.exp(-((k - f) / (f * .45)) ** 2)).real; w /= w.std()
        out += a * (1 - np.abs(w) if ridge else w); s += a; a *= gain
    return out / s
def cells(count, seed, warp=None, n=N, stretch=1):
    r = np.random.default_rng(seed); p = r.random((count, 2)); t = np.concatenate([p + (i, j) for i in (-1, 0, 1) for j in (-1, 0, 1)])
    g = np.stack([Y if n == N else np.mgrid[0:n, 0:n][0] / n, X if n == N else np.mgrid[0:n, 0:n][1] / n], -1)
    if warp is not None: g = g + warp
    d, i = cKDTree(t * (1, stretch)).query(g.reshape(-1, 2) * (1, stretch), k=2)
    return (d[:, 1] - d[:, 0]).reshape(n, n) * np.sqrt(count), (i[:, 0] % count).reshape(n, n)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

warp = np.stack([fbm(N, 4, 4, seed=1), fbm(N, 4, 4, seed=2)], -1) * .018
e1, id1 = cells(26, 3, warp); e2, id2 = cells(190, 4, warp * .8)
lvl = np.random.default_rng(5).random(500)
big, rough, fine = fbm(N, 3, 5, .55, 6), fbm(N, 14, 5, .6, 7), fbm(N, 90, 3, .7, 8)
ridges = fbm(N, 6, 5, .5, 9, True)
crack = np.maximum(ss(.16, .015, e1) * ss(-1.1, .2, big), .55 * ss(.13, .0, e2) * ss(.1, .9, rough + big * .4))
h = .55 * lvl[id1] + .25 * lvl[id2 + 100] + .30 * big + .34 * ridges + .13 * rough + .035 * fine - .75 * crack
h = gaussian_filter(h, .7, mode="wrap")
gy, gx = (np.roll(h, -1, 0) - np.roll(h, 1, 0)), (np.roll(h, -1, 1) - np.roll(h, 1, 1))
nrm = np.stack([-gx * 7.5, gy * 7.5, np.ones_like(h)], -1); nrm /= np.linalg.norm(nrm, axis=-1, keepdims=True)
cav = np.clip((h - gaussian_filter(h, 14, mode="wrap")) * 1.5 + .55, 0, 1) * .6 + np.clip((h - gaussian_filter(h, 50, mode="wrap")) * .8 + .5, 0, 1) * .4
a, b, c, d = (np.array(v) / 255 for v in ((58, 46, 50), (128, 104, 98), (176, 148, 130), (120, 74, 56)))
t = np.clip(cav * .9 + .10 * rough + .05 * fine, 0, 1)[..., None]
col = np.where(t < .5, a + (b - a) * t * 2, b + (c - b) * (t * 2 - 1)); rust = (ss(.2, 1.5, fbm(N, 5, 4, .55, 12)) * .55)[..., None]
col = col * (1 - rust) + col * d / .42 * rust; col *= (.9 + .2 * lvl[id2 + 200])[..., None]; col *= (1 - .62 * crack)[..., None]
Image.fromarray((np.clip(col, 0, 1) * 255).astype("u1")).save(f"{OUT}/rock.webp", quality=80, method=6)
Image.fromarray(np.stack([(nrm[..., 0] * .5 + .5), (nrm[..., 1] * .5 + .5), np.clip(crack * 1.15, 0, 1)], -1).__mul__(255).astype("u1")).save(f"{OUT}/bumps.webp", quality=84, method=6)

M = 512; w2 = np.stack([fbm(M, 3, 4, seed=21), fbm(M, 3, 4, seed=22)], -1) * .03
e, _ = cells(30, 23, w2, M); eb, _ = cells(130, 24, w2, M)
soft = fbm(M, 3, 6, .55, 25); n1 = lambda x: (x - x.min()) / (x.max() - x.min())
Image.fromarray((np.stack([n1(soft), np.clip(np.minimum(e * 1.1, .25 + eb * .9), 0, 1), n1(fbm(M, 24, 4, .6, 26))], -1) * 255).astype("u1")).save(f"{OUT}/flow.webp", quality=88, method=6)
