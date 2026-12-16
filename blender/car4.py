import bpy, bmesh, math, os
from mathutils import Vector, Matrix

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'models', 'car-player.glb')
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


PAINT = mat('paint', (0.50, 0.52, 0.55), 0.45, 0.03)
GLASS = mat('glass', (0.085, 0.135, 0.185), 0.05, 0.0, alpha=0.80)
_gb = GLASS.node_tree.nodes.get('Principled BSDF')
if _gb:
    for _k, _v in (('Transmission Weight', 0.85), ('Transmission', 0.85), ('IOR', 1.45)):
        if _k in _gb.inputs:
            _gb.inputs[_k].default_value = _v
RUBBER = mat('rubber', (0.035, 0.035, 0.04), 0.95, 0.0)
RIM = mat('rim', (0.62, 0.64, 0.66), 0.32, 0.10)
CHROME = mat('chrome', (0.78, 0.80, 0.82), 0.24, 0.12)
DARK = mat('dark', (0.05, 0.05, 0.055), 0.62, 0.0)
GREY = mat('bumper', (0.30, 0.305, 0.315), 0.55, 0.0)
SHADE = mat('shade', (0.58, 0.585, 0.59), 0.62, 0.0)
INNER = mat('interior', (0.048, 0.048, 0.052), 0.82, 0.0)
SEAT = mat('seat', (0.085, 0.078, 0.072), 0.88, 0.0)
LIGHT = mat('headlight', (0.66, 0.68, 0.68), 0.16, 0.0, emit=(0.16, 0.16, 0.14))
TAIL = mat('taillight', (0.45, 0.02, 0.02), 0.20, 0.0, emit=(0.50, 0.03, 0.02))
CLUSTER = mat('cluster', (0.03, 0.05, 0.07), 0.30, 0.0, emit=(0.08, 0.20, 0.30))
PLATE = mat('plate', (0.86, 0.86, 0.80), 0.55, 0.0)
VENT = mat('vent', (0.10, 0.105, 0.11), 0.72, 0.0)
DASHPAD = mat('dashpad', (0.072, 0.072, 0.078), 0.92, 0.0)
SCREEN = mat('screen', (0.04, 0.07, 0.09), 0.20, 0.0, emit=(0.10, 0.28, 0.34))
PLASTIC = mat('plastic_dash', (0.030, 0.030, 0.034), 0.74, 0.0)
PLASTIC_LT = mat('plastic_top', (0.105, 0.108, 0.115), 0.66, 0.0)
BEZEL = mat('bezel', (0.010, 0.010, 0.012), 0.52, 0.0)
LEATHER = mat('leather', (0.018, 0.016, 0.016), 0.58, 0.0)
DIAL = mat('dial_face', (0.022, 0.024, 0.028), 0.40, 0.0)
TICK = mat('tick', (0.72, 0.74, 0.76), 0.35, 0.0)
NEEDLE = mat('needle', (0.52, 0.05, 0.03), 0.38, 0.0)
BTN_R = mat('btn_red', (0.35, 0.03, 0.03), 0.45, 0.0)
BTN_G = mat('btn_green', (0.04, 0.24, 0.06), 0.45, 0.0)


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
    """profile: list of (axial, radius); revolved about axis."""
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
    ob = obj_from(name, verts, faces, [material])
    return ob


# --------------------------------------------------------------- proportions
L = 4.55
HW = 0.89          # widest half width  (1.78 m)
WB = 2.70
FY, RY = 1.35, -1.35          # axles
WR, TW = 0.355, 0.215           # wheel radius, tyre width
TRACK_HALF = 0.725             # 1.52 m track
BELT = 0.955
ROOF = 1.44

# --------------------------------------------------------------- body + cabin (one mesh)
rings = []
arch_r = 0.398
HW = 0.888

BODY_K = [(0.00, 0.00), (0.60, 0.00), (0.90, 0.015), (0.975, 0.30), (1.000, 0.60),
          (0.990, 0.855), (0.975, 0.900), (0.955, 0.960), (0.930, 0.990), (0.880, 0.968),
          (0.840, 0.966), (0.700, 0.966), (0.000, 0.966)]
# cabin: one surface. x is a fraction of hw = 0.890, z absolute at roof 1.450.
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
        pts.append((CAB_X[i] * xs, CAB_BELT + (CAB_Z[i] - CAB_BELT) * k))
    return pts


def ring_at(y, hw, zb, zt, t=0.0):
    a = prof_body(hw, zb, zt)
    if t <= 0.0:
        k = a
    else:
        b = prof_cabin(hw, zb, zt)
        k = [(a[i][0] + (b[i][0] - a[i][0]) * t, a[i][1] + (b[i][1] - a[i][1]) * t) for i in range(len(a))]
    pts = list(k)
    pts += [(-x, z) for (x, z) in reversed(k[1:-1])]
    rings.append((y, pts, zt))


def arch_zb(y, cy):
    d = abs(y - cy)
    if d >= arch_r:
        return 0.350
    return 0.355 + math.sqrt(max(0.0, arch_r * arch_r - d * d))


def add_arch(cy, top=None):
    for d in (0.394, 0.384, 0.366, 0.340, 0.306, 0.266, 0.220, 0.172, 0.126, 0.084, 0.046, 0.0):
        for s in ((-1, 1) if d else (1,)):
            y = cy + s * d
            zt, t = top(y) if top else (0.930, 0.0)
            ring_at(y, HW, arch_zb(y, cy), zt, t)


# front end (X = 2.275 - y)
ring_at(2.275, 0.660, 0.340, 0.800)
ring_at(2.200, 0.820, 0.280, 0.885)
ring_at(2.125, 0.868, 0.250, 0.900)
ring_at(1.920, 0.884, 0.245, 0.918)
add_arch(FY)
# hood: X 0.15 -> 1.35, z 0.92 -> 0.95
ring_at(0.925, 0.890, 0.255, 0.950)
# windshield: X 1.35 -> 2.05, z 0.95 -> 1.42 (34 deg from vertical)
ring_at(0.750, 0.888, 0.255, 1.075, 0.45)
ring_at(0.560, 0.886, 0.255, 1.205, 0.80)
ring_at(0.380, 0.884, 0.255, 1.320, 0.95)
ring_at(0.225, 0.882, 0.255, 1.390, 1.00)
# roof: X 2.05 -> 3.15 (1.10 m), 2 cm crown lengthwise
ring_at(0.155, 0.880, 0.255, 1.400, 1.00)
ring_at(-0.325, 0.878, 0.255, 1.412, 1.00)
ring_at(-0.420, 0.879, 0.255, 1.410, 1.00)
ring_at(-0.500, 0.879, 0.255, 1.408, 1.00)
ring_at(-0.805, 0.880, 0.255, 1.396, 1.00)
ring_at(-0.875, 0.882, 0.255, 1.390, 1.00)


def rear_top(y):
    if y >= -1.050:
        return (1.390 + 0.018 * (1.0 - ((y + 0.550) / 0.600) ** 2), 1.0)
    if y >= -1.450:
        f = (y + 1.050) / (-0.400)
        return (1.390 + (1.020 - 1.390) * (f ** 1.25), 1.0)
    return (1.000, 0.0)


add_arch(RY, rear_top)
# trunk: X 3.75 -> 4.40, z 1.00 -> 0.98
ring_at(-1.640, 0.884, 0.245, 1.000)
ring_at(-1.980, 0.880, 0.250, 0.945)
ring_at(-2.070, 0.868, 0.270, 0.820)
ring_at(-2.105, 0.800, 0.310, 0.690)

rings.sort(key=lambda r: -r[0])
NV = len(rings[0][1])
NR = len(rings)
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
    if zc < 0.275:
        return 2
    nx_ = face_n(f)[0]
    if 0.30 < zc < 0.78 and 0.90 < abs(ym) < 1.80 and abs(nx_) < 0.80:
        return 2
    if 0.260 <= ym <= 0.925 and rings[i + 1][2] > 1.05:      # windshield
        return 1 if (8 <= m <= 11 and zmin >= 0.900 and zmax <= 1.425) else 0
    if -1.420 <= ym <= -1.050 and rings[i + 1][2] > 1.05:    # backlight
        return 1 if (8 <= m <= 11 and zmin >= 0.900 and zmax <= 1.425) else 0
    if 6 <= m <= 9:
        if (-0.420 <= ym <= 0.200) or (-0.950 <= ym <= -0.500):
            return 1
    return 0


body = obj_from('Body', verts, faces, [PAINT, GLASS, DARK, SHADE], body_mat)
me = body.data
for pp in me.polygons:
    pp.use_smooth = True
me.use_auto_smooth = True
me.auto_smooth_angle = math.radians(30)
me.update()
DBGHIST = {}
for f, p in enumerate(me.polygons):
    if f >= (NR - 1) * NV:
        continue
    j = f % NV
    m = min(j, NV - 1 - j)
    key = (m, p.material_index)
    DBGHIST[key] = DBGHIST.get(key, 0) + 1
print('DBGHIST', sorted(DBGHIST.items()))
md = body.modifiers.new('bev', 'BEVEL')
md.width = 0.013
md.segments = 2
md.limit_method = 'ANGLE'
md.angle_limit = math.radians(26)

# trim: drip rail + belt trim along the side glass


# --------------------------------------------------------------- interior / cabin
DRV = -0.36   # driver side in Blender coords (the export flips X, so this lands on the game's left)


def slab(name, p0, p1, w, t, material, bevel=0.0):
    p0 = Vector(p0)
    p1 = Vector(p1)
    d = p1 - p0
    L = max(d.length, 1e-4)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(p0 + p1) * 0.5)
    ob = bpy.context.object
    ob.name = name
    ob.scale = (w, t, L)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.rotation_mode = 'QUATERNION'
    ob.rotation_quaternion = d.to_track_quat('Z', 'Y')
    ob.data.materials.append(material)
    if bevel > 0:
        md = ob.modifiers.new('bev', 'BEVEL')
        md.width = bevel
        md.segments = 2
        md.limit_method = 'ANGLE'
        md.angle_limit = math.radians(40)
    return ob


def loft_ring(name, rows, material, cap=True):
    verts = [v for row in rows for v in row]
    n = len(rows[0])
    faces = []
    for i in range(len(rows) - 1):
        for j in range(n):
            k = (j + 1) % n
            faces.append((i * n + j, i * n + k, (i + 1) * n + k, (i + 1) * n + j))
    if cap:
        faces.append(tuple(range(n - 1, -1, -1)))
        base = (len(rows) - 1) * n
        faces.append(tuple(base + j for j in range(n)))
    return obj_from(name, verts, faces, [material], None)


def loft(name, rows, material):
    verts = [v for row in rows for v in row]
    n = len(rows[0])
    faces = []
    for i in range(len(rows) - 1):
        for j in range(n - 1):
            faces.append((i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j))
    return obj_from(name, verts, faces, [material], None)


box('cabin_floor', (0, -0.30, 0.99), (1.50, 1.10, 0.06), INNER)

# 1) بانل السقف: نازل تحت الصاج فالعين تشوف سقف مش سما
rows = []
for y in (0.215, 0.06, -0.14, -0.34, -0.54, -0.74, -0.94):
    hw = 0.815 - 0.05 * max(0.0, (-y - 0.62))
    zc = 1.392 + 0.009 * math.cos((y + 0.36) * 2.2)
    row = []
    for k in range(9):
        fx = -1.0 + 2.0 * k / 8.0
        row.append((fx * hw, y, zc - 0.050 * fx * fx))
    rows.append(row)
loft('headliner', rows, INNER)

# 2) حاجب السقف + قوايم A + عتب الزجاج
box('ws_header', (0, 0.246, 1.372), (1.63, 0.085, 0.058), INNER, 0.016)
box('ws_cowl', (0, 0.775, 1.062), (1.64, 0.075, 0.045), INNER, 0.012)
for sx in (1, -1):
    slab('ws_pillar_%d' % (0 if sx > 0 else 1),
         (sx * 0.792, 0.762, 1.058), (sx * 0.812, 0.250, 1.352),
         0.055, 0.058, INNER, 0.012)
# جلدة الزجاج: شريط رفيع على جسم العربية حوالين البلور
box('ws_seal_top', (0, 0.232, 1.386), (1.615, 0.026, 0.024), RUBBER, 0.006)
box('ws_seal_bot', (0, 0.752, 1.079), (1.625, 0.026, 0.024), RUBBER, 0.006)
for sx in (1, -1):
    slab('ws_seal_side_%d' % (0 if sx > 0 else 1),
         (sx * 0.806, 0.752, 1.074), (sx * 0.826, 0.236, 1.376),
         0.026, 0.028, RUBBER, 0.006)

# 3) شماسات مرفوعة + مرآة وسط معلّقة في الحاجب
for sx in (1, -1):
    v = box('visor_%d' % (0 if sx > 0 else 1), (sx * 0.305, 0.288, 1.346),
            (0.345, 0.011, 0.092), INNER, 0.006)
    v.rotation_euler = (math.radians(-8), 0, 0)
    box('visor_hinge_%d' % (0 if sx > 0 else 1), (sx * 0.150, 0.288, 1.360),
        (0.030, 0.024, 0.030), CHROME, 0.004)
    box('visor_arm_%d' % (0 if sx > 0 else 1), (sx * 0.430, 0.288, 1.360),
        (0.026, 0.020, 0.026), CHROME, 0.004)
slab('mirror_stalk', (0, 0.252, 1.352), (0, 0.302, 1.322), 0.018, 0.018, INNER, 0.004)
box('mirror_arm', (0, 0.302, 1.318), (0.026, 0.026, 0.030), INNER, 0.004)
box('mirror_body', (0, 0.300, 1.300), (0.200, 0.030, 0.056), INNER, 0.012)
box('mirror_face', (0, 0.286, 1.300), (0.182, 0.006, 0.042), DARK, 0.003)

# 4) تابلوه منحني ببروفايل حقيقي (مش بلوك)
DASH_P = [(0.815, 1.068), (0.700, 1.090), (0.520, 1.089), (0.380, 1.074),
          (0.312, 1.052), (0.282, 1.020), (0.272, 0.988), (0.288, 0.958),
          (0.352, 0.938), (0.560, 0.926), (0.720, 0.930), (0.815, 0.948)]
dash_rows = []
for fx, s in ((0.00, 1.00), (0.30, 1.00), (0.50, 0.995), (0.63, 0.978),
              (0.72, 0.945), (0.775, 0.895), (0.808, 0.820)):
    cy = 0.545
    cz = 1.006
    row = []
    for (py, pz) in DASH_P:
        row.append((fx * 0.84, cy + (py - cy) * s, cz + (pz - cz) * s))
    dash_rows.append(row)
loft('dashboard', dash_rows, PLASTIC)
# حرف علوي لامع + خط الفصل بين البادّة والوش
lip = box('dash_lip', (0, 0.300, 1.050), (1.66, 0.012, 0.009), CHROME, 0.003)
lip.rotation_euler = (math.radians(-12), 0, 0)
box('dash_seam', (0, 0.278, 0.986), (1.60, 0.008, 0.004), DARK, 0.001)
# فتحة التهوية تحت الزجاج
box('dash_demist', (0, 0.640, 1.086), (1.24, 0.030, 0.007), DARK, 0.002)
# درج التابلوه (ناحية الراكب)
box('glovebox', (0.42, 0.276, 0.984), (0.40, 0.014, 0.092), PLASTIC_LT, 0.008)
box('glovebox_latch', (0.42, 0.268, 1.018), (0.07, 0.012, 0.014), CHROME, 0.003)
# فتحات تكييف مدوّرة على الوش المايل
for vx in (0.60, 0.02, -0.62):
    v = box('vent_%+.2f' % vx, (vx, 0.286, 1.006), (0.155, 0.024, 0.115), VENT, 0.014)
    v.rotation_euler = (math.radians(-12), 0, 0)
    for k in range(3):
        sl = box('vent_slat_%+.2f_%d' % (vx, k), (vx, 0.278, 0.966 + k * 0.026),
                 (0.140, 0.010, 0.007), CHROME, 0.002)
        sl.rotation_euler = (math.radians(-12), 0, 0)
# راديو وكاسيت في وش التابلوه بأزرار وشرايط
box('radio', (0.10, 0.284, 1.002), (0.28, 0.020, 0.078), DARK, 0.006)
box('radio_face', (0.10, 0.276, 1.006), (0.235, 0.010, 0.052), SCREEN, 0.003)
box('radio_slot', (0.10, 0.272, 0.976), (0.180, 0.008, 0.012), RUBBER, 0.002)
for i, bx in enumerate((-0.075, -0.038, 0.000, 0.038, 0.075)):
    box('radio_btn_%d' % i, (0.10 + bx, 0.271, 0.958), (0.028, 0.010, 0.016), (BTN_R if i in (0, 4) else (BTN_G if i == 2 else CHROME)), 0.002)
box('radio_knob_l', (0.10 - 0.128, 0.272, 0.992), (0.026, 0.014, 0.026), CHROME, 0.004)
box('radio_knob_r', (0.10 + 0.128, 0.272, 0.992), (0.026, 0.014, 0.026), CHROME, 0.004)

# 5) بيت عدادات: بيزل غامق على وش التابلوه + حاجب رفيع فوقه، العدادات جوّاه
BIN_X = DRV
box('cluster_bezel', (BIN_X, 0.290, 1.062), (0.352, 0.030, 0.176), BEZEL, 0.024)
box('cluster_visor', (BIN_X, 0.262, 1.152), (0.336, 0.060, 0.016), PLASTIC_LT, 0.006).rotation_euler = (math.radians(-16), 0, 0)
box('cluster_lip', (BIN_X, 0.266, 1.144), (0.342, 0.020, 0.014), DARK, 0.004)

cl = bpy.data.objects.new('Dashboard', None)
col.objects.link(cl)
cl.location = (BIN_X, 0.248, 1.060)
cl.rotation_euler = (math.radians(76), 0, 0)


def gauge(tag, dx):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.062, depth=0.012, vertices=28, location=(dx, 0, 0))
    d = bpy.context.object
    d.name = 'dial_%s' % tag
    d.data.materials.append(DIAL)
    d.parent = cl
    bpy.ops.mesh.primitive_torus_add(major_radius=0.064, minor_radius=0.005,
                                     major_segments=24, minor_segments=6, location=(dx, -0.005, 0))
    r = bpy.context.object
    r.name = 'dial_ring_%s' % tag
    r.data.materials.append(CHROME)
    r.parent = cl
    for ti in range(9):
        ta = math.radians(-120 + ti * 30)
        tk = box('tick_%s_%d' % (tag, ti),
                 (dx + 0.047 * math.cos(ta), -0.007, 0.047 * math.sin(ta)),
                 (0.005, 0.003, 0.012), TICK, 0.0)
        tk.rotation_euler = (0, -ta, 0)
        tk.parent = cl
    bpy.ops.mesh.primitive_cube_add(size=1, location=(dx, -0.011, 0.0))
    nd = bpy.context.object
    nd.name = 'arrow%s' % tag
    nd.scale = (0.048, 0.004, 0.005)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    nd.location = (dx, -0.010, 0.012)
    nd.data.materials.append(NEEDLE)
    nd.parent = cl


gauge('Speed', -0.064)
gauge('Tahom', 0.064)

# 6) الطايرة: origin في مركز الهَب، node لوحدها
bpy.ops.mesh.primitive_torus_add(major_radius=0.168, minor_radius=0.034,
                                 major_segments=48, minor_segments=14)
sw = bpy.context.object
sw.name = 'SteeringWheel'
sw.rotation_euler = (math.radians(64), 0, 0)
sw.location = (DRV, 0.075, 1.086)
sw.data.materials.append(LEATHER)
for _p in sw.data.polygons:
    _p.use_smooth = True
bpy.ops.mesh.primitive_cylinder_add(radius=0.030, depth=0.040, vertices=22)
hub = bpy.context.object
hub.name = 'wheel_hub'
hub.rotation_euler = (math.radians(90), 0, 0)
hub.data.materials.append(LEATHER)
hub.parent = sw
bpy.ops.mesh.primitive_torus_add(major_radius=0.032, minor_radius=0.004,
                                 major_segments=24, minor_segments=6)
hr = bpy.context.object
hr.name = 'wheel_hub_ring'
hr.rotation_euler = (math.radians(90), 0, 0)
hr.data.materials.append(CHROME)
hr.parent = sw
for k, ang in enumerate((0.0, 180.0, 270.0)):
    sp = box('spoke_%d' % k, (0, 0, 0), (0.032, 0.022, 0.108 if ang < 200 else 0.082), LEATHER, 0.006)
    sp.parent = sw
    a = math.radians(ang)
    sp.rotation_euler = (0, 0, a)
    sp.location = (0.078 * math.cos(a), 0.078 * math.sin(a), 0.0)
slab('col', (DRV, 0.238, 1.020), (DRV, 0.092, 1.078), 0.044, 0.044, INNER, 0.006)

# 7) كراسي بمسند رأس
for sx in (DRV, -DRV):
    box('seat_base', (sx, -0.40, 1.02), (0.46, 0.60, 0.10), SEAT, 0.025)
    back = box('seat_back', (sx, -0.72, 1.135), (0.46, 0.115, 0.35), SEAT, 0.030)
    back.rotation_euler = (math.radians(-9), 0, 0)
    box('headrest', (sx, -0.768, 1.322), (0.235, 0.105, 0.135), SEAT, 0.022)
    box('headrest_post', (sx, -0.760, 1.248), (0.05, 0.05, 0.055), DARK, 0.006)
    for s in (1, -1):
        box('bolster_%d_%d' % (int(sx * 100), 0 if s > 0 else 1),
            (sx + s * 0.215, -0.645, 1.115), (0.055, 0.16, 0.26), SEAT, 0.018)
box('bench', (0, -0.88, 1.08), (1.18, 0.14, 0.32), SEAT, 0.02)

# 8) كارت أبواب بمسند وإيدال وسماعة
for s in (1, -1):
    x = s * 0.806
    box('door_card_%d' % (0 if s > 0 else 1), (x, -0.30, 1.015), (0.036, 0.90, 0.29), INNER, 0.010)
    box('armrest_%d' % (0 if s > 0 else 1), (x - s * 0.045, -0.24, 0.972),
        (0.105, 0.36, 0.050), INNER, 0.014)
    box('door_handle_%d' % (0 if s > 0 else 1), (x - s * 0.028, -0.06, 1.070),
        (0.030, 0.135, 0.030), CHROME, 0.008)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.062, depth=0.014, vertices=20,
                                        location=(x - s * 0.026, -0.34, 0.960))
    spk = bpy.context.object
    spk.name = 'door_speaker_%d' % (0 if s > 0 else 1)
    spk.rotation_euler = (0, math.radians(90), 0)
    spk.data.materials.append(DARK)

# 9) فتيس بعرنة جلد + فرامل يد
bpy.ops.mesh.primitive_cone_add(radius1=0.085, radius2=0.030, depth=0.115, vertices=16,
                                location=(DRV + 0.22, 0.075, 1.005))
boot = bpy.context.object
boot.name = 'gear_boot'
boot.data.materials.append(INNER)
slab('gear', (DRV + 0.215, 0.078, 1.030), (DRV + 0.200, 0.010, 1.145), 0.026, 0.026, DARK, 0.006)
box('gear_knob', (DRV + 0.198, 0.004, 1.152), (0.048, 0.048, 0.040), INNER, 0.014)
slab('handbrake', (DRV + 0.10, -0.20, 0.995), (DRV + 0.095, -0.02, 1.055), 0.030, 0.028, DARK, 0.005)
box('handbrake_grip', (DRV + 0.094, 0.010, 1.062), (0.052, 0.090, 0.048), INNER, 0.014)

# --------------------------------------------------------------- details
box('bumper_f', (0, 2.252, 0.485), (1.60, 0.085, 0.14), GREY, 0.025)
box('bumper_r', (0, -2.075, 0.50), (1.56, 0.08, 0.14), GREY, 0.025)
box('grille', (0, 2.258, 0.74), (0.92, 0.05, 0.16), DARK, 0.01)
box('grille_bar', (0, 2.283, 0.74), (0.96, 0.02, 0.05), CHROME, 0.005)
for sx in (0.60, -0.60):
    box('headlight', (sx * 0.97, 2.232, 0.800), (0.24, 0.05, 0.105), LIGHT, 0.012)
    box('taillight', (sx, -2.098, 0.745), (0.30, 0.06, 0.12), TAIL, 0.02)
    box('mirror_arm', (sx * 0.900, 0.42, 0.985), (0.055, 0.055, 0.035), DARK)
    box('mirror', (sx * 0.955, 0.41, 1.005), (0.085, 0.150, 0.095), PAINT, 0.02)
    box('mirror_glass', (sx * 0.955, 0.334, 1.005), (0.070, 0.014, 0.075), DARK)
box('plate_f', (0, 2.288, 0.475), (0.36, 0.02, 0.10), PLATE)
box('plate_r', (0, -2.15, 0.58), (0.36, 0.02, 0.11), PLATE)
box('trunk_line', (0, -1.28, 0.930), (1.50, 0.014, 0.016), DARK)

box('wiper', (0.30, 0.46, 0.972), (0.44, 0.02, 0.012), DARK).rotation_euler = (0, 0, math.radians(6))

# door seams
for sx in (1, -1):


    box('handle', (sx * 0.895, 0.10, 0.86), (0.020, 0.13, 0.035), CHROME)

# --------------------------------------------------------------- wheels
def wheel(name, x, y):
    grp = bpy.data.objects.new(name, None)
    col.objects.link(grp)
    grp.location = (x, y, WR)
    grp.empty_display_size = 0.1
    prof = [(-TW / 2, 0.215), (-TW / 2, 0.285), (-TW / 2 + 0.022, WR),
            (TW / 2 - 0.022, WR), (TW / 2, 0.285), (TW / 2, 0.215)]
    ty = lathe('tyre', prof, RUBBER, seg=18)
    ty.parent = grp
    disc = lathe('rim', [(TW / 2 - 0.03, 0.05), (TW / 2 - 0.03, 0.208),
                         (TW / 2 - 0.005, 0.208), (TW / 2 - 0.005, 0.05)], RIM, seg=18)
    disc.parent = grp
    for i in range(5):
        a = 2 * math.pi * i / 5
        bpy.ops.mesh.primitive_cube_add(size=1)
        sp = bpy.context.object
        sp.name = 'spoke'
        sp.scale = (0.016, 0.032, 0.15)
        sp.location = (TW / 2 - 0.012, math.sin(a) * 0.085, math.cos(a) * 0.085)
        sp.rotation_euler = (-a, 0, 0)
        sp.parent = grp
        sp.data.materials.append(DARK)
    hub = lathe('hub', [(TW / 2 - 0.012, 0.0), (TW / 2 - 0.012, 0.055),
                        (TW / 2 + 0.012, 0.045), (TW / 2 + 0.012, 0.0)], CHROME, seg=14)
    hub.parent = grp
    for c in grp.children:
        c.location = Vector(c.location)
    return grp


for nm, x, y in (('Wheel_P_P', TRACK_HALF, FY), ('Wheel_P_Z', TRACK_HALF, RY),
                 ('Wheel_L_P', -TRACK_HALF, FY), ('Wheel_L_Z', -TRACK_HALF, RY)):
    wheel(nm, x, y)

from collections import Counter
_rows = {}
for f in range((NR - 1) * NV):
    if body_mat(f) == 1:
        i, j = f // NV, f % NV
        ym = 0.5 * (rings[i][0] + rings[i + 1][0])
        _rows.setdefault((min(j, 17 - j), round(ym, 2)), 0)
        _rows[(min(j, 17 - j), round(ym, 2))] += 1
print('DBG NV', NV, 'NR', NR); print('DBG ring', [ (round(x,3),round(z,3)) for (x,z) in rings[len(rings)//2][1] ])
print('RINGS', [(round(r[0],3), round(r[2],3)) for r in rings])
print('PROFZ', [round(z, 2) for (x, z) in rings[20][1][:10]])
c = Counter(pp.material_index for pp in body.data.polygons)
print('MATCOUNT', dict(c))
gl = [pp for pp in body.data.polygons if pp.material_index == 1]
if gl:
    print('GLASS y', round(min(pp.center.y for pp in gl), 2), round(max(pp.center.y for pp in gl), 2),
          'z', round(min(pp.center.z for pp in gl), 2), round(max(pp.center.z for pp in gl), 2))
import os as _os
if _os.environ.get('NORENDER') == '1':
    bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', use_selection=False, export_apply=True)
    print('EXPORTED', os.path.abspath(OUT))
    raise SystemExit(0)

# --------------------------------------------------------------- render
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 900
scene.render.resolution_y = 520
scene.eevee.taa_render_samples = 16
scene.eevee.use_ssr = True
try:
    scene.eevee.use_gtao = True
    scene.eevee.gtao_distance = 0.35
    scene.eevee.gtao_factor = 1.4
    scene.eevee.use_soft_shadows = True
except Exception as e:
    print('eevee opts', e)
world = bpy.data.worlds.new('w')
scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.30, 0.36, 0.44, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 0.85

sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
sun.data.energy = 4.2
sun.data.angle = math.radians(3)
sun.rotation_euler = (math.radians(56), math.radians(6), math.radians(42))
col.objects.link(sun)

fill = bpy.data.objects.new('fill', bpy.data.lights.new('fill', 'AREA'))
fill.data.energy = 260
fill.data.size = 6
fill.location = (-5, -4, 4)
fill.rotation_euler = (Vector((0, 0, 0.7)) - Vector((-5, -4, 4))).to_track_quat('-Z', 'Y').to_euler()
col.objects.link(fill)

cam_data = bpy.data.cameras.new('cam')
cam_data.type = 'ORTHO'
cam = bpy.data.objects.new('cam', cam_data)
col.objects.link(cam)
scene.camera = cam

def add_light(name, kind, energy, loc, color=(1, 1, 1), size=0.8, target=(0, 0, 1.0)):
    ld = bpy.data.lights.new(name, kind)
    ld.energy = energy
    ld.color = color
    if kind == 'AREA':
        ld.size = size
    else:
        ld.shadow_soft_size = size
    ob = bpy.data.objects.new(name, ld)
    col.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return ob


cab_key = add_light('cabkey', 'AREA', 90, (0.55, 1.35, 1.62), (1.0, 0.97, 0.92), 1.1, (-0.30, 0.05, 1.02))
cab_fill = add_light('cabfill', 'AREA', 26, (-1.45, -0.30, 1.45), (0.72, 0.82, 1.0), 1.4, (-0.30, -0.15, 1.05))
cab_rim = add_light('cabrim', 'POINT', 12, (0.10, -1.15, 1.42), (1.0, 0.93, 0.85), 0.5, (-0.30, -0.10, 1.15))

bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
gp = bpy.context.object
gp.name = 'GroundPlane'
gp.data.materials.append(mat('ground', (0.22, 0.23, 0.25), 0.9, 0.0))


def shoot(tag, loc, tgt, osc=None, lens=None):
    if osc:
        cam_data.type = 'ORTHO'
        cam_data.ortho_scale = osc
    else:
        cam_data.type = 'PERSP'
        cam_data.lens = lens
    cam.location = loc
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = '/tmp/car4-%s.png' % tag
    bpy.ops.render.render(write_still=True)


if not os.environ.get('CABHI'): shoot('side', (9.0, 0.0, 0.73), (0, 0.0, 0.73), 5.0)
if not os.environ.get('FASTVIEW'): shoot('front', (0, 9.0, 0.73), (0, 0, 0.73), 2.3)
if not os.environ.get('FASTVIEW'): shoot('rear', (0, -9.0, 0.73), (0, 0, 0.73), 2.3)
if not os.environ.get('FASTVIEW'): shoot('3q', (4.9, -6.6, 1.70), (0, -0.05, 0.72), lens=64)
if not os.environ.get('FASTVIEW'): shoot('nose', (1.9, 3.3, 1.02), (0, 2.05, 0.66), lens=85)
if not os.environ.get('FASTVIEW'): shoot('top3q', (3.2, -4.0, 3.4), (0, -0.2, 0.85), lens=55)
if not os.environ.get('CABHI'): shoot('f3q', (4.9, 6.6, 1.70), (0, -0.05, 0.72), lens=64)
if not os.environ.get('CABHI'): shoot('play', (2.6, -4.4, 1.85), (0, -0.35, 0.80), lens=32)
if not os.environ.get('CABHI'): shoot('playf', (2.4, 4.2, 1.60), (0, 0.30, 0.75), lens=32)
if not os.environ.get('CABHI'): shoot('cab', (-0.33, -0.36, 1.172), (-0.33, 4.0, 1.02), lens=26)
for _l in (cab_key, cab_fill, cab_rim):
    _l.data.energy *= 2.6
sun.data.energy = 7.5
world.node_tree.nodes['Background'].inputs[1].default_value = 1.35
if not os.environ.get('CABHI'): shoot('cabday', (-0.33, -0.36, 1.172), (-0.33, 4.0, 1.02), lens=26)

if os.environ.get('CABHI'):
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 22
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.02
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1600
    scene.render.resolution_y = 900
    scene.render.image_settings.file_format = 'PNG'
    scene.eevee.taa_render_samples = 64
    sun.data.energy = 5.0
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.9
    for _l in (cab_key, cab_fill, cab_rim):
        _l.data.energy *= 1.4
    shoot('hi', (-0.33, -0.66, 1.205), (-0.33, 4.0, 1.00), lens=34)
    print('HI RENDER DONE')


# split the glazing off the body so the game can hide the shell but keep the windshield
_body = bpy.data.objects.get('Body')
if _body and _body.type == 'MESH':
    bpy.ops.object.select_all(action='DESELECT')
    _body.select_set(True)
    bpy.context.view_layer.objects.active = _body
    _gi = [i for i, m in enumerate(_body.data.materials) if m and m.name.startswith('glass')]
    if _gi:
        bpy.ops.object.mode_set(mode='OBJECT')
        for _p in _body.data.polygons:
            _p.select = _p.material_index in _gi
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.separate(type='SELECTED')
        bpy.ops.object.mode_set(mode='OBJECT')
        for _o in bpy.data.objects:
            if _o.name.startswith('Body.') and _o.type == 'MESH':
                _o.name = 'glass_shell'
        print('SPLIT glass into glass_shell')

# --------------------------------------------------------------- export
# flip the model 180 deg so its nose points at Blender -Y == glTF +Z (the game's forward).
# Baked into geometry + conjugated local frames: no node rotations left for the runtime code to overwrite.
R3 = Matrix.Rotation(math.pi, 3, 'Z')
Rq = R3.to_quaternion()
for ob in list(bpy.data.objects):
    if ob.name in ('cam', 'sun', 'fill', 'GroundPlane', 'cabkey', 'cabfill', 'cabrim'):
        continue
    if ob.type == 'MESH':
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=R3)
        bm.to_mesh(ob.data)
        ob.data.update()
        bm.free()
    q = ob.matrix_basis.to_quaternion()
    ob.rotation_mode = 'QUATERNION'
    ob.rotation_quaternion = Rq @ q @ Rq.inverted()
    ob.location = R3 @ ob.location

bpy.ops.object.select_all(action='SELECT')
for ob in list(bpy.data.objects):
    if ob.name in ('cam', 'sun', 'fill', 'GroundPlane', 'cabfill'):
        ob.select_set(False)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB',
                          use_selection=True, export_apply=True)
print('EXPORTED', os.path.abspath(OUT))
