"""Clay for 3D games: smoothly blended shapes -> an even mesh with colour, soft shadow and glow -> one small .glb.
A thing is a dict of parts, each part its own node (so a jaw, a fin or a shell can turn by itself):
    part("jaw", pivot, solid(p) -> distance, paint(p, n, d) -> (rgb, glow, shine), step, triangles)
In the file: COLOR_0 = colour + glow (alpha), TEXCOORD_0 = (soft shadow in the creases, shine). Facing +z, up +y.
Used by build-sea.py. Needs: uv venv v && uv pip install --python v/bin/python bpy scipy scikit-image"""
import json, struct, numpy as np, bpy
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates

V = lambda *a: np.array(a, float)
hexc = lambda h: (np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255) ** 2.2
norm = lambda v: np.sqrt((v * v).sum(-1))
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(p, s, seed=0):
    r = np.random.default_rng(seed).random((24, 24, 24))
    return map_coordinates(r, ((p * s) % 24).T, order=1, mode="grid-wrap")
def mix(a, b, t): t = np.asarray(t); t = t[:, None] if t.ndim else t; return a * (1 - t) + b * t

# distance from points p (n,3) to a surface
def ell(p, c, r):
    q = np.abs(p - V(*c)) / V(*r); k = norm(q); return (k - 1) * np.min(r) * np.clip(1.15 - .15 * k, .6, 1)
def cone(p, a, b, ra, rb):
    a, b = V(*a), V(*b); ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); return norm(p - a - t[:, None] * ab) - (ra + (rb - ra) * t)
def bend(p, pts, rs): return np.min([cone(p, pts[i], pts[i + 1], rs[i], rs[i + 1]) for i in range(len(pts) - 1)], axis=0)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def blend(k, *d):
    o = d[0]
    for x in d[1:]: o = smin(o, x, k)
    return o
mirror = lambda p: np.abs(p[:, 0:1]) * V(1, 0, 0) + p * V(0, 1, 1)

def grad(f, p, e=.004): return (lambda g: g / np.maximum(norm(g), 1e-9)[:, None])(np.stack([f(p + e * V(*np.eye(3)[j])) - f(p - e * V(*np.eye(3)[j])) for j in range(3)], -1))

def part(name, solid, paint, lo, hi, step, tris, pivot=(0, 0, 0), shade=None, reach=.24):
    """marching cubes, fewer triangles, then every point is pushed exactly onto the surface again"""
    ax = [np.arange(lo[i], hi[i], step) for i in range(3)]; G = np.stack(np.meshgrid(*ax, indexing="ij"), -1); sh = G.shape[:3]
    d = np.concatenate([solid(c) for c in np.array_split(G.reshape(-1, 3), max(1, G.size // 600000))]).reshape(sh)
    v, f, *_ = marching_cubes(d, 0, spacing=(step,) * 3); v += V(*lo)
    me = bpy.data.meshes.new("m"); me.from_pydata(v.tolist(), [], f.tolist()); me.validate(); me.update(); ob = bpy.data.objects.new("m", me); bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob; ob.select_set(True); md = ob.modifiers.new("d", "DECIMATE"); md.ratio = min(1, tris / len(f)); bpy.ops.object.modifier_apply(modifier="d")
    me = ob.data; me.calc_loop_triangles(); v = np.array([x.co for x in me.vertices]); f = np.array([t.vertices for t in me.loop_triangles]); bpy.data.objects.remove(ob, do_unlink=True)
    for _ in range(3): n = grad(solid, v, step * .3); v = v - n * np.clip(solid(v), -step * .5, step * .5)[:, None]
    n = grad(solid, v, step * .3); fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    if (fn * n[f].mean(1)).sum() < 0: f = f[:, ::-1]
    rgb, glow, shine = paint(v, n); ao = np.ones(len(v)); S = shade or solid
    for h, k in ((.03, 1.5), (.07, 1.4), (.14, 1.1), (.24, .8)): h = h * reach / .24; ao -= k * np.maximum(0, h - S(v + n * h)) / h * .25
    z = np.zeros(len(v)); return dict(name=name, pivot=V(*pivot), v=v - V(*pivot), n=n, f=f, c=np.c_[np.clip(rgb, 0, 1), np.clip(glow + z, 0, 1)], uv=np.c_[np.clip(ao, .15, 1), np.clip(shine + z, 0, 1)])

def join(name, *parts):
    off = np.cumsum([0] + [len(p["v"]) for p in parts]); o = {k: np.concatenate([p[k] for p in parts]) for k in ("n", "c", "uv")}
    return dict(o, name=name, pivot=parts[0]["pivot"], v=np.concatenate([p["v"] + p["pivot"] - parts[0]["pivot"] for p in parts]), f=np.concatenate([p["f"] + q for p, q in zip(parts, off)]))

def save(path, parts, parents={}, **meta):
    blobs, views, acc, nodes, meshes = b"", [], [], [], []
    def put(a, ct, ty, norm_=False, target=34962, mm=False, stride=0):
        nonlocal blobs
        raw = a.tobytes(); views.append(dict(buffer=0, byteOffset=len(blobs), byteLength=len(raw), target=target, **(dict(byteStride=stride) if stride else {})))
        d = dict(bufferView=len(views) - 1, componentType=ct, count=len(a), type=ty)
        if norm_: d["normalized"] = True
        if mm: d["min"], d["max"] = a.min(0).tolist(), a.max(0).tolist()
        acc.append(d); blobs += raw + b"\0" * (-len(raw) % 4); return len(acc) - 1
    names = [p["name"] for p in parts]
    for p in parts:
        at = dict(POSITION=put(p["v"].astype("<f4"), 5126, "VEC3", mm=True), NORMAL=put(np.c_[np.round(p["n"] * 127), np.zeros(len(p["n"]))].astype("i1"), 5120, "VEC3", True, stride=4),
                  COLOR_0=put(np.round(p["c"] * 65535).astype("<u2"), 5123, "VEC4", True), TEXCOORD_0=put(np.c_[np.round(p["uv"] * 255), np.zeros((len(p["uv"]), 2))].astype("u1"), 5121, "VEC2", True, stride=4))
        meshes.append(dict(primitives=[dict(attributes=at, indices=put(p["f"].astype("<u2").ravel(), 5123, "SCALAR", target=34963))]))
        up = parts[names.index(parents[p["name"]])]["pivot"] if p["name"] in parents else 0; nodes.append(dict(name=p["name"], mesh=len(meshes) - 1, translation=(p["pivot"] - up).tolist()))
    for k, u in parents.items(): nodes[names.index(u)].setdefault("children", []).append(names.index(k))
    g = dict(asset=dict(version="2.0", generator="PEA sculpt.py"), extensionsUsed=["KHR_mesh_quantization"], extensionsRequired=["KHR_mesh_quantization"], scene=0, scenes=[dict(nodes=[i for i, k in enumerate(names) if k not in parents], extras=meta)],
             nodes=nodes, meshes=meshes, buffers=[dict(byteLength=len(blobs))], bufferViews=views, accessors=acc)
    j = json.dumps(g, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4)
    with open(path, "wb") as o: o.write(struct.pack("<III", 0x46546C67, 2, 28 + len(j) + len(blobs)) + struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(blobs), 0x004E4942) + blobs)
    print(path.split("/")[-1], [(p["name"], len(p["v"]), len(p["f"])) for p in parts], (28 + len(j) + len(blobs)) // 1024, "KB", flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
