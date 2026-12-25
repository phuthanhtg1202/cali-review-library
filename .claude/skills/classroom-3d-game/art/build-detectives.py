"""Sculpts the four art detectives of The Forger and the fox, one .glb each. They come from the review units:
blue = an owl with a monocle (Tick Tock Day), red = a robot with a bow tie (Clockwork Archive), yellow = a giraffe with a painter's
beret (Zoo Watch), green = a frog with a detective's hat (River Rangers). fox = the sly owner of the museum, in a top hat.
Run:  v/bin/python build-detectives.py <out-folder> [name]      (how to get v: see build-climbers.py)"""
from workshop import *
from scipy.spatial import cKDTree

both = np.maximum
def mix(col, c, s): return col * (1 - s[:, None]) + hexc(c) * s[:, None]
def paddle(p, a, b, ra, rb, thin):
    d = (b - a) / np.linalg.norm(b - a); s = np.cross(d, V(0, 0, 1)); s /= np.linalg.norm(s)
    return cone(p + np.outer((p - a) @ s, s) * (1 / thin - 1), a, b, ra, rb) * (.55 + .45 * thin)
def ring(p, c, R, r, n=(0, 1, 0), sq=1.0):
    n = V(*n); n /= np.linalg.norm(n); q = (p - c) / V(1, 1, sq); h = q @ n
    return np.sqrt((norm(q - np.outer(h, n)) - R) ** 2 + h ** 2) * min(1, sq) - r
def dots(pts, r):
    t = cKDTree(np.array(pts, float)); return lambda p: t.query(p)[0] - r
def box(p, c, r, e):
    """a box with round edges"""
    q = np.abs(p - c) - (V(*r) - e); return norm(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - e
def pair(m, bone, f, **kw):
    """the same shape left and right on one bone"""
    m.add(bone, lambda p: f(np.abs(p) * V(1, 0, 0) + p * V(0, 1, 1)), **kw)
def bow(m, at, k, c, knot, bone="spine", tilt=0.0):
    """a bow tie: two soft triangles and a knot"""
    at = V(*at)
    def wing(p, sx):
        q = (p - at) / k; x = q[:, 0] * sx; y = q[:, 1] - tilt * q[:, 0]
        return both(both(np.abs(y) - (.045 + .42 * np.clip(x, 0, .2)), np.abs(q[:, 2] - .02 * np.cos(y * 30)) - .035), both(x - .20, -x)) * k * .7 - .012 * k
    m.add(bone, lambda p: np.minimum(wing(p, 1), wing(p, -1)), k=.01, col=c, fur=0, shine=.4, hard=True)
    m.add(bone, lambda p: ell(p, at + V(0, 0, .015), V(.05, .058, .055) * k), k=.01, col=knot, fur=0, shine=.4, hard=True)

def blue():
    m = Monster("blue"); m.crisp = True; c = m.c = dict(a="#2470e0", b="#123a96", belly="#e9f1ff", spot="#123a96", len=.42)
    m.add("body", lambda p: ell(p, V(0, .60, 0), V(.47, .50, .41)), k=.1)
    m.add("body", lambda p: ell(p, V(0, 1.02, .01), V(.44, .38, .37)), k=.22)
    m.add("body", lambda p: ell(p, V(0, .86, .315), V(.115, .10, .155)), k=.03, col="#ff9d1c", fur=0, shine=.5)      # the beak: the mouth is painted on it
    m.add("body", lambda p: ell(p, V(0, .945, .36), V(.070, .075, .085)), k=.03, col="#ff9d1c", fur=0, shine=.5)
    sh, el, ha = V(.41, .84, -.02), V(.60, .62, .0), V(.72, .40, .05); tip = V(.76, .28, .07)
    m.both("arm", lambda p: paddle(p, sh, el, .13, .17, .5), k=.09)
    m.both("fore", lambda p: paddle(p, el, ha, .17, .15, .42), k=.06)
    m.both("hand", lambda p: paddle(p, ha, tip, .14, .075, .42), k=.06)
    for a in (-.35, .0, .35):                                                                                   # three feathers at the end of the wing
        m.both("hand", lambda p, a=a: paddle(p, ha, ha + V(.10 * np.cos(a) + .02 , -.17 + .10 * a, .02 + .16 * np.sin(a)), .075, .032, .5), k=.03)
    legs(m, foot=(.20, .055, .13), fr=(.14, .055, .17), foot_col="#ff9d1c", foot_fur=0, leg=.11, hips=.30)
    m.both("ear", lambda p: bend(p, [V(.24, 1.25, .04), V(.35, 1.44, .03), V(.43, 1.62, -.01)], [.125, .075, .012]), k=.08)
    m.add("tail1", lambda p: paddle(p, V(0, .30, -.36), V(0, .20, -.52), .13, .11, .5), k=.08)
    # a gold monocle on its own left eye, with a cord
    n = V(.20, .06, 1); n /= np.linalg.norm(n); at = V(.183, 1.075, .355)
    m.add("head", lambda p: ring(p, at, .178, .022, n), k=.01, col="#ffc02e", fur=0, shine=1, hard=True)
    m.add("head", lambda p: bend(p, [at + V(.165, -.07, .0), V(.40, .90, .30), V(.43, .74, .20), V(.40, .60, .22)], [.010] * 4), k=.01, col="#ffc02e", fur=0, shine=1, hard=True)
    m.bones.update(armL=sh, foreL=el, handL=ha, earL=V(.24, 1.27, .04), tail1=V(0, .30, -.32))
    m.pale = dict(x=.36, y=.50, h=.40, mouth=0)
    def paint(v, col, near):
        if len(v) < 4500 and v[:, 0].min() > -.05: return col                                                     # the monocle
        d = np.min([norm((v - V(sx * .19, 1.075, .25)) / V(.255, .27, .3)) for sx in (-1, 1)], axis=0); face = ss(1.04, .94, d) * ss(.03, .12, v[:, 2]) * (v[:, 1] > .80)
        feather = ss(.35, .75, np.sin(v[:, 1] * 52 + 2.2 * np.abs(np.sin(v[:, 0] * 21)))) * ss(1.0, .8, (v[:, 0] / .34) ** 2 + ((v[:, 1] - .50) / .36) ** 2) * ss(.05, .2, v[:, 2])    # rows of small feathers on the tummy
        beak = np.clip(near(2) + near(3), 0, 1)
        col = mix(col, "#7fb0f5", feather * .75 * (1 - beak)); col = mix(col, "#f4f8ff", face * (1 - beak)); return mix(col, "#123a96", ss(1.40, 1.56, v[:, 1]) + ss(.62, .78, np.abs(v[:, 0])) * .7)
    m.paint = paint
    m.eye = dict(x=.180, y=1.075, z=.245, r=.165, iris="#e08a00"); m.mouth = dict(y=.855, w=.088); m.nose = dict(y=.9, r=0, c="#c86a00")
    m.meta = dict(fur=True)
    return m

def red():
    m = Monster("red"); m.crisp = True; c = m.c = dict(a="#e5342b", b="#8e1420", belly="#e5342b", spot="#ffb03a", len=0.0)
    m.box = (V(-1.10, -.03, -.62), V(1.10, 1.86, .66))
    m.add("body", lambda p: box(p, V(0, .50, 0), (.36, .27, .27), .11), k=.02, shine=.65)
    m.add("body", lambda p: cone(p, V(0, .72, 0), V(0, .86, 0), .13, .13), k=.02, col="#4a4f60", shine=.5)
    m.add("head", lambda p: box(p, V(0, 1.10, .01), (.43, .295, .32), .13), k=.02, shine=.7)
    m.add("head", lambda p: box(p, V(0, 1.09, .285), (.365, .235, .075), .07), k=.015, col="#ffe9cf", shine=.45)       # the face plate
    pair(m, "head", lambda p: cone(p, V(.40, 1.10, 0), V(.50, 1.10, 0), .115, .095), k=.015, col="#ffb03a", shine=.8)  # ears like big screws
    sh, el, ha = V(.37, .63, 0), V(.58, .56, .02), V(.76, .43, .07); d = (ha - el) / np.linalg.norm(ha - el)
    m.both("arm", lambda p: np.minimum(ell(p, sh + V(.03, 0, 0), V(.12, .12, .12)), cone(p, sh, el, .066, .066)), k=.02, col="#4a4f60", shine=.5)
    m.both("fore", lambda p: cone(p, el, ha, .095, .125), k=.02, shine=.7)
    m.both("hand", lambda p: ell(p, ha + d * .05, V(.105, .105, .10)), k=.02, col="#4a4f60", shine=.5)
    for a in (-.6, 0, .6): m.both("hand", lambda p, a=a: cone(p, ha + d * .08, ha + d * (.215 - abs(a) * .03) + V(0, 0, a * .16), .048, .040), k=.02, col="#ffb03a", shine=.8)
    m.both("hand", lambda p: cone(p, ha + d * .05, ha + d * .10 + V(.03, .13, .06), .046, .038), k=.02, col="#ffb03a", shine=.8)
    m.both("foot", lambda p: cone(p, V(.17, .34, 0), V(.19, .12, 0), .07, .07), k=.02, col="#4a4f60", shine=.5)
    m.both("foot", lambda p: box(p, V(.20, .075, .06), (.155, .075, .21), .06), k=.02, shine=.7)
    m.bones.update(armL=sh, foreL=el, handL=ha, footL=V(.20, .1, 0), head=V(0, .86, 0), tuft=V(0, 1.38, 0))
    m.add("tuft", lambda p: bend(p, [V(0, 1.38, 0), V(.02, 1.50, 0), V(.0, 1.63, 0)], [.035, .022, .022]), k=.01, col="#4a4f60", shine=.5, hard=True)
    m.add("tuft", lambda p: ell(p, V(0, 1.695, 0), V(.082, .082, .082)), k=.01, col="#ffd83a", shine=1, hard=True)
    # bolts, a dial with a needle, and three lamps on the chest
    m.add("head", dots([V(x, y, .325) for x in (-.325, .325) for y in (.90, 1.28)], .022), k=.01, col="#b57a1c", shine=1, hard=True)
    m.add("spine", lambda p: cone(p, V(.17, .50, .25), V(.17, .50, .292), .088, .088) , k=.01, col="#ffb03a", shine=.9, hard=True)
    m.add("spine", lambda p: cone(p, V(.17, .50, .27), V(.17, .50, .312), .066, .066), k=.004, col="#fff6e2", shine=.5, hard=True)
    m.add("spine", lambda p: cone(p, V(.155, .485, .372), V(.20, .535, .372), .012, .007), k=.004, col="#e5342b", shine=.5, hard=True)
    for i, q in enumerate(("#ffd83a", "#5fd06a", "#4fb6ff")): m.add("spine", lambda p, i=i: ell(p, V(-.26 + i * .10, .455, .270), V(.035, .035, .028)), k=.004, col=q, shine=1, hard=True)
    bow(m, (0, .690, .300), .95, "#ffc92e", "#e08a00")
    m.pale = dict(x=.01, y=.50, h=.01, k=0, mouth=0)
    def paint(v, col, near):
        if v[:, 1].max() > 1.7: return col
        seam = ss(.014, .004, np.abs(v[:, 1] - .50 - .16)) * (np.abs(v[:, 0]) < .37); return mix(col, "#8e1420", seam * .8)
    m.paint = paint
    m.eye = dict(x=.165, y=1.155, z=.290, r=.130, iris="#1a94b8"); m.mouth = dict(y=.955, w=.165); m.nose = dict(y=1.03, r=0, c="#5a0a14")
    m.meta = dict()
    return m

def yellow():
    m = Monster("yellow"); m.crisp = True; c = m.c = dict(a="#ffc02a", b="#e8920c", belly="#fff0c4", spot="#a4541a", len=.22)
    m.box = (V(-1.0, -.03, -.95), V(1.0, 2.30, .72))
    m.add("body", lambda p: ell(p, V(0, .50, 0), V(.36, .38, .32)), k=.1)
    m.add("body", lambda p: bend(p, [V(0, .72, .0), V(0, 1.10, .03), V(0, 1.42, .05)], [.205, .155, .15]), k=.13)
    m.add("body", lambda p: ell(p, V(0, 1.60, .06), V(.285, .255, .25)), k=.08)
    m.add("body", lambda p: ell(p, V(0, 1.475, .27), V(.215, .145, .17)), k=.09, col="#fff0c4", fur=.08)                 # muzzle
    arms(m, (.30, .74, .02), (.50, .60, .04), (.64, .43, .09), .080, "#8a4416", .05)
    legs(m, foot=(.20, .08, .06), fr=(.125, .085, .15), foot_col="#8a4416", foot_fur=0, leg=.105, hips=.32, toes=False)
    m.both("horn", lambda p: cone(p, V(.125, 1.80, .0), V(.155, 1.955, -.02), .036, .030), k=.03)
    m.both("horn", lambda p: ell(p, V(.16, 1.985, -.022), V(.058, .058, .058)), k=.02, col="#8a4416")
    m.both("ear", lambda p: paddle(p[:, [0, 2, 1]] * V(1, 1, 1), V(.27, .02, 1.70), V(.46, .0, 1.745), .062, .045, .55), k=.04)
    m.both("ear", lambda p: ell(p, V(.52, 1.755, .0), V(.045, .04, .03)), k=.05)
    for i, y in enumerate((.86, .99, 1.12, 1.25, 1.38, 1.51)): m.add("body", lambda p, y=y: ell(p, V(0, y, -.165 + .03 * ss(.8, 1.4, y) - .06 * ss(1.4, 1.55, y)), V(.036, .085, .075)), k=.03, col="#8a4416", fur=.6)      # the mane
    m.add("tail1", lambda p: bend(p, [V(0, .48, -.28), V(0, .40, -.44), V(0, .30, -.54)], [.045, .032, .028]), k=.05)
    m.add("tail2", lambda p: ell(p, V(0, .23, -.57), V(.055, .095, .055)), k=.03, col="#8a4416", fur=.7)
    # a painter's beret, pulled to one side
    n = V(-.30, 1, -.02); n /= np.linalg.norm(n); at = V(-.055, 1.845, .035)
    def cap(p): q = p - at; h = q @ n; r = norm(q - np.outer(h, n)); return ell(np.c_[r * (1 + .04 * np.sin(np.arctan2(q[:, 2], q[:, 0]) * 7)), h - .035, 0 * h], V(0, 0, 0), V(.262, .088, .262))
    m.add("head", cap, k=.02, col="#7a3fd0", fur=0, shine=.1, hard=True)
    m.add("head", lambda p: ring(p, at - n * .035, .175, .030, n), k=.015, col="#4f2399", fur=0, shine=.1, hard=True)
    m.add("head", lambda p: cone(p, at + n * .10, at + n * .185, .020, .015), k=.02, col="#4f2399", fur=0, shine=.1, hard=True)
    m.bones.update(earL=V(.27, 1.70, .02), hornL=V(.12, 1.80, 0), tail1=V(0, .48, -.28), tail2=V(0, .30, -.54), head=V(0, 1.22, .03))
    m.pale = dict(x=.25, y=.46, h=.27, mouth=0)
    cells = cKDTree(np.random.default_rng(5).random((760, 3)) * V(2, 2.3, 1.6) + V(-1, 0, -.9))
    def paint(v, col, near):
        if len(v) < 4500 and v[:, 1].min() > 1.6: return col * (1 - .25 * ss(.3, .9, np.sin(np.arctan2(v[:, 2] - at[2], v[:, 0] - at[0]) * 14)))[:, None]
        dd = cells.query(v, k=2)[0]; patch = ss(.012, .032, dd[:, 1] - dd[:, 0])
        keep = np.clip(patch, 0, 1) * ss(.17, .26, v[:, 1]) * ss(1.56, 1.46, v[:, 1] + .5 * np.maximum(v[:, 2] - .1, 0)) * (1 - np.clip(near(3) * 2, 0, 1)) * (np.abs(v[:, 0]) < .52)
        return mix(col, "#b8651c", keep * (1 - ss(1.25, 1.0, (v[:, 0] / .25) ** 2 + ((v[:, 1] - .46) / .27) ** 2) * (v[:, 2] > 0)))
    m.paint = paint
    m.eye = dict(x=.140, y=1.640, z=.215, r=.128, iris="#4a7a1f"); m.mouth = dict(y=1.440, w=.150); m.nose = dict(y=1.53, r=0, c="#7a3b10")
    m.meta = dict(fur=True, tall=1.2)
    return m

def green():
    m = Monster("green"); m.crisp = True; c = m.c = dict(a="#4fbf45", b="#1f7f38", belly="#f0f5b8", spot="#1f7f38", len=0.0)
    m.box = (V(-1.10, -.03, -.75), V(1.10, 1.75, .72))
    m.add("body", lambda p: ell(p, V(0, .47, 0), V(.47, .38, .37)), k=.1, shine=.45)
    m.add("body", lambda p: ell(p, V(0, .80, .05), V(.52, .27, .38)), k=.12, shine=.45)                                 # the wide head
    pair(m, "head", lambda p: ell(p, V(.265, 1.06, .10), V(.185, .185, .175)), k=.07, shine=.45)
    m.add("body", lambda p: ell(p, V(0, 1.02, -.02), V(.27, .16, .22)), k=.06, shine=.45)
    arms(m, (.42, .58, .06), (.62, .46, .10), (.76, .32, .16), .068, None, None)
    for a in (-.62, 0, .62):                                                                                    # round finger tips
        d = V(.68, -.62, .29); m.both("hand", lambda p, a=a: ell(p, V(.795, .285, .17) + (d * np.cos(a) + V(0, 0, 1) * np.sin(a)) * .155, V(.044, .044, .044)), k=.02, col="#ffb52e", shine=.5)
    m.both("foot", lambda p: cone(p, V(.30, .32, -.04), V(.36, .10, .0), .16, .10), k=.09, shine=.4)
    for a in (-.45, .15, .75): m.both("foot", lambda p, a=a: cone(p * V(1, 1.5, 1), V(.33, .06, .02), V(.33 + .26 * np.sin(a), .05, .02 + .29 * np.cos(a)), .075, .055), k=.03, shine=.4)
    for a in (-.45, .15, .75): m.both("foot", lambda p, a=a: ell(p, V(.33 + .28 * np.sin(a), .045, .02 + .31 * np.cos(a)), V(.062, .045, .062)), k=.02, col="#ffb52e", shine=.5)
    # a detective's hat on top of the eyes: a soft crown with a dent, a band, a brim that dips in front
    n = V(.10, 1, -.13); n /= np.linalg.norm(n); hat = V(0, 1.185, -.05)
    def crown(p): q = (p - hat) / V(1, 1, 1.12); h = q @ n; r = norm(q - np.outer(h, n)); return q, h, r
    def brim(p): q, h, r = crown(p); return both(np.abs(h + .05 * ss(.2, .42, r) * q[:, 2] / .4 - .015) - .013, r - .400) - .010
    def top(p): q, h, r = crown(p); return both(both(r - (.245 - .22 * np.clip(h, 0, .3)), h - .250 + .08 * np.exp(-(q[:, 0] / .05) ** 2)), -h) * .8 - .02
    def band(p): _, h, r = crown(p); return both(np.abs(h - .060) - .034, np.abs(r - .252) - .013)
    m.add("head", brim, k=.02, col="#b07a3e", fur=0, shine=.1, hard=True)
    m.add("head", top, k=.03, col="#b07a3e", fur=0, shine=.1, hard=True)
    m.add("head", band, k=.006, col="#3d2412", fur=0, shine=.3, hard=True)
    m.bones.update(footL=V(.33, .10, 0), head=V(0, .66, 0))
    m.pale = dict(x=.40, y=.44, h=.34, mouth=0)
    def paint(v, col, near):
        if v[:, 1].min() > .9: return col * (1 - .16 * noise(v, 30, 3))[:, None]
        s = ss(.60, .66, noise(v, 6, 11)) * ss(.10, -.1, v[:, 2]); col = mix(col, "#1f7f38", s * .8)
        chin = ss(.78, .70, v[:, 1]) * ss(.12, .25, v[:, 2]) * (np.abs(v[:, 0]) < .42) * (v[:, 1] > .5); return mix(col, "#f0f5b8", chin * .9)
    m.paint = paint
    m.eye = dict(x=.270, y=1.085, z=.150, r=.150, iris="#c98a00"); m.mouth = dict(y=.775, w=.30); m.nose = dict(y=.9, r=0, c="#17703a")
    m.meta = dict()
    return m

def fox():
    m = Monster("fox"); m.crisp = True; c = m.c = dict(a="#f2701c", b="#c24a0c", belly="#fff4e4", spot="#3a1c14", len=.62)
    m.box = (V(-1.12, -.03, -1.35), V(1.12, 2.10, .80))
    m.add("body", lambda p: ell(p, V(0, .54, 0), V(.31, .42, .28)), k=.1)
    m.add("body", lambda p: ell(p, V(0, 1.06, .03), V(.335, .275, .29)), k=.12)
    m.add("body", lambda p: ell(p, V(0, .97, .14), V(.37, .165, .19)), k=.10)                                      # cheek fur
    m.add("body", lambda p: cone(p, V(0, .985, .24), V(0, .965, .455), .135, .060), k=.07, fur=.12)                    # the long nose
    arms(m, (.27, .78, .0), (.49, .64, .03), (.64, .46, .10), .080, "#3a1c14", .10)
    legs(m, foot=(.18, .075, .08), fr=(.125, .078, .19), foot_col="#3a1c14", foot_fur=.10, leg=.11, hips=.32)
    m.both("ear", lambda p: both(cone(p, V(.225, 1.24, .02), V(.345, 1.60, -.01), .135, .020), -(cone(p, V(.24, 1.25, .115), V(.345, 1.54, .055), .085, .012))), k=.05)
    m.add("tail1", lambda p: bend(p, [V(0, .36, -.24), V(.10, .32, -.46), V(.24, .44, -.64)], [.08, .15, .20]), k=.08, fur=.95)
    m.add("tail2", lambda p: bend(p, [V(.24, .44, -.64), V(.36, .72, -.72), V(.36, 1.0, -.68), V(.30, 1.17, -.62)], [.20, .215, .15, .03]), k=.08, fur=1.0)
    # the top hat, a little to one side
    n = V(.16, 1, -.10); n /= np.linalg.norm(n); hat = V(.01, 1.315, -.01)
    def crown(p): q = p - hat; h = q @ n; r = norm(q - np.outer(h, n)); return q, h, r
    def brim(p): q, h, r = crown(p); return both(np.abs(h - .05 * (np.abs(q[:, 0]) / .3) ** 2 - .01) - .014, r - .300) - .012
    def tube(p): _, h, r = crown(p); return both(r - (.165 + .035 * (h / .4) ** 2), both(h - .395, -h)) - .018
    def band(p): _, h, r = crown(p); return both(np.abs(h - .075) - .046, np.abs(r - .180) - .016)
    m.add("head", brim, k=.02, col="#2c2140", fur=0, shine=.65, hard=True)
    m.add("head", tube, k=.03, col="#2c2140", fur=0, shine=.65, hard=True)
    m.add("head", band, k=.006, col="#c22a6a", fur=0, shine=.6, hard=True)
    bow(m, (0, .765, .285), 1.0, "#c22a6a", "#ffc02e")
    m.bones.update(earL=V(.225, 1.24, .02), tail1=V(0, .36, -.22), tail2=V(.24, .44, -.64))
    m.pale = dict(x=.20, y=.56, h=.30, mouth=0)
    def paint(v, col, near):
        if len(v) < 5200 and v[:, 1].min() > .6 and np.abs(v[:, 0]).max() < .36: return col
        x, y, z = np.abs(v[:, 0]), v[:, 1], v[:, 2]
        tail = np.clip(near(len(m.soft) - 2) + near(len(m.soft) - 1), 0, 1) * (z < -.2)
        white = ss(1.02, .93, y - .20 * (x - .10)) * ss(.10, .17, z) * ss(.80, .87, y); col = mix(col, "#fff4e4", white * (1 - tail)); col = mix(col, "#fff4e4", ss(.90, .99, y) * tail)
        col = mix(col, "#3a1c14", ss(1.42, 1.50, y) * (x > .2) * (1 - tail)); inner = ss(.02, .0, cone(v * V(0, 1, 1) + x[:, None] * V(1, 0, 0), V(.24, 1.25, .115), V(.345, 1.54, .055), .085, .012)) * (y > 1.24); col = mix(col, "#ffd9c0", inner * (1 - ss(1.46, 1.52, y)))
        return mix(col, "#3a1c14", ss(.46, .56, x) * (z > -.25) * ss(1.0, .9, y) * (1 - tail))
    m.paint = paint
    m.eye = dict(x=.140, y=1.105, z=.200, r=.128, iris="#2f9a3e"); m.mouth = dict(y=.895, w=.140); m.nose = dict(y=.985, r=.050, c="#1c1016")
    m.meta = dict(fur=True)
    return m

run((blue, red, yellow, green, fox), "The Forger build-detectives.py", 7500, 3600)
