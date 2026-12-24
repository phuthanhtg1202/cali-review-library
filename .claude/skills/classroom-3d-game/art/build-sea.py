"""Sculpts the sea of Deep Dive: the Gulper (monster.glb), the giant clam (clam.glb), corals (coral.glb) and small fish (fish.glb).
Run:  v/bin/python build-sea.py <out-folder> monster|clam|coral|fish      (they share nothing: run them at the same time)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sculpt import *
OUT, WHAT = sys.argv[1], sys.argv[2]

# ---- the Gulper: a deep-sea fish that is mostly mouth, with an underbite and a lamp on its head
LIP = -.30                                                                     # height of the mouth line
def monster():
    violet, night, belly, lip, gum, red, cream, glow = (hexc(h) for h in ("#5a3fb0", "#1d1552", "#a98be0", "#d1569c", "#c2436a", "#5e0f2c", "#fff3d6", "#5ff2ff"))
    hinge = V(0, LIP - .02, -.35)
    warts = lambda p: .035 * ss(.55, .8, noise(p, 3.1, 5)) + .012 * noise(p, 9, 6)
    def hull(p):
        q = mirror(p)
        d = blend(.45, ell(p, (0, .15, -.15), (1.78, 1.42, 1.75)), ell(p, (0, .15, -1.7), (1.05, .95, 1.35)), cone(p, (0, .15, -2.2), (0, .22, -3.3), .55, .24))
        d = blend(.28, d, ell(q, (.92, 1.02, .78), (.56, .52, .55)))                                        # where the eyes sit
        return smin(d, ell(p, (0, .55, 1.25), (1.35, .55, .6)), .3)                                           # upper lip, pushed forward
    def body(p):
        d = hull(p) - warts(p)
        q = mirror(p); jawzone = smax(p[:, 1] - LIP - .05 * np.cos(q[:, 0] * 2.2), -(p[:, 2] + .55 - .35 * q[:, 0]), .12)                      # everything below the mouth line, in front of the cheeks
        d = smax(d, -jawzone, .10); d = smax(d, -ell(p, (0, LIP - .05, .75), (1.38, .78, 1.75)), .10)               # the mouth
        ridge = np.min([cone(p, (0, 1.30 - .13 * i, -.35 - .42 * i), (0, 1.85 - .16 * i, -.75 - .46 * i), .13, .03) for i in range(4)], axis=0)
        return smin(d, ridge, .10)
    def skin(p, n, d=None):
        k = noise(p, 1.7, 2) * .6 + noise(p, 4.2, 3) * .4; up = ss(-.5, .9, n[:, 1])
        c = mix(mix(belly, violet, ss(-.9, .15, p[:, 1] + .35 * (k - .5))), night, ss(.35, 1.25, p[:, 1] + .5 * (k - .5)) * .85 * up + ss(-1.4, -3, p[:, 2]) * .5)
        c = c * (.72 + .5 * k)[:, None]; return c
    side = [V(1.62 - .1 * i, .35 - .06 * i + .1 * (i % 2), -.3 - .48 * i) for i in range(6)] + [V(1.3, .95, -.2), V(1.15, 1.0, -.75), V(.8, .95, -1.5), V(1.45, -.1, -1.0)]
    def spots(p): q = mirror(p); return ss(1.15, .75, np.min([norm((q - s)[:, 1:]) / (.15 - .008 * i) for i, s in enumerate(side)], axis=0))
    def paint_body(p, n):
        c = skin(p, n); inner = ss(.05, -.10, ell(p, (0, LIP - .05, .75), (1.45, .84, 1.80))); edge = ss(.16, .02, np.abs(p[:, 1] - LIP - .10)) * ss(.2, .6, p[:, 2]) * ss(.0, .1, hull(p) + .14)
        c = mix(c, lip, edge * .75); c = mix(c, mix(gum, red, ss(1.4, .2, p[:, 2])), inner); s = spots(p) * (1 - inner) * ss(.5, .8, np.abs(p[:, 0])); return mix(c, glow, s), s, .35 + .3 * inner
    def jaw(p):
        out = blend(.2, ell(p, (0, LIP + .0, .52), (1.80, 1.12, 1.80)), ell(p, (0, LIP - .18, 1.75), (1.05, .42, .55))) - warts(p) * .7
        d = smax(out, p[:, 1] - LIP - .02 + .06 * np.cos(p[:, 0] * 2.4), .14); d = smax(d, -ell(p, (0, LIP + .12, .55), (1.45, .92, 1.62)), .09)
        d = smax(d, -(p[:, 2] + .62), .1); return d
    def paint_jaw(p, n):
        c = mix(skin(p, n), belly * .85, ss(-.4, -1.2, p[:, 1]) * .5); inner = ss(.07, -.08, ell(p, (0, LIP + .12, .55), (1.50, .97, 1.67))); edge = ss(.20, .03, np.abs(p[:, 1] - LIP + .02)) * (1 - inner)
        return mix(mix(c, lip, edge * .8), mix(gum, red, ss(1.5, .3, p[:, 2])), inner), 0, .35 + .3 * inner
    def tongue(p): return blend(.12, ell(p, (0, LIP - .56, .75), (.62, .20, .85)), ell(mirror(p), (.28, LIP - .50, 1.25), (.36, .18, .38))) + .05 * np.exp(-(p[:, 0] / .06) ** 2)
    # teeth: blunt, uneven, cream; the lower ones stand in front of the upper lip
    rng = np.random.default_rng(4); low, high = [], []
    for i, a in enumerate(np.linspace(-1.12, 1.12, 9)): x, z = np.sin(a) * 1.50, .55 + np.cos(a) * 1.55; h = (.52 if i % 2 == 0 else .34) * (.85 + .3 * rng.random()); low.append((V(x, LIP - .25, z), V(x * 1.02, LIP + h, z + .06), .20 if i % 2 == 0 else .16))
    for i, a in enumerate(np.linspace(-.98, .98, 8)): x, z = np.sin(a) * 1.34, .35 + np.cos(a) * 1.28; h = (.42 if i % 3 else .30) * (.85 + .3 * rng.random()); high.append((V(x, LIP + .56, z - .04), V(x * .97, LIP - h, z + .02), .19))
    rows = lambda T: lambda p: np.min([cone(p, a, b, r, r * .22) for a, b, r in T], axis=0)
    paint_teeth = lambda p, n: (np.tile(cream, (len(p), 1)) * (.86 + .2 * noise(p, 6, 8))[:, None], 0, .85)
    throat = lambda p: ell(p, (0, LIP - .08, -.35), (1.42, .86, 1.05)); paint_throat = lambda p, n: (mix(red, red * .25, ss(.1, .7, p[:, 2] * 1.0)) , 0, .5)
    B = [part("body", body, paint_body, (-2.1, -1.5, -3.8), (2.1, 2.2, 2.2), .05, 11000, shade=lambda p: np.minimum(body(p), 9), reach=.5), part("t", rows(high), paint_teeth, (-1.7, LIP - .7, .2), (1.7, LIP + .5, 2.0), .03, 900), part("g", throat, paint_throat, (-1.6, -1.4, -1.6), (1.6, .8, .9), .08, 500)]
    J = [part("jaw", jaw, paint_jaw, (-2.0, -1.8, -.9), (2.0, .2, 2.7), .045, 5200, pivot=hinge, reach=.5), part("t2", rows(low), paint_teeth, (-1.9, LIP - .5, .4), (1.9, LIP + .8, 2.5), .03, 1100), part("tongue", tongue, lambda p, n: (np.tile(hexc("#e8648c"), (len(p), 1)), 0, .7), (-.8, -1.4, -.3), (.8, .2, 1.9), .04, 700)]
    S0 = [V(0, 1.38, .55), V(0, 2.02, .72), V(0, 2.36, 1.25), V(0, 2.28, 1.86), V(0, 2.05, 2.16)]
    from scipy.interpolate import make_interp_spline
    stalk = list(make_interp_spline(np.linspace(0, 1, len(S0)), np.array(S0), k=2)(np.linspace(0, 1, 13)))
    L = part("lure", lambda p: bend(p, stalk, list(np.interp(np.linspace(0, 1, 13), [0, .15, .5, 1], [.15, .09, .06, .045]))), lambda p, n: (mix(violet, night, .3) + np.zeros((len(p), 3)), 0, .4), (-.3, 1.1, .3), (.3, 2.6, 2.4), .025, 500, pivot=stalk[0])
    U = part("bulb", lambda p: smin(ell(p, (0, 1.86, 2.28), (.23, .27, .23)), cone(p, (0, 1.86, 2.28), (0, 1.52, 2.34), .07, .02), .08), lambda p, n: (np.tile(hexc("#d8ff8a"), (len(p), 1)), 1, 1), (-.4, 1.3, 1.9), (.4, 2.3, 2.7), .025, 400, pivot=stalk[-1])
    def fan(c, d, u, size, n, a0, a1, thick=.05):
        """a fin: a thin fan with rays; c root, d direction, u the other direction in its plane"""
        c, d, u = V(*c), V(*d) / np.linalg.norm(d), V(*u) / np.linalg.norm(u); w = np.cross(d, u)
        def f(p):
            q = p - c; x, y, z = q @ d, q @ u, q @ w; r = np.hypot(x, y); a = np.arctan2(y, x); t = (a - a0) / (a1 - a0); wave = np.cos(t * n * 2 * np.pi)
            return np.maximum(np.maximum(np.abs(z) - thick * (1 + .45 * wave) * (1.25 - .75 * r / size), r - size * (.90 + .10 * wave) * (1 - .25 * (2 * t - 1) ** 2)), np.maximum(a0 - a, a - a1) * r * .8) - .015
        return f
    pf = lambda p, n: (mix(violet, lip, ss(.3, 1.25, norm(p - V(1.5, -.25, -.45)))) * (.8 + .4 * noise(p, 5, 1))[:, None], 0, .3)
    F = part("finL", fan((1.50, -.25, -.45), (.82, -.12, -.55), (.1, 1, .05), 1.75, 6, -.85, .95), pf, (1.2, -2.0, -2.2), (3.3, 1.6, .5), .035, 1100, pivot=(1.55, -.25, -.5))
    pt = lambda p, n: (mix(violet, lip, ss(-3.4, -4.6, p[:, 2])) * (.8 + .4 * noise(p, 5, 1))[:, None], 0, .3)
    T = part("tail", lambda p: smin(fan((0, .22, -3.05), (0, .0, -1), (0, 1, 0), 1.55, 6, -.95, .95, .06)(p), ell(p, (0, .22, -3.2), (.2, .3, .3)), .1), pt, (-.5, -1.5, -4.8), (.5, 1.9, -2.8), .035, 1200, pivot=(0, .2, -2.9))
    R = {**F, "name": "finR", "v": F["v"] * V(-1, 1, 1), "n": F["n"] * V(-1, 1, 1), "f": F["f"][:, ::-1], "pivot": F["pivot"] * V(-1, 1, 1)}
    save(f"{OUT}/monster.glb", [join("body", *B), join("jaw", *J), L, U, F, R, T], dict(jaw="body", lure="body", bulb="lure", finL="body", finR="body", tail="body"), eye=dict(x=.94, y=1.14, z=1.12, r=.40, iris="#ffb300"), skin="#4a35a0")

# ---- the giant clam: two fluted shells and a soft glowing mantle; the upper shell opens at the back
def clam():
    H = V(0, 0, -.52); wave = lambda p: .105 * np.cos(np.arctan2(p[:, 0], p[:, 2] + .62) * 8.5) * ss(.35, 1.15, np.hypot(p[:, 0], p[:, 2] + .55))
    ribs = lambda p: .035 * np.cos(np.arctan2(p[:, 0], p[:, 2] + .62) * 17) * ss(.2, .8, np.hypot(p[:, 0], p[:, 2] + .55)) + .008 * np.sin(np.hypot(p[:, 0], p[:, 2] + .5) * 42)
    def shell(sign):
        def f(p):
            q = p - np.c_[np.zeros(len(p)), wave(p), np.zeros(len(p))]; d = ell(q, (0, 0, 0), (.88, .52, .66)) - ribs(p); d = smax(d, -sign * q[:, 1] + .012, .03); return smax(d, -ell(q, (0, 0, .02), (.76, .40, .55)), .03)
        return f
    a, b, inside = hexc("#f3dcc0"), hexc("#c77f9c"), hexc("#f7eefc")
    def paint(p, n):
        r = np.hypot(p[:, 0], p[:, 2] + .5); c = mix(b, a, ss(.2, 1.0, r + .1 * np.sin(r * 30))) * (.8 + .35 * noise(p, 9, 3))[:, None]; i = ss(.03, -.03, ell(p - np.c_[np.zeros(len(p)), wave(p), np.zeros(len(p))], (0, 0, .02), (.79, .43, .58)))
        c = mix(c, hexc("#4e8f4a"), ss(.62, .8, noise(p, 5, 9)) * .55 * (1 - i)); return mix(c, inside, i), 0, .2 + .6 * i
    lower, upper = part("lower", shell(-1), paint, (-1.1, -.75, -.85), (1.1, .35, .95), .02, 1900), part("upper", shell(1), paint, (-1.1, -.35, -.85), (1.1, .75, .95), .02, 1900, pivot=H)
    def flesh(p): q = p - np.c_[np.zeros(len(p)), wave(p) * .8 + .03 * np.sin(np.arctan2(p[:, 0], p[:, 2] + .3) * 14), np.zeros(len(p))]; d = ell(q, (0, -.08, .02), (.76, .16, .55)); return smax(d, -ell(q, (0, .06, .08), (.42, .16, .30)), .08)
    def pf(p, n): r = np.sqrt((p[:, 0] / .8) ** 2 + (p[:, 2] / .6) ** 2); s = ss(.62, .72, noise(p, 13, 4)) * ss(.4, .7, r); c = mix(hexc("#1fb7b0"), hexc("#7a3fd0"), ss(.5, 1.0, r)); return mix(c, hexc("#8affef"), s), .25 * ss(.5, .95, r) + .75 * s, .7
    save(f"{OUT}/clam.glb", [lower, upper, part("flesh", flesh, pf, (-1, -.45, -.8), (1, .3, .85), .025, 1300)], eye=dict(x=.27, y=.47, z=.24, r=.135, iris="#6a3a9a"))

# ---- corals, pale so that every one can be tinted; the tips are lighter
def coral():
    rng = np.random.default_rng(12); segs = []
    def grow(a, d, r, l, k):
        b = a + d * l; segs.append((a, b, r, r * .82))
        if k == 0: return
        for i in range(2 + (rng.random() < .45)): t = d + rng.normal(0, .62, 3) + V(0, .25, 0); t /= np.linalg.norm(t); grow(b, t, r * .80, l * .80, k - 1)
    for i in range(3): d = V(np.cos(i * 2.1) * .45, 1, np.sin(i * 2.1) * .45); grow(V(np.cos(i * 2.1) * .08, 0, np.sin(i * 2.1) * .08), d / np.linalg.norm(d), .078, .30, 3)
    white = V(1, 1, 1); f = lambda p: np.min([cone(p, *s) for s in segs], axis=0) - .008 * noise(p, 26, 1)
    A = part("staghorn", f, lambda p, n: (mix(white * .55, white, ss(.1, .95, p[:, 1])), ss(.75, 1.15, p[:, 1]) * .8, .2), (-1.1, -.1, -1.1), (1.1, 1.5, 1.1), .024, 2400)
    maze = lambda p: np.cos(5.2 * (np.sin(4.1 * p[:, 0] + 1.7 * np.sin(3.3 * p[:, 2])) + np.sin(3.7 * p[:, 2] + 1.9 * np.sin(4.3 * p[:, 1])) + np.sin(3.9 * p[:, 1] + 1.3 * np.sin(3.1 * p[:, 0]))) * .62)
    br = lambda p: ell(p, (0, .16, 0), (.62, .44, .55)) - .022 * maze(p)
    B = part("brain", br, lambda p, n: (white * (.42 + .58 * ss(-.5, .6, maze(p)))[:, None], 0, .2), (-.8, -.4, -.8), (.8, .8, .8), .022, 3000)
    tubes = [(V(0, 0, 0), V(.02, 1.05, 0), .15), (V(.2, 0, .1), V(.36, .72, .14), .13), (V(-.2, 0, .06), V(-.34, .84, .1), .12), (V(.02, 0, .22), V(.05, .48, .36), .12), (V(-.1, 0, -.2), V(-.18, .6, -.3), .11)]
    tb = lambda p: np.min([np.maximum(cone(p, a, b, r * .8, r * 1.15), np.maximum(-cone(p, a + (b - a) * .35, b + (b - a) * .3, r * .5, r * .85), (p - b) @ ((b - a) / np.linalg.norm(b - a)) - .05)) for a, b, r in tubes], axis=0) - .012 * noise(p, 14, 3)
    C = part("tubes", tb, lambda p, n: (white * (.5 + .5 * ss(0, .8, p[:, 1]))[:, None], 0, .2), (-.7, -.2, -.6), (.7, 1.4, .7), .022, 1700)
    def fan(p):
        r, a = np.hypot(p[:, 0], p[:, 1]), np.arctan2(p[:, 0], p[:, 1]); lobes = .86 + .12 * np.cos(a * 5) + .06 * np.cos(a * 11 + 1); net = np.minimum(np.abs(np.sin(a * 17 + 2 * noise(p, 2, 5))) * r * .10, np.abs(np.sin(r * 26 + 3 * noise(p, 2, 6))) * .03)
        return smin(np.maximum(np.maximum(np.abs(p[:, 2] - .12 * np.sin(p[:, 0] * 3)) - .022, r - lobes), np.maximum(net - .017, np.abs(a) - 1.35)), cone(p, (0, -.1, 0), (0, .3, 0), .06, .04), .03)
    D = part("fan", fan, lambda p, n: (mix(white * .6, white, ss(.2, .9, norm(p))), ss(.75, .95, norm(p)) * .5, .1), (-1.05, -.25, -.3), (1.05, 1.1, .3), .020, 3200)
    save(f"{OUT}/coral.glb", [A, B, C, D])

# ---- two small fish
def fish():
    def tail(p, z, s): return np.maximum(np.abs(p[:, 0]) - .012, np.maximum(cone(np.abs(p) * V(0, 1, 0) + p * V(0, 0, 1), (0, .0, z), (0, .16 * s, z - .20 * s), .035, .045), -(p[:, 2] - z + .32)))
    def one(p): return blend(.03, ell(p, (0, 0, .02), (.075, .15, .24)), tail(p, -.20, 1), np.maximum(np.abs(p[:, 0]) - .010, ell(p, (0, .13, -.02), (.05, .10, .15))), np.maximum(np.abs(p[:, 0]) - .010, ell(p, (0, -.12, -.03), (.05, .09, .10))))
    def eye(p, at, r): return ss(r, r * .8, norm(mirror(p) - V(*at)))
    def po(p, n): s = ss(.02, .035, np.abs(p[:, 2] - .10) - .0) * ss(.02, .035, np.abs(p[:, 2] + .06)); c = mix(V(1, 1, 1), V(1, .42, .06), s); e = eye(p, (.05, .04, .175), .045); return mix(mix(c, V(1, 1, 1), e), V(.01, .01, .02), eye(p, (.062, .04, .185), .028)), 0, .5
    def two(p): return blend(.03, ell(p, (0, 0, .02), (.06, .085, .30)), tail(p, -.26, .85), np.maximum(np.abs(p[:, 0]) - .010, ell(p, (0, .08, .0), (.05, .06, .12))))
    def pt(p, n): c = mix(V(1, .85, .12), V(.10, .32, .95), ss(-.02, .02, p[:, 1])); e = eye(p, (.04, .02, .24), .035); return mix(mix(c, V(1, 1, 1), e), V(.01, .01, .02), eye(p, (.05, .02, .25), .021)), 0, .5
    save(f"{OUT}/fish.glb", [part("one", one, po, (-.2, -.35, -.5), (.2, .35, .4), .010, 700), part("two", two, pt, (-.2, -.3, -.6), (.2, .3, .4), .010, 600)])
dict(monster=monster, clam=clam, coral=coral, fish=fish)[WHAT]()
