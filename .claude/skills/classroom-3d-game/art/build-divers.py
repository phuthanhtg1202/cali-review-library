"""Sculpts the four Deep Dive divers and writes one .glb each. Each one comes from a review unit:
blue = a penguin (Zoo Watch), red = a crab with a sun hat (Crab Club Beach), yellow = a starfish with a treasure hunter's scarf
(Star Forecast), green = a turtle with a snorkel (Adventure Games).
Run:  v/bin/python build-divers.py <out-folder> [name]      (how to get v: see build-climbers.py)"""
from workshop import *
from scipy.spatial import cKDTree

both = np.maximum
def mix(col, c, s): return col * (1 - s[:, None]) + hexc(c) * s[:, None]
def paddle(p, a, b, ra, rb, thin):
    """a flat arm: wide from front to back, thin across"""
    d = (b - a) / np.linalg.norm(b - a); s = np.cross(d, V(0, 0, 1)); s /= np.linalg.norm(s)
    return cone(p + np.outer((p - a) @ s, s) * (1 / thin - 1), a, b, ra, rb) * (.55 + .45 * thin)
def ring(p, c, R, r, n=(0, 1, 0), sq=1.0):
    """a ring round the line n; sq squashes it from front to back"""
    n = V(*n); n /= np.linalg.norm(n); q = (p - c) / V(1, 1, sq); h = q @ n
    return np.sqrt((norm(q - np.outer(h, n)) - R) ** 2 + h ** 2) * min(1, sq) - r
def dots(pts, r):
    """many small bumps in one shape"""
    t = cKDTree(np.array(pts, float)); return lambda p: t.query(p)[0] - r

def blue():
    m = Monster("blue"); m.crisp = True; c = m.c = dict(a="#1f70e8", b="#0a2f8c", belly="#f7fbff", spot="#0a2f8c", len=.34)
    m.add("body", lambda p: ell(p, V(0, .56, 0), V(.43, .46, .39)), k=.1)
    m.add("body", lambda p: ell(p, V(0, 1.07, .01), V(.36, .36, .335)), k=.22)
    m.add("body", lambda p: ell(p, V(0, .93, .17), V(.25, .15, .17)), k=.12)                                    # cheeks
    m.add("body", lambda p: ell(p, V(0, .905, .37), V(.165, .085, .165)), k=.03, col="#ff9417", fur=0, shine=.45)  # the beak; the mouth is painted on it
    sh, el, ha = V(.37, .84, -.01), V(.56, .64, .0), V(.70, .42, .04); tip = V(.76, .30, .06)
    m.both("arm", lambda p: paddle(p, sh, el, .125, .15, .5), k=.09)
    m.both("fore", lambda p: paddle(p, el, ha, .15, .13, .42), k=.06)
    m.both("hand", lambda p: paddle(p, ha, tip, .13, .075, .42), k=.06)
    legs(m, foot=(.20, .06, .12), fr=(.155, .058, .22), foot_col="#ff9417", foot_fur=0, leg=.11, hips=.30)
    for x, z, h, r, dx in ((0, .03, .19, .040, .05), (-.05, -.02, .14, .034, -.03), (.05, -.03, .13, .034, .11)):    # three feathers on the head
        m.add("tuft", lambda p, x=x, z=z, h=h, r=r, dx=dx: bend(p, [V(x, 1.40, z - .03), V(x + dx * .4, 1.42 + h * .6, z - .05), V(x + dx, 1.42 + h, z + .02)], [r, r, r * .3]), k=.04, col="#0a2f8c", fur=.5)
    # swimming goggles, pushed up
    up = V(0, .52, .85)
    for sx in (-1, 1):
        at = V(sx * .125, 1.315, .245); n = up + V(sx * .30, 0, 0)
        m.add("head", lambda p, at=at, n=n: ring(p, at, .085, .026, n), k=.01, col="#ff5a1f", fur=0, shine=.8, hard=True)
        m.add("head", lambda p, at=at, n=n: ell(p, at, V(.082, .07, .045)), k=.004, col="#8ff0ff", fur=0, shine=1, hard=True)
    strap = lambda p: both(np.abs(ell(p, V(0, 1.07, .01), V(.36, .36, .335)) - .012) - .014, np.abs((p[:, 1] - 1.245) - p[:, 2] * .20) - .032)
    m.add("head", lambda p: both(strap(p), p[:, 2] - .235), k=.01, col="#ff5a1f", fur=0, shine=.5, hard=True)
    m.add("tail1", lambda p: cone(p, V(0, .26, -.33), V(0, .24, -.46), .10, .075), k=.08)
    m.add("tail2", lambda p: ell(p, V(0, .25, -.53), V(.085, .035, .11)), k=.06)
    m.bones.update(armL=sh, foreL=el, handL=ha, tuft=V(0, 1.40, 0), tail1=V(0, .26, -.32), tail2=V(0, .25, -.46))
    m.pale = dict(x=.33, y=.52, h=.42)
    def paint(v, col, near):                                                                                    # the white face: two round patches, and flippers dark at the edge
        a = np.min([norm((v - V(sx * .15, 1.03, .24)) / V(.20, .19, .25)) for sx in (-1, 1)], axis=0); return mix(mix(col, "#f7fbff", ss(1.05, .92, a) * ss(.02, .10, v[:, 2]) * (1 - ss(.2, .5, near(3))) * (len(near(0)) and v[:, 1].max() > 1.4)), "#0a2f8c", ss(.60, .74, np.abs(v[:, 0])) * .6)
    m.paint = paint
    m.eye = dict(x=.145, y=1.095, z=.232, r=.142, iris="#5a3413"); m.mouth = dict(y=.905, w=.125); m.nose = dict(y=.96, r=0, c="#c86a00")
    m.meta = dict(fur=True, wear=dict(tank=[0, .74, -.50], bag=[.46, .36, .26]))
    return m

def red():
    m = Monster("red"); m.crisp = True; c = m.c = dict(a="#ee3a26", b="#a3121c", belly="#ffd9ae", spot="#ff8a4a", len=0.0)
    m.box = (V(-1.42, -.03, -.80), V(1.42, 1.75, .70))
    shell = lambda p: ell(p, V(0, .64, 0), V(.60, .385, .45), 2.35)
    m.add("body", shell, k=.08, shine=.55)
    m.add("body", lambda p: ell(p, V(0, .60, .30), V(.36, .22, .19)), k=.12, shine=.4)                             # muzzle
    m.add("body", lambda p: ell(p, V(0, .855, -.02), V(.47, .155, .36)), k=.10, shine=.55)
    for sx in (-1, 1):                                                                                          # eyes on stalks
        m.add("head", lambda p, sx=sx: bend(p, [V(sx * .21, .90, .10), V(sx * .25, 1.08, .12), V(sx * .275, 1.24, .13)], [.105, .080, .105]), k=.07, shine=.5)
        m.add("head", lambda p, sx=sx: ell(p, V(sx * .28, 1.33, .115), V(.165, .165, .15)), k=.05, shine=.5)
    sh, el, ha = V(.52, .70, .06), V(.73, .62, .15), V(.85, .69, .25)
    m.both("arm", lambda p: cone(p, sh, el, .115, .085), k=.07, shine=.5)
    m.both("fore", lambda p: cone(p, el, ha, .10, .10), k=.045, shine=.5)
    d = (ha - el) / np.linalg.norm(ha - el); s = np.cross(d, V(0, 0, 1)); s /= np.linalg.norm(s); s *= np.sign(s[1])   # s: up, across the claw
    at = lambda a, b, z=0: ha + d * a + s * b + V(0, 0, z)
    m.both("hand", lambda p: ell(p, at(.13, .02), V(.185, .185, .135)), k=.05, shine=.6)
    m.both("hand", lambda p: bend(p, [at(.16, .10), at(.32, .155), at(.45, .10), at(.515, .015)], [.115, .098, .06, .022]), k=.05, shine=.6)
    m.both("hand", lambda p: bend(p, [at(.14, -.10), at(.28, -.155), at(.40, -.115), at(.455, -.045)], [.085, .070, .042, .018]), k=.03, shine=.6)
    m.both("hand", dots([at(.44, .095), at(.50, .035), at(.395, -.115), at(.445, -.06)], .040), k=.03, col="#fff0d6", fur=0, shine=.8)
    legs(m, foot=(.27, .07, .08), fr=(.135, .078, .17), foot_col="#a3121c", foot_fur=0, leg=.10, hips=.36, toes=False)
    for z0, z1, y1 in ((.02, .10, .16), (-.17, -.24, .19)):                                                      # small legs at the side: they swing by themselves
        m.both("ear", lambda p, z0=z0, z1=z1, y1=y1: bend(p, [V(.44, .47, z0), V(.66, .45, (z0 + z1) / 2), V(.76, .30, z1), V(.77, y1, z1)], [.070, .055, .045, .016]), k=.04, shine=.5)
    # little horns along the edge of the shell, and lighter bumps on the back
    rim = [V(.60 * np.cos(a), .80 - .05 * abs(np.sin(a)), -.40 * np.sin(a)) for a in np.linspace(.12, np.pi - .12, 11)]
    m.add("body", dots(rim, .058), k=.045, col="#ffb27a", shine=.7)
    m.add("body", dots([V(x, y, -.05 - z) for x, y, z in ((.38, .93, .10), (-.38, .93, .10), (.27, .80, .33), (-.27, .80, .33), (0, .74, .41), (.42, .70, .28), (-.42, .70, .28))], .062), k=.05, col="#ff8a4a", shine=.7)
    # the straw hat
    n = V(0, 1, -.10); n /= np.linalg.norm(n); hat = V(0, 1.075, .0)                                 # the eyes look out through the brim
    def crown(p): q = p - hat; h = q @ n; r = norm(q - np.outer(h, n)); return q, h, r
    def brim(p): _, h, r = crown(p); return both(np.abs(h - .035 * np.cos(r * 9) + .02) - .017, r - .43) - .008
    def top(p): _, h, r = crown(p); return both(ell(np.c_[r, h, 0 * h], V(0, .0, 0), V(.190, .34, .190), 3.0), -h - .01)
    def band(p): _, h, r = crown(p); return both(np.abs(h - .065) - .036, np.abs(r - .190) - .014)
    m.add("head", brim, k=.03, col="#ffd24a", fur=0, shine=.15, hard=True)
    m.add("head", top, k=.03, col="#ffd24a", fur=0, shine=.15, hard=True)
    m.add("head", band, k=.006, col="#1fb5a8", fur=0, shine=.3, hard=True)
    m.bones.update(armL=sh, foreL=el, handL=ha, earL=V(.46, .47, -.06), head=V(0, .86, 0)); m.parent = dict(earL="hips", earR="hips")
    m.pale = dict(x=.47, y=.53, h=.29, mouth=0)
    def paint(v, col, near):
        if v[:, 1].min() > .8:                                                                                  # the hat: rings of straw
            q, h, r = crown(v); return col * (1 - .30 * (.5 + .5 * np.sin((r - h) * 130)) * (1 - ss(.3, .6, near(2))))[:, None]
        return mix(col, "#ff8a4a", ss(.62, .70, noise(v, 7, 5)) * ss(.0, .25, -v[:, 2]) * .7)
    m.paint = paint
    m.eye = dict(x=.28, y=1.345, z=.155, r=.152, iris="#1d7f8a"); m.mouth = dict(y=.665, w=.225); m.nose = dict(y=.8, r=0, c="#5a0a14")
    m.meta = dict(arm=.55, elbow=.6, wear=dict(tank=[0, .60, -.60], bag=[.56, .30, .30]))
    return m

def yellow():
    m = Monster("yellow"); m.crisp = True; c = m.c = dict(a="#ffb70a", b="#f07a00", belly="#ffefb0", spot="#ff8a12", len=0.0)
    m.box = (V(-1.12, -.03, -.62), V(1.12, 1.80, .60))
    m.add("body", lambda p: ell(p, V(0, .70, 0), V(.42, .42, .27)), k=.1)
    m.add("body", lambda p: bend(p, [V(0, .78, .01), V(0, 1.12, 0), V(.01, 1.36, -.02), V(.05, 1.58, -.03)], [.335, .235, .155, .085]) , k=.10)
    m.add("body", lambda p: ell(p, V(0, .74, .20), V(.27, .16, .12)), k=.1)                                      # cheeks
    sh, el, ha = V(.27, .81, 0), V(.55, .77, .01), V(.78, .72, .03); tip = V(.95, .68, .05)
    m.both("arm", lambda p: cone(p, sh, el, .215, .165), k=.10)
    m.both("fore", lambda p: cone(p, el, ha, .165, .120), k=.05)
    m.both("hand", lambda p: cone(p, ha, tip, .120, .080), k=.05)
    m.both("foot", lambda p: bend(p, [V(.15, .48, 0), V(.26, .24, .01), V(.31, .11, .03)], [.20, .150, .11]), k=.10)
    m.both("foot", lambda p: ell(p, V(.32, .085, .07), V(.135, .085, .16)), k=.06)
    # bumps down the middle of every arm, and a few more
    B = .040; line = lambda a, b, n, r0, r1, z=1: [a + (b - a) * t + V(0, 0, z * (r0 + (r1 - r0) * t) * .97) for t in np.linspace(0, 1, n)]
    cols = dict(col="#ff8a12", shine=.35)
    m.both("arm", dots(line(V(.40, .79, 0), V(.52, .775, 0), 2, .19, .17) + line(V(.36, .795, 0), V(.52, .775, 0), 2, .19, .17, -1), B), k=.03, **cols)
    m.both("fore", dots(line(V(.64, .75, .01), V(.75, .727, .02), 2, .145, .125) + line(V(.64, .75, .01), V(.75, .727, .02), 2, .145, .125, -1), B * .9), k=.03, **cols)
    m.both("hand", dots(line(V(.85, .70, .04), V(.93, .684, .05), 2, .10, .08) + line(V(.85, .70, .04), V(.93, .684, .05), 2, .10, .08, -1), B * .75), k=.025, **cols)
    m.both("foot", dots(line(V(.22, .33, .01), V(.29, .16, .02), 2, .17, .13) + line(V(.20, .37, .01), V(.29, .16, .02), 3, .17, .13, -1), B), k=.03, **cols)
    m.add("body", dots([V(.02, 1.465, .115), V(.045, 1.56, .075), V(0, 1.05, -.235), V(0, .88, -.29), V(0, .70, -.27), V(.02, 1.47, -.15), V(.17, .80, -.25), V(-.17, .80, -.25), V(.13, .60, -.24), V(-.13, .60, -.24), V(.11, .50, .235), V(-.11, .50, .235), V(0, .44, .225)], B), k=.03, **cols)
    # the scarf of a treasure hunter: teal with white dots, a knot at the side
    cen = lambda y: np.c_[.01 + .03 * ss(1.25, 1.58, y), y, -.012 + 0 * y]
    def scarf(p):
        y = p[:, 1]; mid = 1.285 + .05 * p[:, 0]; r = norm((p - cen(y)) * V(1, 0, 1)); R = np.interp(y, [1.10, 1.36, 1.58], [.243, .163, .09]) + .024
        return both(r - R, np.abs(y - mid) - .078) * .85 - .008
    m.add("head", scarf, k=.02, col="#12a79d", fur=0, shine=.25, hard=True)
    kn = V(-.205, 1.27, -.08)
    m.add("tuft", lambda p: ell(p, kn, V(.052, .058, .052)), k=.02, col="#0c8a82", fur=0, shine=.25, hard=True)
    for a, b in ((V(-.31, 1.33, -.12), V(-.40, 1.30, -.13)), (V(-.29, 1.20, -.12), V(-.35, 1.10, -.12))):
        m.add("tuft", lambda p, a=a, b=b: bend(p * V(1, 1, 1.9) , [kn * V(1, 1, 1.9), a * V(1, 1, 1.9), b * V(1, 1, 1.9)], [.022, .062, .050]) * .6, k=.02, col="#12a79d", fur=0, shine=.25, hard=True)
    m.bones.update(armL=sh, foreL=el, handL=ha, footL=V(.28, .16, .01), tuft=kn)
    m.pale = dict(x=.29, y=.68, h=.27, k=.85, mouth=0)
    pts = np.array([[np.cos(a) * .2 * (1 + .001 * i), 1.285 + dy, np.sin(a) * .2 - .012] for i, (a, dy) in enumerate((a + j * .35, -.030 + .062 * j) for j in range(2) for a in np.arange(0, 6.28, .698))])
    def paint(v, col, near):
        if v[:, 1].min() > .9:
            q = np.c_[v[:, 0] - .01, v[:, 1], v[:, 2] + .012]; h = np.arctan2(q[:, 2], q[:, 0]); u = np.c_[np.cos(h) * .2, v[:, 1], np.sin(h) * .2 - .012]
            return mix(col, "#fffdf2", ss(.034, .020, cKDTree(pts).query(u)[0]) * (v[:, 0] > -.2))
        return mix(col, "#f07a00", .55 * ss(.70, 1.0, np.abs(v[:, 0])) + .45 * ss(1.38, 1.62, v[:, 1]) + .5 * ss(.24, .02, v[:, 1]))
    m.paint = paint
    m.eye = dict(x=.142, y=.985, z=.195, r=.138, iris="#6a3fc0"); m.mouth = dict(y=.745, w=.175); m.nose = dict(y=.86, r=0, c="#b85a00")
    m.meta = dict(arm=.62, elbow=.7, wear=dict(tank=[0, .74, -.42], bag=[.44, .34, .24]))
    return m

def green():
    m = Monster("green"); m.crisp = True; c = m.c = dict(a="#5cc04a", b="#23833f", belly="#f3f2b4", spot="#2c8f45", len=0.0)
    m.add("body", lambda p: ell(p, V(0, .55, .02), V(.40, .40, .30)), k=.1)
    m.add("body", lambda p: cone(p, V(0, .74, .03), V(0, .98, .09), .20, .20), k=.12)
    m.add("body", lambda p: ell(p, V(0, 1.10, .10), V(.335, .30, .31)), k=.10)
    m.add("body", lambda p: ell(p, V(0, .975, .30), V(.225, .125, .15)), k=.10)                                  # snout
    sh, el, ha = V(.33, .76, .04), V(.55, .64, .05), V(.74, .46, .08); tip = V(.84, .31, .09)
    m.both("arm", lambda p: paddle(p, sh, el, .12, .145, .55), k=.08)
    m.both("fore", lambda p: paddle(p, el, ha, .15, .145, .42), k=.06)
    m.both("hand", lambda p: paddle(p, ha, tip, .145, .06, .40), k=.06)
    legs(m, foot=(.23, .075, .1), fr=(.155, .082, .205), leg=.125, hips=.34)
    # the shell: a dome of raised plates, and a pale rim
    C, R = V(0, .62, -.13), V(.60, .60, .42); dirs = [V(0, .05, -1)] + [V(np.cos(a) * .72, np.sin(a) * .72, -.62) for a in np.arange(6) * np.pi / 3 + np.pi / 6] + [V(np.cos(a), np.sin(a), -.10) for a in np.arange(12) * np.pi / 6 + np.pi / 12]
    plates = cKDTree(np.array([q / np.linalg.norm(q) for q in dirs]))
    def edge(p): q = (p - C) / R; q = q / np.maximum(norm(q), 1e-6)[:, None]; dd = plates.query(q, k=2)[0]; return dd[:, 1] - dd[:, 0]       # 0 in the grooves between the plates
    def dome(p): return both(ell(p, C, R) - .024 * ss(.0, .11, edge(p)), p[:, 2] + .055)
    m.add("spine", dome, k=.02, col="#c97a2c", fur=0, shine=.5, hard=True)
    m.add("spine", lambda p: ring(p, V(0, .62, -.075), .585, .064, (0, 0, 1)), k=.025, col="#ffe0a0", fur=0, shine=.45, hard=True)
    # a snorkel and its strap
    m.add("head", lambda p: bend(p, [V(.24, .925, .33), V(.42, .94, .20), V(.465, 1.08, .08), V(.46, 1.42, .03), V(.44, 1.60, .02)], [.034, .036, .036, .036, .036]), k=.02, col="#ff5a1f", fur=0, shine=.7, hard=True)
    m.add("head", lambda p: cone(p, V(.451, 1.51, .025), V(.44, 1.605, .02), .052, .052), k=.006, col="#1f62e6", fur=0, shine=.6, hard=True)
    m.add("head", lambda p: both(np.abs(ell(p, V(0, 1.10, .10), V(.335, .30, .31)) - .012) - .013, both(np.abs(p[:, 1] - 1.20 - p[:, 2] * .10) - .026, p[:, 2] - .16)), k=.004, col="#1f62e6", fur=0, shine=.5, hard=True)
    m.add("tail1", lambda p: cone(p, V(0, .26, -.30), V(0, .20, -.50), .10, .06), k=.06)
    m.add("tail2", lambda p: cone(p, V(0, .20, -.50), V(0, .23, -.64), .06, .018), k=.05)
    m.bones.update(armL=sh, foreL=el, handL=ha, tail1=V(0, .26, -.28), tail2=V(0, .20, -.48))
    m.pale = dict(x=.33, y=.50, h=.36)
    def paint(v, col, near):
        if v[:, 2].min() < -.45 and v[:, 1].max() > 1.3 and len(v) < 4000:                                        # shell and snorkel
            on = ss(.4, .7, near(0)); g = edge(v)
            return mix(mix(col, "#6e3512", on * ss(.10, .0, g)), "#f0a845", on * ss(.22, .42, g) * .8)
        s = ss(.53, .60, noise(v, 8, 7)) * both(ss(-.05, .3, -v[:, 2]), ss(.36, .48, np.abs(v[:, 0]))); col = mix(col, "#2c8f45", s)
        return mix(col, "#2c8f45", .8 * ss(1.20, 1.30, v[:, 1]) * ss(.48, .55, noise(v, 7, 2)))
    m.paint = paint
    m.eye = dict(x=.158, y=1.175, z=.285, r=.146, iris="#8a4a14"); m.mouth = dict(y=.945, w=.185); m.nose = dict(y=1.05, r=0, c="#17703a")
    m.meta = dict(wear=dict(tank=[0, .66, -.66], bag=[.50, .34, .26]))
    return m

run((blue, red, yellow, green), "Deep Dive build-divers.py", 7500, 3600)
