import bpy, bmesh, math, os
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
MODELS = os.path.abspath(os.path.join(HERE, '..', 'assets', 'models'))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = bpy.context.collection


def mat(name, color, rough=0.45, metal=0.0, emit=None, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (color[0], color[1], color[2], 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        for key in ('Emission Color', 'Emission'):
            if key in b.inputs:
                b.inputs[key].default_value = (emit[0], emit[1], emit[2], 1)
                break
        if 'Emission Strength' in b.inputs:
            b.inputs['Emission Strength'].default_value = 1.1
    if alpha < 1.0:
        b.inputs['Alpha'].default_value = alpha
        m.blend_method = 'BLEND'
    return m


GLASS = mat('glass', (0.085, 0.135, 0.185), 0.05, 0.0, alpha=0.80)
RUBBER = mat('rubber', (0.035, 0.035, 0.04), 0.95, 0.0)
RIM = mat('rim', (0.50, 0.51, 0.53), 0.36, 0.08)
CHROME = mat('chrome', (0.78, 0.80, 0.82), 0.24, 0.12)
DARK = mat('dark', (0.05, 0.05, 0.055), 0.62, 0.0)
GREY = mat('bumper', (0.30, 0.305, 0.315), 0.55, 0.0)
INNER = mat('interior', (0.075, 0.075, 0.08), 0.80, 0.0)
LIGHT = mat('headlight', (0.58, 0.60, 0.60), 0.30, 0.0, emit=(0.18, 0.18, 0.16))
TAIL = mat('taillight', (0.45, 0.02, 0.02), 0.20, 0.0, emit=(0.50, 0.03, 0.02))
PLATE = mat('plate', (0.86, 0.86, 0.80), 0.55, 0.0)


def obj_from(name, verts, faces, materials, face_mat=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    ob = bpy.data.objects.new(name, me)
    col.objects.link(ob)
    for m in materials:
        me.materials.append(m)
    if face_mat:
        for i, p in enumerate(me.polygons):
            p.material_index = face_mat(i)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = False
    return ob


def box(name, c, s, material, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c)
    ob = bpy.context.object
    ob.name = name
    ob.scale = (s[0], s[1], s[2])
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.materials.append(material)
    if bevel > 0:
        md = ob.modifiers.new('bev', 'BEVEL')
        md.width = bevel
        md.segments = 2
        md.limit_method = 'ANGLE'
        md.angle_limit = math.radians(40)
    return ob


def lathe(name, profile, material, seg=16, axis='X'):
    verts, faces = [], []
    n = len(profile)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        ca, sa = math.cos(a), math.sin(a)
        for (ax, r) in profile:
            if axis == 'X':
                verts.append((ax, r * ca, r * sa))
            else:
                verts.append((r * ca, r * sa, ax))
    for i in range(seg):
        i2 = (i + 1) % seg
        for j in range(n - 1):
            faces.append((i * n + j, i2 * n + j, i2 * n + j + 1, i * n + j + 1))
    return obj_from(name, verts, faces, [material])


BODY_K = [(0.00, 0.00), (0.60, 0.00), (0.90, 0.015), (0.975, 0.30), (1.000, 0.60),
          (0.990, 0.855), (0.975, 0.900), (0.955, 0.960), (0.930, 0.990), (0.880, 0.968),
          (0.840, 0.966), (0.700, 0.966), (0.000, 0.966)]
CAB_X = [0.000, 0.600, 0.900, 0.975, 1.000, 0.998, 1.000, 0.965,
         0.910, 0.855, 0.840, 0.840, 0.000]
CAB_Z = [None, None, None, 0.300, 0.600, 0.790, 0.820, 0.960,
         1.100, 1.240, 1.330, 1.400, 1.420]
CAB_BELT, CAB_H = 0.820, 0.600


def prof_body(hw, zb, zt):
    return [(fx * hw, zb + fz * (zt - zb)) for fx, fz in BODY_K]


def prof_cabin(hw, zb, zt):
    k = (zt - CAB_BELT) / CAB_H
    xs = hw / 0.890
    pts = [(0.000, zb), (0.600 * xs, zb), (0.900 * xs, zb + 0.02)]
    for i in range(3, len(CAB_X)):
        zz = CAB_Z[i]
        z = zz if zz <= CAB_BELT else CAB_BELT + (zz - CAB_BELT) * k
        pts.append((CAB_X[i] * xs, z))
    return pts


def interp(pts, y):
    if y >= pts[0][0]:
        return pts[0][1:]
    for a, b in zip(pts, pts[1:]):
        if b[0] <= y <= a[0]:
            f = (a[0] - y) / (a[0] - b[0]) if a[0] != b[0] else 0.0
            return tuple(a[k] + (b[k] - a[k]) * f for k in range(1, len(a)))
    return pts[-1][1:]


def build(cfg):
    plan = cfg['plan']
    top = cfg['top']
    sill = cfg.get('sill', 0.34)
    WR, TW = cfg['wr'], cfg['tw']
    arch_r = WR + 0.06
    axles = cfg['axles']
    hwmax = max(h for _, h in plan)

    def zb_at(y):
        for cy in axles:
            d = abs(y - cy)
            if d < arch_r:
                return WR + math.sqrt(max(0.0, arch_r * arch_r - d * d))
        return sill

    ys = [p[0] for p in top]
    for cy in axles:
        for d in (0.99, 0.965, 0.925, 0.865, 0.790, 0.700, 0.595, 0.470, 0.335, 0.185, 0.0):
            for s in ((-1, 1) if d else (1,)):
                ys.append(cy + s * d * arch_r)
    ys = sorted(set(round(y, 4) for y in ys), reverse=True)

    rings = []
    for y in ys:
        hw = interp(plan, y)[0]
        zt, t = interp(top, y)
        a = prof_body(hw, zb_at(y), zt)
        if t > 0.001:
            b = prof_cabin(hw, zb_at(y), zt)
            a = [(a[i][0] + (b[i][0] - a[i][0]) * t, a[i][1] + (b[i][1] - a[i][1]) * t)
                 for i in range(len(a))]
        pts = list(a) + [(-x, z) for (x, z) in reversed(a[1:-1])]
        rings.append((y, pts, zt))

    NV = len(rings[0][1])
    NR = len(rings)
    if os.environ.get('DIAGZ'):
        print('RINGZ', cfg['name'], [(round(r[0], 2), round(min(z for (x, z) in r[1]), 2)) for r in rings][:14])
    verts = []
    for (y, pts, zt) in rings:
        for (x, z) in pts:
            verts.append((x, y, z))
    faces = []
    for i in range(NR - 1):
        for j in range(NV):
            j2 = (j + 1) % NV
            faces.append((i * NV + j, i * NV + j2, (i + 1) * NV + j2, (i + 1) * NV + j))
    faces.append(tuple(range(NV - 1, -1, -1)))
    faces.append(tuple((NR - 1) * NV + j for j in range(NV)))

    pc = cfg['pcol']
    paint = mat(cfg['name'] + '_p', pc, 0.42, 0.03)
    paint_d = mat(cfg['name'] + '_pd', (pc[0] * 0.88, pc[1] * 0.88, pc[2] * 0.88), 0.45, 0.03)
    belt = cfg['belt']
    wind, back = cfg['wind'], cfg['back']
    sides = [(y0 - 0.075, y1 + 0.075) for (y0, y1) in cfg['side']]

    def face_n(f):
        vs = [verts[k] for k in faces[f]]
        ax, ay, az = vs[1][0] - vs[0][0], vs[1][1] - vs[0][1], vs[1][2] - vs[0][2]
        bx, by, bz = vs[2][0] - vs[0][0], vs[2][1] - vs[0][1], vs[2][2] - vs[0][2]
        nx = ay * bz - az * by
        ny = az * bx - ax * bz
        nz = ax * by - ay * bx
        L = math.sqrt(nx * nx + ny * ny + nz * nz) or 1.0
        return nx / L, ny / L, nz / L

    def body_mat(f):
        if f >= (NR - 1) * NV:
            return 0
        i, j = f // NV, f % NV
        ym = 0.5 * (rings[i][0] + rings[i + 1][0])
        m = min(j, NV - 1 - j)
        if m == 0:
            return 2
        fz = [verts[k][2] for k in faces[f]]
        zmin, zmax = min(fz), max(fz)
        zc = sum(fz) / len(fz)
        if zc < sill - 0.06:
            return 2
        if abs(face_n(f)[0]) < 0.80:
            for cy in axles:
                if abs(ym - cy) < arch_r + 0.02 and zmin < zb_at(ym) + 0.035:
                    return 2
        if wind[0] >= ym >= wind[1] and rings[i + 1][2] > belt + 0.18:
            return 1 if (8 <= m <= 11 and zmin >= belt - 0.02) else 0
        if back[0] >= ym >= back[1] and rings[i + 1][2] > belt + 0.18:
            return 1 if (8 <= m <= 11 and zmin >= belt - 0.02) else 0
        if 6 <= m <= 9:
            for (y0, y1) in sides:
                if y0 >= ym >= y1:
                    return 1
        return 0

    objs = []
    body = obj_from(cfg['name'] + '_body', verts, faces, [paint, GLASS, DARK], body_mat)
    for pp in body.data.polygons:
        pp.use_smooth = True
    body.data.use_auto_smooth = True
    body.data.auto_smooth_angle = math.radians(30)
    body.data.update()
    md = body.modifiers.new('bev', 'BEVEL')
    md.width = 0.012
    md.segments = 2
    md.limit_method = 'ANGLE'
    md.angle_limit = math.radians(26)
    objs.append(body)

    yF, yR = cfg['yF'], cfg['yR']
    bw = hwmax * 1.94
    bz = sill + 0.15
    objs.append(box('bumper_r', (0, yR + 0.10, bz - 0.015), (bw * 0.98, 0.09, 0.13), paint_d, 0.03))
    hz = cfg.get('head_z', belt - 0.04)
    face = cfg['face']
    for sx in (0.97, -0.97):
        objs.append(box('mirror', (sx * hwmax * 1.02, wind[0] - 0.02, belt + 0.14),
                        (0.085, 0.13, 0.085), paint, 0.02))
    if face == 'sedan':
        # sedan nose: wide low grille, two thin bars, no wide body slab under it
        objs.append(box('brow_s', (0, yF + 0.008, 0.785), (hwmax * 1.40, 0.030, 0.060), paint, 0.006))
        objs.append(box('grille', (0, yF + 0.002, 0.675), (hwmax * 1.115, 0.008, 0.130), DARK, 0.004))
        for dz in (0.033, -0.033):
            objs.append(box('gbar', (0, yF + 0.010, 0.675 + dz), (hwmax * 1.06, 0.010, 0.015), CHROME, 0.003))
        for sx in (1, -1):
            objs.append(box('hls', (sx * hwmax * 0.52, yF + 0.004, 0.675), (0.36, 0.010, 0.170), DARK, 0.004))
            objs.append(box('hl', (sx * hwmax * 0.52, yF + 0.012, 0.675), (0.30, 0.012, 0.110), LIGHT, 0.004))
            objs.append(box('tl', (sx * hwmax * 0.68, yR + 0.05, hz), (0.26, 0.05, 0.07), TAIL, 0.01))
        objs.append(box('bumper_s', (0, yF + 0.008, 0.500), (hwmax * 1.40, 0.035, 0.160), paint, 0.008))
        objs.append(box('plate_fs', (0, yF + 0.024, 0.500), (0.34, 0.008, 0.080), PLATE, 0.003))
        objs.append(box('intake_s', (0, yF + 0.002, 0.375), (0.62, 0.008, 0.070), DARK, 0.004))
    elif face == 'hatch':
        # hatch nose: small high grille over a big lower mouth, same depth layering
        objs.append(box('brow_h', (0, yF + 0.008, 0.755), (hwmax * 1.35, 0.030, 0.055), paint, 0.006))
        objs.append(box('grille', (0, yF + 0.002, 0.675), (hwmax * 0.62, 0.008, 0.070), DARK, 0.004))
        for sx in (1, -1):
            objs.append(box('hls', (sx * hwmax * 0.50, yF + 0.004, 0.675), (0.30, 0.010, 0.150), DARK, 0.004))
            objs.append(box('hl', (sx * hwmax * 0.50, yF + 0.012, 0.675), (0.24, 0.012, 0.100), LIGHT, 0.004))
            objs.append(box('tl', (sx * hwmax * 0.72, yR + 0.05, hz), (0.22, 0.05, 0.10), TAIL, 0.01))
        objs.append(box('mouth', (0, yF + 0.002, 0.520), (hwmax * 1.15, 0.008, 0.160), DARK, 0.004))
        objs.append(box('bumper_h', (0, yF + 0.008, 0.395), (hwmax * 1.35, 0.035, 0.110), paint, 0.008))
        objs.append(box('plate_fh', (0, yF + 0.024, 0.395), (0.34, 0.008, 0.070), PLATE, 0.003))
    elif face == 'pickup':
        # pickup nose: taller than the sedan, tall grille split into three wide slats
        objs.append(box('brow_p', (0, yF + 0.008, 0.875), (hwmax * 1.40, 0.030, 0.060), paint, 0.006))
        objs.append(box('grille', (0, yF + 0.002, 0.715), (hwmax * 0.955, 0.008, 0.240), DARK, 0.004))
        for dz in (0.080, -0.080):
            objs.append(box('gslat', (0, yF + 0.010, 0.715 + dz), (hwmax * 0.92, 0.010, 0.020), CHROME, 0.003))
        for sx in (1, -1):
            objs.append(box('hls', (sx * hwmax * 0.52, yF + 0.004, 0.715), (0.32, 0.010, 0.200), DARK, 0.004))
            objs.append(box('hl', (sx * hwmax * 0.52, yF + 0.012, 0.715), (0.26, 0.012, 0.140), LIGHT, 0.004))
            objs.append(box('tl', (sx * hwmax * 0.76, yR + 0.05, hz), (0.16, 0.05, 0.18), TAIL, 0.01))
        objs.append(box('bumper_p', (0, yF + 0.008, 0.500), (hwmax * 1.40, 0.035, 0.200), paint, 0.008))
        objs.append(box('plate_fp', (0, yF + 0.024, 0.500), (0.34, 0.008, 0.080), PLATE, 0.003))
        objs.append(box('intake_p', (0, yF + 0.002, 0.375), (0.66, 0.008, 0.070), DARK, 0.004))
    else:
        # four depth levels so the nose reads at 13 m: brow +0.040, bumper +0.035,
        # lamps +0.020, grille/intake +0.008 (all measured from the nose plane yF)
        objs.append(box('brow', (0, yF + 0.010, 1.057), (hwmax * 1.98, 0.060, 0.055), paint, 0.006))
        objs.append(box('vent', (0, yF + 0.004, 0.905), (hwmax * 1.50, 0.008, 0.220), DARK, 0.004))
        for dz in (0.055, -0.055):
            objs.append(box('vbar', (0, yF + 0.012, 0.905 + dz), (hwmax * 1.42, 0.010, 0.020), CHROME, 0.003))
        for sx in (1, -1):
            objs.append(box('hls', (sx * hwmax * 0.80, yF + 0.006, 0.905), (0.34, 0.010, 0.200), DARK, 0.004))
            objs.append(box('hl', (sx * hwmax * 0.80, yF + 0.014, 0.905), (0.28, 0.012, 0.140), LIGHT, 0.004))
            objs.append(box('tl', (sx * hwmax * 0.82, yR + 0.07, 1.02), (0.16, 0.05, 0.34), TAIL, 0.01))
        objs.append(box('bumper_v', (0, yF + 0.010, 0.610), (hwmax * 1.90, 0.050, 0.220), paint, 0.008))
        objs.append(box('plate_fv', (0, yF + 0.004, 0.460), (0.34, 0.008, 0.080), PLATE, 0.003))
        objs.append(box('intake', (0, yF + 0.004, 0.380), (0.90, 0.008, 0.080), DARK, 0.004))
        # rear door seams so the back of the van is not one blank panel
        objs.append(box('rseam_v', (0, yR + 0.045, 1.05), (0.035, 0.04, 0.75), DARK, 0.004))
        objs.append(box('rseam_h', (0, yR + 0.045, 1.46), (hwmax * 1.55, 0.04, 0.03), DARK, 0.004))
    objs.append(box('plate_r', (0, yR + 0.03, bz), (0.34, 0.02, 0.10), PLATE))
    if cfg.get('bed'):
        y0, y1, z = cfg['bed']
        bl = abs(y1 - y0)
        by = (y0 + y1) * 0.5
        rh = max(0.18, belt + 0.45 - z)
        objs.append(box('bed_floor', (0, by, z - 0.06), (hwmax * 1.60, bl, 0.06), DARK, 0.01))
        for sx in (1, -1):
            objs.append(box('bed_rail', (sx * hwmax * 0.93, by, z + rh * 0.5),
                            (0.15, bl, rh), paint, 0.02))
        objs.append(box('tailgate', (0, y1 + 0.05, z + rh * 0.5), (hwmax * 1.86, 0.08, rh), paint, 0.02))
    objs.append(box('liner', (0, (wind[1] + back[0]) * 0.5, belt + 0.10),
                    (hwmax * 1.5, abs(wind[1] - back[0]) * 0.9, 0.24), INNER))

    # door shut lines and handles so the flanks are not blank
    z0s, z1s = sill + 0.05, belt - 0.03
    for (gy0, gy1) in cfg['side']:
        for dy in (gy0, gy1):
            objs.append(box('door_seam', (0, dy, (z0s + z1s) * 0.5),
                            (hwmax * 2.01, 0.014, z1s - z0s), DARK, 0.0))
    for (gy0, gy1) in cfg['side'][:2]:
        hy = (gy0 + gy1) * 0.5
        for sx in (1, -1):
            objs.append(box('handle', (sx * hwmax * 0.995, hy, belt - 0.10),
                            (0.03, 0.15, 0.035), DARK, 0.006))
    # dark arch liners so no body-colour surface shows through the wheel opening
    for cy in axles:
        bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=max(0.10, arch_r - 0.008),
                                            depth=hwmax * 1.86, location=(0, cy, WR),
                                            rotation=(0, math.pi / 2, 0))
        lin = bpy.context.object
        lin.name = 'arch_liner'
        lin.data.materials.append(DARK)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        objs.append(lin)
    track = hwmax - TW / 2 + (0.10 if cfg['face'] == 'van' else 0.0)
    for (x, y) in ((track, axles[0]), (-track, axles[0]), (track, axles[1]), (-track, axles[1])):
        grp = bpy.data.objects.new('wheel', None)
        col.objects.link(grp)
        grp.location = (x, y, WR)
        prof = [(-TW / 2, WR * 0.60), (-TW / 2, WR * 0.80), (-TW / 2 + 0.022, WR),
                (TW / 2 - 0.022, WR), (TW / 2, WR * 0.80), (TW / 2, WR * 0.60)]
        ty = lathe('tyre', prof, RUBBER, seg=16)
        ty.parent = grp
        disc = lathe('rim', [(TW / 2 - 0.03, 0.0), (TW / 2 - 0.03, WR * 0.58),
                             (TW / 2 - 0.005, WR * 0.58), (TW / 2 - 0.005, 0.0)], RIM, seg=16)
        disc.parent = grp
        objs += [grp, ty, disc]
    return objs


CARS = [
    dict(name='sedan', yF=2.275, yR=-2.28, hw=0.888, wr=0.330, tw=0.210, face='sedan',
         pcol=(0.40, 0.055, 0.05), axles=(1.35, -1.35), belt=0.955,
         plan=[(2.275, 0.66), (2.20, 0.82), (1.35, 0.888), (-1.35, 0.888), (-2.07, 0.868), (-2.28, 0.80)],
         top=[(2.275, 0.800, 0.0), (2.200, 0.885, 0.0), (2.125, 0.900, 0.0), (1.700, 0.925, 0.0),
              (1.300, 0.935, 0.0), (0.925, 0.950, 0.0), (0.750, 1.075, 0.45), (0.560, 1.205, 0.80),
              (0.380, 1.320, 0.95), (0.225, 1.390, 1.0), (0.155, 1.402, 1.0), (-0.325, 1.412, 1.0),
              (-0.500, 1.410, 1.0), (-0.875, 1.405, 1.0), (-1.050, 1.402, 1.0), (-1.250, 1.240, 1.0),
              (-1.450, 1.020, 1.0), (-1.500, 1.010, 0.0), (-1.640, 1.000, 0.0), (-1.980, 0.975, 0.0),
              (-2.070, 0.890, 0.0), (-2.280, 0.800, 0.0)],
         wind=(0.925, 0.225), back=(-1.050, -1.450), side=[(-0.42, 0.20), (-0.95, -0.50)]),
    dict(name='hatch', yF=1.95, yR=-1.95, hw=0.855, wr=0.310, tw=0.210, face='hatch',
         pcol=(0.28, 0.42, 0.55), axles=(1.20, -1.20), belt=0.925,
         plan=[(1.95, 0.62), (1.80, 0.78), (1.20, 0.855), (-1.20, 0.855), (-1.75, 0.83), (-1.95, 0.76)],
         top=[(1.950, 0.780, 0.0), (1.800, 0.870, 0.0), (1.450, 0.900, 0.0), (1.050, 0.930, 0.0),
              (0.720, 0.940, 0.0), (0.560, 1.060, 0.45), (0.400, 1.200, 0.80), (0.240, 1.320, 0.95),
              (0.100, 1.400, 1.0), (-0.300, 1.430, 1.0), (-0.750, 1.425, 1.0), (-1.050, 1.420, 1.0),
              (-1.200, 1.320, 1.0), (-1.500, 1.120, 1.0), (-1.700, 1.020, 0.0), (-1.950, 0.900, 0.0)],
         wind=(0.720, 0.100), back=(-1.200, -1.500), side=[(-0.30, 0.05), (-1.00, -0.60)]),
    dict(name='pickup', yF=2.55, yR=-2.55, hw=0.900, wr=0.360, tw=0.210, face='pickup',
         pcol=(0.72, 0.72, 0.70), axles=(1.55, -1.55), belt=1.020,
         plan=[(2.55, 0.66), (2.35, 0.84), (1.55, 0.900), (-1.55, 0.900), (-2.30, 0.88), (-2.55, 0.80)],
         top=[(2.550, 0.900, 0.0), (2.350, 1.000, 0.0), (1.950, 1.030, 0.0), (1.300, 1.010, 0.0),
              (1.150, 1.010, 0.0), (0.950, 1.150, 0.45), (0.750, 1.350, 0.80), (0.550, 1.520, 0.95),
              (0.380, 1.620, 1.0), (0.100, 1.660, 1.0), (-0.200, 1.655, 1.0), (-0.350, 1.600, 1.0),
              (-0.550, 1.100, 0.0), (-1.000, 1.060, 0.0), (-1.550, 1.050, 0.0), (-2.200, 1.030, 0.0),
              (-2.550, 0.880, 0.0)],
         wind=(1.150, 0.380), back=(-0.350, -0.550), side=[(0.35, -0.30)], head_z=0.90,
         bed=(-0.62, -2.42, 1.05)),
    dict(name='van', yF=2.70, yR=-2.70, hw=0.940, wr=0.350, tw=0.210, face='van',
         pcol=(0.68, 0.64, 0.50), axles=(1.60, -1.60), belt=1.120,
         plan=[(2.70, 0.880), (2.45, 0.930), (1.60, 0.940), (-1.60, 0.940), (-2.45, 0.930), (-2.70, 0.900)],
         top=[(2.700, 1.080, 0.0), (2.550, 1.095, 0.0), (2.400, 1.100, 0.0), (2.260, 1.100, 0.0),
              (2.150, 1.550, 0.45), (2.060, 1.850, 0.80), (1.990, 2.100, 0.95), (1.950, 2.200, 1.0),
              (1.600, 2.210, 1.0), (-1.600, 2.205, 1.0), (-2.300, 2.190, 1.0), (-2.450, 1.600, 1.0),
              (-2.550, 1.200, 0.0), (-2.650, 1.030, 0.0), (-2.700, 0.940, 0.0)],
         wind=(2.260, 1.950), back=(-2.450, -2.550), head_z=0.92,
         side=[(1.30, 0.30), (0.20, -1.10), (-1.20, -2.30)]),
]

built = []
for cfg in CARS:
    objs = build(cfg)
    built.append((cfg, objs))
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        if o.type == 'MESH':
            o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    path = os.path.join(MODELS, 'traffic-%s.glb' % cfg['name'])
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True)
    print('EXPORTED', path, 'tris', sum(len(o.data.polygons) for o in objs if o.type == 'MESH'))

scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 1200
scene.render.resolution_y = 640
scene.eevee.taa_render_samples = 16
if os.environ.get('DEBUG'):
    scene.render.resolution_x = 800
    scene.render.resolution_y = 430
    scene.eevee.taa_render_samples = 8
scene.eevee.use_ssr = True
try:
    scene.eevee.use_gtao = True
    scene.eevee.gtao_distance = 0.4
    scene.eevee.gtao_factor = 1.4
    scene.eevee.use_soft_shadows = True
except Exception as e:
    print('eevee opts', e)
world = bpy.data.worlds.new('w')
scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.42, 0.48, 0.56, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 0.9
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
sun.data.energy = 4.0
sun.data.angle = math.radians(3)
sun.rotation_euler = (math.radians(54), math.radians(6), math.radians(38))
col.objects.link(sun)
fill = bpy.data.objects.new('fill', bpy.data.lights.new('fill', 'AREA'))
fill.data.energy = 900
fill.data.size = 10
fill.location = (-6, 8, 7)
fill.rotation_euler = (Vector((5, 0, 1)) - Vector((-6, 8, 7))).to_track_quat('-Z', 'Y').to_euler()
col.objects.link(fill)
bpy.ops.mesh.primitive_plane_add(size=60, location=(5, 0, 0))
gp = bpy.context.object
gp.name = 'GroundPlane'
gp.data.materials.append(mat('ground', (0.24, 0.25, 0.27), 0.9, 0.0))

offs = {'sedan': 0.0, 'hatch': 2.55, 'pickup': 5.55, 'van': 8.95}
for cfg, objs in built:
    root = bpy.data.objects.new('root_' + cfg['name'], None)
    col.objects.link(root)
    root.location = (offs[cfg['name']], 0, 0)
    for o in objs:
        if o.parent is None:
            o.parent = root

cam_data = bpy.data.cameras.new('cam')
cam_data.lens = 46
cam = bpy.data.objects.new('cam', cam_data)
col.objects.link(cam)
scene.camera = cam
cam.location = (4.6, 15.5, 4.4)
cam.rotation_euler = (Vector((4.6, 0, 0.95)) - Vector((4.6, 15.5, 4.4))).to_track_quat('-Z', 'Y').to_euler()
def shoot(tag, loc, tgt, lens=46):
    cam_data.type = 'PERSP'
    cam_data.lens = lens
    cam.location = loc
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = '/tmp/tv-%s.png' % tag
    bpy.ops.render.render(write_still=True)


if os.environ.get('HIDEBODY'):
    for cfg, objs in built:
        if cfg['name'] != 'hatch':
            continue
        objs[0].hide_render = True
if not os.environ.get('NOSHOT'):
    shoot('row', (13.0, 12.5, 3.1), (4.6, 0, 0.85), 42)
if os.environ.get('DEBUG') and not os.environ.get('NOSHOT'):
    only = [n for n in (os.environ.get('ONLY') or '').split(',') if n]
    for cfg, objs in built:
        if only and cfg['name'] not in only:
            continue
        x = offs[cfg['name']]
        for c2, o2 in built:
            vis = (c2['name'] == cfg['name'])
            for o in o2:
                if o.type == 'MESH':
                    o.hide_render = not vis
        shoot('side-' + cfg['name'], (x + 12.0, 0.0, 0.95), (x, 0.0, 0.95), 50)
        shoot('q-' + cfg['name'], (x + 4.4, 6.0, 1.7), (x, 0.0, 0.85), 55)
for cfg, objs in built:
    ws = [o for o in objs if o.type == 'MESH' and o.name in ('tyre', 'rim')]
    print('DIAG', cfg['name'], 'objs', len(objs), 'wheelmeshes', len(ws),
          [(round(o.matrix_world.translation.x, 2), round(o.matrix_world.translation.y, 2), round(o.matrix_world.translation.z, 2)) for o in ws][:4],
          'minz', round(min((o.matrix_world @ v.co).z for o in objs if o.type == 'MESH' for v in o.data.vertices), 3))
if os.environ.get('DIAGZ'):
    for cfg, objs in built:
        for o in objs:
            if o.type == 'MESH' and o.name.startswith('tyre'):
                t = o.matrix_world.translation
                print('TYRE', o.name, round(t.x, 3), round(t.y, 3), round(t.z, 3),
                      'maxx', round(max((o.matrix_world @ v.co).x for v in o.data.vertices), 3))
        for o in objs:
            if o.type != 'MESH':
                continue
            zs = [(o.matrix_world @ v.co).z for v in o.data.vertices]
            if min(zs) < 0.30:
                print('LOW', o.name, round(min(zs), 2), round(max(zs), 2),
                      round(min((o.matrix_world @ v.co).y for v in o.data.vertices), 2))
print('RENDERED')

for cfg, objs in built:
    bpy.ops.object.select_all(action='DESELECT')
    meshes = [o for o in objs if o.type == 'MESH']
    for o in meshes:
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.convert(target='MESH')
    bpy.ops.object.join()
    lod = bpy.context.object
    n = len(lod.data.polygons)
    md = lod.modifiers.new('dec', 'DECIMATE')
    md.ratio = min(1.0, 300.0 / max(1, n))
    bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.ops.object.select_all(action='DESELECT')
    lod.select_set(True)
    bpy.context.view_layer.objects.active = lod
    path = os.path.join(MODELS, 'traffic-%s-lod.glb' % cfg['name'])
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True)
    print('LOD', path, n, '->', len(lod.data.polygons))
