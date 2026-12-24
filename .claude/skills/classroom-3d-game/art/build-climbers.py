"""Sculpts the four Lava Climb climbers and writes one .glb each.
Run:  uv venv v && uv pip install --python v/bin/python bpy scipy scikit-image && v/bin/python build-climbers.py <out-folder> [name]"""
from workshop import *

def noisy(v): return noise(v, 5.2, 3) * .65 + noise(v, 11, 4) * .35
def mix(col, c, s): return col * (1 - s[:, None]) + hexc(c) * s[:, None]
def blue():
    m = Monster("blue"); c = m.c = dict(a="#1d6fe8", b="#0d3fae", belly="#bfe9ff", spot="#2fb6f2", len=1.0)
    m.add("body", lambda p: ell(p, V(0, .66, 0), V(.475, .47, .42)), k=.1)
    m.add("body", lambda p: ell(p, V(0, .92, .01), V(.40, .33, .36)), k=.16)
    m.add("body", lambda p: ell(p, V(0, .80, .33), V(.21, .13, .12)), k=.1)                      # cheeks and muzzle
    limbs(m, (.40, .74, .0), (.60, .60, .02), (.74, .45, .06), .088, foot_col="#0d3fae")
    m.both("ear", lambda p: ell(p, V(.33, 1.19, -.03), V(.155, .165, .075)), k=.07)
    m.both("ear", lambda p: ell(p, V(.335, 1.19, .035), V(.095, .105, .03)), k=.02, col="#8fd8ff", fur=.35)
    m.add("tail1", lambda p: cone(p, V(0, .36, -.38), V(0, .40, -.52), .11, .11), k=.08)
    m.add("tail2", lambda p: ell(p, V(0, .44, -.60), V(.14, .14, .14)), k=.06, col="#2fb6f2")
    m.bones.update(earL=V(.27, 1.08, -.03), tail1=V(0, .36, -.36), tail2=V(0, .42, -.52))
    m.eye = dict(x=.165, y=1.00, z=.285, r=.158, iris="#7a4a18"); m.mouth = dict(y=.775, w=.17); m.nose = dict(y=.865, r=.045, c="#0b2a70")
    m.paint = lambda v, col, near: mix(col, c["spot"], ss(.60, .66, noisy(v)) * (1 - ss(-.02, .22, v[:, 2])))      # spots on the back
    return m
def red():
    m = Monster("red"); c = m.c = dict(a="#e2302a", b="#8f1220", belly="#ffb38a", spot="#8f1220", len=.62)
    m.add("body", lambda p: ell(p, V(0, .70, 0), V(.485, .46, .39), 3.1), k=.1)
    m.add("body", lambda p: ell(p, V(0, .99, 0), V(.43, .27, .35), 2.7), k=.14)
    m.add("body", lambda p: ell(p, V(0, .77, .31), V(.27, .14, .13), 2.5), k=.1)                 # strong jaw
    limbs(m, (.42, .78, 0), (.64, .64, .02), (.80, .46, .07), .105, hand_col="#a3151f", fr=(.17, .09, .22), foot=(.25, .08, .09), foot_col="#8f1220", leg=.15)
    m.both("ear", lambda p: ell(p, V(.49, 1.02, -.02), V(.12, .075, .05)), k=.06)
    horn = lambda p: bend(p, [V(.24, 1.17, .02), V(.33, 1.30, .02), V(.345, 1.43, .05), V(.31, 1.52, .09)], [.098, .078, .046, .012])
    m.both("horn", horn, k=.02, col="#ffe9c2", fur=0, shine=.75, hard=True)
    m.both("horn", lambda p: ell(p, V(.25, 1.185, .02), V(.122, .05, .122)), k=.03, col="#8f1220", fur=.8)
    for x in (-.115, .115): m.add("body", lambda p, x=x: cone(p, V(x, .705, .415), V(x * 1.04, .775, .455), .03, .008), k=.01, col="#fff6e0", fur=0, shine=.9, hard=True)
    m.add("tail1", lambda p: bend(p, [V(0, .34, -.32), V(0, .30, -.50), V(0, .40, -.66)], [.09, .062, .05]), k=.07)
    m.add("tail2", lambda p: bend(p, [V(0, .40, -.66), V(0, .58, -.74), V(0, .70, -.72)], [.05, .045, .045]), k=.05)
    m.add("tail2", lambda p: ell(p, V(0, .76, -.71), V(.085, .125, .085)), k=.05, col="#8f1220", fur=1.5)
    m.bones.update(earL=V(.42, 1.0, -.02), hornL=V(.24, 1.15, .02), tail1=V(0, .34, -.32), tail2=V(0, .42, -.66))
    m.eye = dict(x=.165, y=1.02, z=.268, r=.150, iris="#2e7d32"); m.mouth = dict(y=.745, w=.21); m.nose = dict(y=.865, r=.04, c="#5a0a14")
    m.paint = lambda v, col, near: mix(col, c["spot"], .8 * (ss(.35, .6, np.sin(v[:, 1] * 21 + noise(v, 4, 1) * 3)) * ss(.02, .2, -v[:, 2] + np.abs(v[:, 0]) * .55 - .1)))   # stripes
    return m
def yellow():
    m = Monster("yellow"); c = m.c = dict(a="#ffc414", b="#f08a00", belly="#fff3b8", spot="#ff9d0a", len=.85)
    m.add("body", lambda p: ell(p, V(0, .56, 0), V(.375, .33, .35)), k=.1)
    m.add("body", lambda p: ell(p, V(0, .98, 0), V(.345, .37, .325)), k=.24)
    m.add("body", lambda p: ell(p, V(0, .90, .285), V(.17, .10, .10)), k=.08)
    limbs(m, (.31, .72, 0), (.50, .60, .02), (.66, .47, .06), .066, hand_col="#ff8a1e", hand_fur=0, foot=(.17, .06, .11), fr=(.13, .062, .21), foot_col="#ff8a1e", foot_fur=0, leg=.078)
    for i, (x, z, h, r) in enumerate(((0, 0, .36, .062), (-.09, -.03, .25, .052), (.10, -.03, .27, .052))):
        m.add("tuft", lambda p, x=x, z=z, h=h, r=r: bend(p, [V(x * .5, 1.28, z), V(x * 1.4, 1.28 + h * .55, z - .02), V(x * 2.4 + .05, 1.28 + h, z + .05)], [r, r * 1.0, r * .35]), k=.05, col="#ff9d0a", fur=1.1)
    m.both("ear", lambda p: ell(p, V(.36, 1.07, -.03), V(.08, .10, .05)), k=.05, col="#ff9d0a")
    m.add("tail1", lambda p: cone(p, V(0, .40, -.28), V(0, .46, -.42), .085, .07), k=.07)
    m.add("tail2", lambda p: ell(p, V(0, .54, -.48), V(.075, .13, .075)), k=.05, col="#ff9d0a", fur=1.3)
    m.bones.update(earL=V(.32, 1.05, -.03), tuft=V(0, 1.28, 0), tail1=V(0, .40, -.27), tail2=V(0, .47, -.42))
    m.eye = dict(x=.148, y=1.085, z=.232, r=.150, iris="#2a6fb8"); m.mouth = dict(y=.875, w=.135); m.nose = dict(y=.955, r=.034, c="#b85a00"); m.pale = dict(x=.24, y=.50, h=.30, k=.8)
    return m
def green():
    m = Monster("green"); c = m.c = dict(a="#3fae3a", b="#17703a", belly="#e9f5a6", spot="#17703a", len=0.0)
    m.add("body", lambda p: ell(p, V(0, .52, 0), V(.45, .40, .40)), k=.1)
    m.add("body", lambda p: ell(p, V(0, .97, .02), V(.335, .27, .315)), k=.24)
    m.add("body", lambda p: ell(p, V(0, .885, .33), V(.215, .125, .15)), k=.09)                 # snout
    limbs(m, (.34, .68, .02), (.53, .55, .05), (.67, .42, .11), .078, foot=(.24, .08, .1), fr=(.16, .085, .22), leg=.14)
    m.both("ear", lambda p: bend(p, [V(.27, 1.08, -.06), V(.42, 1.17, -.10), V(.52, 1.16, -.12)], [.06, .05, .012]), k=.05, col="#8ed14a")
    m.add("tail1", lambda p: bend(p, [V(0, .32, -.28), V(0, .20, -.55), V(.03, .15, -.74)], [.21, .135, .09]), k=.12)
    m.add("tail2", lambda p: bend(p, [V(.03, .15, -.74), V(.08, .20, -.95), V(.10, .34, -1.05)], [.09, .055, .02]), k=.06)
    spikes = (("body", 1.21, -.05, .16, 0, 1), ("body", 1.10, -.235, .17, .5, 1), ("body", .90, -.32, .18, .9, 1), ("body", .68, -.385, .18, 1.15, 1.05), ("tail1", .47, -.44, .16, .8, 1), ("tail1", .32, -.60, .13, .55, .85), ("tail2", .22, -.80, .10, .45, .7))
    for b, y, z, h, a, w in spikes:
        n = V(0, np.cos(a), -np.sin(a)); base = V(0, y, z)
        m.add(b, lambda p, base=base, n=n, h=h, w=w: ell(p, base + n * h * .22, V(.045, .115, .115) * w) if False else cone(p * V(1.9, 1, 1), base, base + n * h, .095 * w, .012), k=.02, col="#ff9a1f", fur=0, shine=.6, hard=True)
    m.bones.update(earL=V(.27, 1.08, -.06), tail1=V(0, .32, -.26), tail2=V(.03, .15, -.72))
    m.eye = dict(x=.158, y=1.055, z=.232, r=.150, iris="#c4561a"); m.mouth = dict(y=.845, w=.19); m.nose = dict(y=.955, r=.0, c="#17703a")
    m.paint = lambda v, col, near: mix(col, c["spot"], ss(.62, .68, noise(v, 8, 7)) * ss(-.05, .3, -v[:, 2]))
    return m

run((blue, red, yellow, green), "Lava Climb build-climbers.py")
