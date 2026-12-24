"""The workshop for characters: turns a list of blended shapes into one skinned .glb that ../lib/friends.js can move.
Every body is a mathematical sculpture (smoothly blended shapes), so arms grow out of shoulders like clay; Blender turns it
into an even mesh. Each shape knows its bone, so the skin follows the skeleton without hand-painting.
A cast is one file that imports this one: build-climbers.py (Lava Climb), build-divers.py (Deep Dive).
In the file: COLOR_0 = colour + fur length (alpha), TEXCOORD_0 = (soft shadow in the creases, shine). Facing +z, feet on y = 0."""
import sys, json, struct, time, numpy as np, bpy
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates

V = lambda *a: np.array(a, float)
hexc = lambda h: (np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255) ** 2.2
norm = lambda v: np.sqrt((v * v).sum(-1))

# ---- shapes: distance from points p (n,3) to a surface
def ell(p, c, r, pw=2.0):
    q = np.abs(p - c) / r
    k = (q ** pw).sum(-1) ** (1 / pw)
    return (k - 1) * np.min(r) * np.clip(1.15 - .15 * k, .6, 1)
def cone(p, a, b, ra, rb):
    ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1)
    return norm(p - a - t[:, None] * ab) - (ra + (rb - ra) * t)
def bend(p, pts, rs):
    return np.min([cone(p, pts[i], pts[i + 1], rs[i], rs[i + 1]) for i in range(len(pts) - 1)], axis=0)
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)

class Monster:
    def __init__(s, name):
        s.name, s.soft, s.hard, s.bones = name, [], [], {}
        s.box = (V(-1.02, -.03, -1.15), V(1.02, 1.75, .66))              # everything must fit in here
        s.pale = dict(x=.31, y=.50, h=.30)                              # the light patch on the tummy
        s.crisp = False                                                 # True: painted parts keep clean edges and pure colours
        s.parent, s.meta, s.paint = {}, {}, lambda v, col, near: col    # other bones' parents; more for the page (what it wears); its own colours
    def add(s, bone, f, k=.08, col=None, fur=None, shine=0.0, hard=False): (s.hard if hard else s.soft).append((bone, f, k, col, fur, shine))
    def both(s, bone, f, **kw):
        """the same shape on the right (+x is the climber's left)"""
        s.add(bone + "L", f, **kw); s.add(bone + "R", lambda p: f(p * V(-1, 1, 1)), **kw)

def limbs(m, sh, el, ha, r, hand_col=None, hand_fur=None, foot=(.23, .075, .1), fr=(.155, .085, .215), foot_col=None, foot_fur=None, leg=.13, k=.09, hips=.34):
    arms(m, sh, el, ha, r, hand_col, hand_fur, k); legs(m, foot, fr, foot_col, foot_fur, leg, hips)
def arms(m, sh, el, ha, r, hand_col=None, hand_fur=None, k=.09):
    sh, el, ha = V(*sh), V(*el), V(*ha)
    m.both("arm", lambda p: cone(p, sh, el, r * 1.12, r), k=k)
    m.both("fore", lambda p: cone(p, el, ha, r, r * .92), k=.05)
    d = (ha - el) / np.linalg.norm(ha - el); side = np.cross(d, V(0, 0, 1)); side /= np.linalg.norm(side)
    palm = ha + d * .055
    m.both("hand", lambda p: ell(p, palm, V(1, 1, .85) * r * 1.28), k=.05, col=hand_col, fur=hand_fur)
    for a, l in ((-.62, .125), (0, .15), (.62, .125)):                      # three fingers and a thumb
        tip = palm + (d * np.cos(a) + V(0, 0, 1) * np.sin(a)) * (l + r * .35)
        m.both("hand", lambda p, tip=tip: cone(p, palm, tip, r * .62, r * .5), k=.035, col=hand_col, fur=hand_fur)
    th = palm - side * (r * 1.5 * np.sign(side[1])) * -1 + d * .03 + V(0, 0, .05)
    m.both("hand", lambda p: cone(p, palm, th, r * .6, r * .46), k=.035, col=hand_col, fur=hand_fur)
    m.bones.update(armL=sh, foreL=el, handL=ha)
def legs(m, foot=(.23, .075, .1), fr=(.155, .085, .215), foot_col=None, foot_fur=None, leg=.13, hips=.34, toes=True):
    f = V(*foot)
    m.both("foot", lambda p: cone(p, V(f[0] * .82, hips, -.01), f + V(0, .03, -.05), leg * 1.1, leg), k=.1)
    m.both("foot", lambda p: ell(p, f, V(*fr)), k=.06, col=foot_col, fur=foot_fur)
    for dx in (-.085, 0, .085) if toes else ():
        t = f + V(dx, -.012, fr[2] * .86 - abs(dx) * .35)
        m.both("foot", lambda p, t=t: ell(p, t, V(.058, .056, .07)), k=.03, col=foot_col, fur=foot_fur)
    m.bones.update(footL=V(f[0], .1, 0))

# ---- sculpture -> mesh
def field(parts, p):
    d = None
    for _, f, k, *_ in parts: v = f(p); d = v if d is None else smin(d, v, k)
    return d
def grad(parts, p, e=.004):
    g = np.stack([field(parts, p + V(*(e if i == j else 0 for j in range(3)))) - field(parts, p - V(*(e if i == j else 0 for j in range(3)))) for i in range(3)], -1)
    return g / np.maximum(norm(g), 1e-9)[:, None]
def mesh(parts, faces, box, step=.0125, remesh=True):
    lo, hi = box
    ax = [np.arange(lo[i], hi[i], step) for i in range(3)]
    G = np.stack(np.meshgrid(*ax, indexing="ij"), -1); sh = G.shape[:3]
    d = field(parts, G.reshape(-1, 3)).reshape(sh)
    v, f, *_ = marching_cubes(d, 0, spacing=(step,) * 3); v += lo
    me = bpy.data.meshes.new("m"); me.from_pydata(v.tolist(), [], f.tolist()); me.validate(); me.update()
    ob = bpy.data.objects.new("m", me); bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    r = bpy.ops.object.quadriflow_remesh(target_faces=faces, use_mesh_symmetry=False, seed=2) if faces and remesh else None
    if r != {"FINISHED"}:
        md = ob.modifiers.new("d", "DECIMATE"); md.ratio = min(1, (faces or 1500) * 2 / len(f)); bpy.ops.object.modifier_apply(modifier="d")
    me = ob.data; me.calc_loop_triangles()
    v = np.array([x.co for x in me.vertices]); f = np.array([t.vertices for t in me.loop_triangles])
    bpy.data.objects.remove(ob, do_unlink=True)
    for _ in range(4): n = grad(parts, v); v = v - n * np.clip(field(parts, v), -.02, .02)[:, None]
    n = grad(parts, v)
    fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    if (fn * n[f].mean(1)).sum() < 0: f = f[:, ::-1]
    return v, n, f

ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(p, s, seed=0):
    r = np.random.default_rng(seed).random((24, 24, 24))
    return map_coordinates(r, ((p * s) % 24).T, order=1, mode="grid-wrap")

BODY = ["hips", "spine", "head"]
def finish(m, parts, faces, allparts):
    v, n, f = mesh(parts, faces, m.box, remesh=parts is m.soft)
    ds = np.stack([p[1](v) for p in parts], 1)
    w = np.exp(-np.maximum(ds, -.02) / .022); w /= w.sum(1, keepdims=True)
    # colour
    base, dark, belly, spot = (hexc(m.c[k]) for k in ("a", "b", "belly", "spot"))
    y, back = v[:, 1], ss(-.05, .3, -v[:, 2])
    col = base[None] * (1 - .55 * back[:, None]) + dark[None] * (.55 * back[:, None])
    if not m.crisp: col = m.paint(v, col, lambda part: w[:, part])
    mw = m.mouth
    b = np.minimum(1, ss(1.12, .80, (v[:, 0] / m.pale["x"]) ** 2 + ((y - m.pale["y"]) / m.pale["h"]) ** 2) + m.pale.get("mouth", 1) * ss(1.15, .85, (v[:, 0] / (mw["w"] * 1.45)) ** 2 + ((y - mw["y"] - .02) / .135) ** 2)) * ss(.02, .16, v[:, 2])
    b *= m.pale.get("k", 1)
    body = np.zeros(len(v))
    for i, p in enumerate(parts):
        if p[0] == "body" and p[3] is None: body += w[:, i]
    b = b * ss(.5, .9, body)
    col = col * (1 - b[:, None]) + hexc(m.c["belly"]) * b[:, None]
    col *= (.93 + .14 * noise(v, 17, 9))[:, None]
    fur = np.full(len(v), m.c["len"]) * (1 - .45 * b); shine = np.zeros(len(v))
    for i, p in enumerate(parts):
        k = w[:, i]
        if p[3] and not m.crisp: col = col * (1 - k[:, None]) + hexc(p[3]) * k[:, None]
        if p[4] is not None: fur = fur * (1 - k) + p[4] * k
        shine = shine * (1 - k) + p[5] * k
    if m.crisp:
        for c in dict.fromkeys(p[3] for p in parts if p[3]):
            k = ss(.34, .60, sum(w[:, i] for i, p in enumerate(parts) if p[3] == c)); col = col * (1 - k[:, None]) + hexc(c) * k[:, None]
        col = m.paint(v, col, lambda part: w[:, part])                          # near(part): how close to one part, 0..1
    # shorter fur around eyes, mouth, hands and soles, so the face reads clearly
    e = m.eye
    for sx in (-1, 1): fur *= .22 + .78 * ss(e["r"] * .95, e["r"] * 1.75, norm(v - V(sx * e["x"], e["y"], e["z"])))
    fur *= .35 + .65 * ss(.8, 1.9, np.sqrt((v[:, 0] / mw["w"]) ** 2 + ((y - mw["y"]) / .09) ** 2) + 9 * (v[:, 2] < .1))
    fur *= .25 + .75 * ss(.03, .16, y)
    for i, p in enumerate(parts):
        if p[0].startswith(("hand", "foot")): fur *= 1 - .45 * w[:, i]
    # soft shadow where the sculpture closes in on itself
    ao = np.ones(len(v))
    for h, k in ((.03, 1.5), (.07, 1.4), (.14, 1.1), (.24, .8)): ao -= k * np.maximum(0, h - field(allparts, v + n * h)) / h * .25
    ao = np.clip(ao, .15, 1)
    # bones
    names = m.names; W = np.zeros((len(v), len(names)))
    h1, h2 = ss(.30, .62, y), ss(.62, .92, y)
    for i, p in enumerate(parts):
        if p[0] == "body": W[:, names.index("hips")] += w[:, i] * (1 - h1); W[:, names.index("spine")] += w[:, i] * h1 * (1 - h2); W[:, names.index("head")] += w[:, i] * h2
        else: W[:, names.index(p[0])] += w[:, i]
    J = np.argsort(-W, 1)[:, :4]; WW = np.take_along_axis(W, J, 1); WW /= WW.sum(1, keepdims=True)
    return v, n, f, np.c_[np.clip(col, 0, 1), np.clip(fur / 1.5, 0, 1)], np.c_[ao, shine], J, WW

PARENT = dict(hips="root", spine="hips", head="spine", footL="root", footR="root", armL="spine", armR="spine", foreL="armL", foreR="armR", handL="foreL", handR="foreR", earL="head", earR="head", hornL="head", hornR="head", tuft="head", tail1="hips", tail2="tail1")
def build(m, faces, out, hard=0):
    parent = {**PARENT, **m.parent}; b = dict(root=V(0, 0, 0), hips=V(0, .30, 0), spine=V(0, .58, 0), head=V(0, .82, 0)); b.update(m.bones)
    for k in [k for k in b if k.endswith("L")]: b[k[:-1] + "R"] = b[k] * V(-1, 1, 1)
    m.names = [k for k in ["root", "hips", "spine", "head", "footL", "footR", "armL", "armR", "foreL", "foreR", "handL", "handR", "earL", "earR", "hornL", "hornR", "tuft", "tail1", "tail2"] if k in b]
    allp = m.soft + m.hard
    P = [finish(m, m.soft, faces, allp)]
    if m.hard: P.append(finish(m, m.hard, hard, allp))
    off = np.cumsum([0] + [len(p[0]) for p in P])
    f = np.concatenate([p[2] + o for p, o in zip(P, off)]); v, n, _, c, uv, J, WW = (np.concatenate([p[i] for p in P]) for i in range(7))
    # glb by hand: small integers where the eye cannot tell
    blobs, views, acc = b"", [], []
    def put(a, ct, ty, norm_=False, target=34962, mm=False):
        nonlocal blobs
        raw = a.tobytes(); views.append(dict(buffer=0, byteOffset=len(blobs), byteLength=len(raw), target=target) if target else dict(buffer=0, byteOffset=len(blobs), byteLength=len(raw)))
        d = dict(bufferView=len(views) - 1, componentType=ct, count=len(a), type=ty)
        if norm_: d["normalized"] = True
        if mm: d["min"], d["max"] = a.min(0).tolist(), a.max(0).tolist()
        acc.append(d); blobs += raw + b"\0" * (-len(raw) % 4); return len(acc) - 1
    w8 = np.round(WW * 255).astype(int); w8[:, 0] += 255 - w8.sum(1)
    at = dict(POSITION=put(v.astype("<f4"), 5126, "VEC3", mm=True), NORMAL=put(np.c_[np.round(n * 127), np.zeros(len(n))].astype("i1"), 5120, "VEC3", True),
              COLOR_0=put(np.round(c * 65535).astype("<u2"), 5123, "VEC4", True), TEXCOORD_0=put(np.c_[np.round(uv * 255), np.zeros((len(uv), 2))].astype("u1"), 5121, "VEC2", True),
              JOINTS_0=put(J.astype("u1"), 5121, "VEC4"), WEIGHTS_0=put(w8.astype("u1"), 5121, "VEC4", True))
    for k in ("NORMAL", "TEXCOORD_0"): views[acc[at[k]]["bufferView"]]["byteStride"] = 4
    idx = put(f.astype("<u2").ravel(), 5123, "SCALAR", target=34963)
    inv = np.stack([np.eye(4)] * len(m.names)); inv[:, 3, :3] = -np.stack([b[k] for k in m.names])
    ib = put(inv.astype("<f4").reshape(-1, 16), 5126, "MAT4", target=None)
    nodes = [dict(name=k, translation=(b[k] - (b[parent[k]] if k != "root" else 0)).tolist()) for k in m.names]
    for i, k in enumerate(m.names):
        if k != "root": nodes[m.names.index(parent[k])].setdefault("children", []).append(i)
    nodes.append(dict(name="body", mesh=0, skin=0))
    meta = dict(eye=m.eye, mouth=m.mouth, nose=m.nose, skin=m.c["a"], dark=m.c["b"], belly=m.c["belly"], **m.meta)
    g = dict(asset=dict(version="2.0", generator=MAKER), extensionsUsed=["KHR_mesh_quantization"], extensionsRequired=["KHR_mesh_quantization"], scene=0, scenes=[dict(nodes=[0, len(nodes) - 1], extras=meta)], nodes=nodes,
             meshes=[dict(primitives=[dict(attributes=at, indices=idx)])], skins=[dict(joints=list(range(len(m.names))), inverseBindMatrices=ib)], buffers=[dict(byteLength=len(blobs))], bufferViews=views, accessors=acc)
    j = json.dumps(g, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4)
    with open(f"{out}/{m.name}.glb", "wb") as o: o.write(struct.pack("<III", 0x46546C67, 2, 28 + len(j) + len(blobs)) + struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(blobs), 0x004E4942) + blobs)
    print(m.name, len(v), "points", len(f), "triangles", (28 + len(j) + len(blobs)) // 1024, "KB", flush=True)


def run(cast, generator, faces=4200, hard=0):
    """v/bin/python build-<cast>.py <out-folder> [one name]"""
    global MAKER; MAKER = generator
    bpy.ops.wm.read_factory_settings(use_empty=True)
    only = sys.argv[2] if len(sys.argv) > 2 else None
    for make in cast:
        if not only or only == make.__name__: build(make(), faces, sys.argv[1], hard)
