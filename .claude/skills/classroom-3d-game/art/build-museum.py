"""Sculpts the marble statue of The Forger's museum: a proud little dinosaur on a round foot.
Run:  v/bin/python build-museum.py <out-folder>"""
import sys; from sculpt import *
OUT = sys.argv[1]
def body(p):
    q = mirror(p)
    head = blend(.07, ell(p, (0, 1.02, .02), (.24, .23, .26)), ell(p, (0, .97, .28), (.175, .13, .22)), cone(q, (.10, 1.16, .10), (.12, 1.17, .16), .07, .05))
    mouth = smax(ell(p, (0, .885, .36), (.24, .030, .26)), -p[:, 2] + .08, .01)
    neck = bend(p, [(0, .92, -.08), (0, .70, -.12), (0, .46, -.02), (0, .30, 0)], [.17, .165, .23, .27])
    spikes = np.min([cone(p, (0, y, z), (0, y + a, z - b), .06, .008) for y, z, a, b in ((1.22, -.08, .13, .05), (1.08, -.23, .08, .13), (.90, -.27, .05, .14), (.72, -.28, .03, .14), (.54, -.24, .02, .13))], axis=0)
    arm = blend(.04, cone(q, (.21, .50, .12), (.23, .42, .26), .06, .05), cone(q, (.23, .42, .26), (.17, .47, .34), .048, .035))
    d = smax(blend(.06, head, neck, spikes, arm), -mouth, .02)
    teeth = np.min([cone(q, (x, .90, z), (x, .845, z), .020, .004) for x, z in ((.045, .485), (.10, .46), (.135, .40), (.15, .33))], axis=0)
    foot = np.minimum(np.maximum(np.hypot(p[:, 0], p[:, 2]) - .30, np.abs(p[:, 1] - .16) - .05), np.maximum(np.hypot(p[:, 0], p[:, 2]) - .36, np.abs(p[:, 1] - .06) - .06)) - .015
    eye = ell(q, (.165, 1.10, .165), (.055, .06, .055))
    return blend(.02, np.minimum(np.minimum(d, teeth), eye), foot)
def paint(p, n):
    v = np.abs(np.sin(9 * p[:, 0] + 7 * p[:, 1] + 5 * noise(p, 5, 2) + 4 * noise(p, 11, 5))); return mix(V(.86, .84, .80), V(.52, .53, .58), ss(.12, .0, v) * .7 + .16 * noise(p, 30, 1)), 0, .75
save(f"{OUT}/statue.glb", [part("statue", body, paint, (-.55, -.05, -.60), (.55, 1.50, .65), .014, 7000)])
