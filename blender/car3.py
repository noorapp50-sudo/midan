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
            b.inputs['Emission Strength'].default_value = 1.2
    if alpha < 1.0:
        b.inputs['Alpha'].default_value = alpha
        m.blend_method = 'BLEND'
    return m


PAINT = mat('paint', (0.86, 0.87, 0.86), 0.26, 0.05)
PAINT2 = mat('paint_dark', (0.07, 0.08, 0.09), 0.42, 0.05)
GLASS = mat('glass', (0.26, 0.35, 0.42), 0.05, 0.0, alpha=0.40)
CHROME = mat('chrome', (0.80, 0.82, 0.85), 0.20, 0.35)
RUBBER = mat('rubber', (0.045, 0.045, 0.05), 0.95, 0.0)
LIGHT = mat('headlight', (0.93, 0.94, 0.92), 0.14, 0.0, emit=(1.0, 0.97, 0.88))
TAIL = mat('taillight', (0.42, 0.02, 0.02), 0.22, 0.0, emit=(0.45, 0.03, 0.02))
INNER = mat('interior', (0.09, 0.09, 0.10), 0.78, 0.0)
SEAT = mat('seat', (0.18, 0.16, 0.15), 0.85, 0.0)
CLUSTER = mat('cluster', (0.04, 0.09, 0.14), 0.30, 0.0, emit=(0.28, 0.58, 0.86))
PLATE = mat('plate', (0.86, 0.86, 0.80), 0.55, 0.0)
REF = mat('ref', (0.9, 0.15, 0.15), 0.5, 0.0, emit=(0.9, 0.15, 0.15))

# ------------------------------------------------------------------ numbers
L, W = 4.55, 1.78
Y_F, Y_R = -2.25, 2.30
AY_F, AY_R = Y_F + 0.90, Y_R - 0.95          # -1.35 / 1.35
WR, TW = 0.32, 0.21
HW = W / 2.0                                  # 0.89
TRACK_HALF = 0.775                             # 1.52 m track
BELT, ROOF, CLEAR = 0.95, 1.46, 0.15

# stations: (y, halfWidth, zBottom, zTop, shoulderStep)
ST = [
    (-2.25, 0.800, 0.24, 0.88, 0.030),
    (-2.21, 0.860, 0.18, 0.92, 0.025),
    (-2.10, 0.885, 0.16, 0.930, 0.022),
    (-1.60, 0.890, 0.15, 0.935, 0.022),
    (-1.00, 0.890, 0.15, 0.940, 0.022),
    (-0.52, 0.888, 0.15, 0.945, 0.022),
    (-0.45, 0.868, 0.15, 0.950, 0.022),
    (-0.30, 0.840, 0.15, 1.240, 0.020),
    (-0.16, 0.820, 0.15, 1.435, 0.020),
    (-0.12, 0.818, 0.15, 1.460, 0.020),
    (0.30, 0.818, 0.15, 1.462, 0.020),
    (0.56, 0.818, 0.15, 1.460, 0.020),
    (0.62, 0.820, 0.15, 1.445, 0.020),
    (0.80, 0.838, 0.15, 1.290, 0.020),
    (1.08, 0.872, 0.15, 1.010, 0.022),
    (1.14, 0.890, 0.15, 0.985, 0.022),
    (1.70, 0.890, 0.15, 0.980, 0.022),
    (2.20, 0.868, 0.17, 0.950, 0.025),
    (2.27, 0.820, 0.22, 0.900, 0.028),
    (2.30, 0.760, 0.26, 0.860, 0.030),
]


def section(hw, zb, zt, step):
    h = zt - zb
    right = [
        (0.46 * hw, zb),
        (0.80 * hw, zb + 0.08 * h),
        (hw, zb + 0.30 * h),
        (hw, zb + 0.60 * h),
        (hw - step, zb + 0.645 * h),
        (0.96 * hw - step, zb + 0.85 * h),
        (0.78 * hw - step, zt),
    ]
    ring = right + [(-x, z) for (x, z) in reversed(right)]
    return ring


def loft(name, stations, material):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = []
    for (y, hw, zb, zt, step) in stations:
        rings.append([bm.verts.new((x, y, z)) for (x, z) in section(hw, zb, zt, step)])
    n = len(rings[0])
    for i in range(len(rings) - 1):
        a, b = rings[i], rings[i + 1]
        for j in range(n):
            k = (j + 1) % n
            bm.faces.new((a[j], a[k], b[k], b[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    col.objects.link(ob)
    ob.data.materials.append(material)
    return ob


body = loft('body', ST, PAINT)
body.data.materials.append(GLASS)      # 1
body.data.materials.append(PAINT2)     # 2

sub = body.modifiers.new('sub', 'SUBSURF')
sub.levels = 1
sub.render_levels = 1
bpy.context.view_layer.objects.active = body
bpy.ops.object.modifier_apply(modifier='sub')

# wheel arch pockets
for ay in (AY_F, AY_R):
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.348, depth=0.34,
                                            location=(sx * 0.76, ay, WR),
                                            rotation=(0, math.radians(90), 0))
        cut = bpy.context.object
        bo = body.modifiers.new('cut', 'BOOLEAN')
        bo.operation = 'DIFFERENCE'
        bo.object = cut
        bo.solver = 'EXACT'
        bpy.context.view_layer.objects.active = body
        bpy.ops.object.modifier_apply(modifier='cut')
        bpy.data.objects.remove(cut, do_unlink=True)

bv = body.modifiers.new('bev', 'BEVEL')
bv.width = 0.008
bv.segments = 2
bv.limit_method = 'ANGLE'
bv.angle_limit = math.radians(30)
bpy.context.view_layer.objects.active = body
bpy.ops.object.modifier_apply(modifier='bev')
for p in body.data.polygons:
    p.use_smooth = True
body.data.use_auto_smooth = True
body.data.auto_smooth_angle = math.radians(34)

# glass assignment
for p in body.data.polygons:
    c, nrm = p.center, p.normal
    gi = 0
    if 1.02 < c.z < 1.365 and abs(nrm.z) < 0.5:
        if abs(nrm.x) > 0.55 and abs(c.x) > 0.55:
            if (-0.24 < c.y < 0.26) or (0.36 < c.y < 0.88):
                gi = 1
        elif nrm.y < -0.35 and -0.50 < c.y < -0.12 and abs(c.x) < 0.56:
            gi = 1
        elif nrm.y > 0.35 and 0.58 < c.y < 1.06 and abs(c.x) < 0.56:
            gi = 1
    p.material_index = gi


# ------------------------------------------------------------------ details
def box(name, c, s, material, bevel=0.012, rot=None):
    me2 = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= s[0]
        v.co.y *= s[1]
        v.co.z *= s[2]
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
                        offset=bevel, segments=2, affect='EDGES', clamp_overlap=True)
    bm.to_mesh(me2)
    bm.free()
    ob = bpy.data.objects.new(name, me2)
    ob.location = c
    if rot:
        ob.rotation_euler = rot
    col.objects.link(ob)
    ob.data.materials.append(material)
    return ob


def cyl(name, c, r, depth, material, axis='X', verts=16):
    me2 = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=verts,
                          radius1=r, radius2=r, depth=depth)
    if axis == 'X':
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.radians(90), 3, 'Y'))
    elif axis == 'Y':
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.radians(90), 3, 'X'))
    bm.to_mesh(me2)
    bm.free()
    ob = bpy.data.objects.new(name, me2)
    ob.location = c
    col.objects.link(ob)
    ob.data.materials.append(material)
    return ob


box('grille', (0, -2.255, 0.66), (0.66, 0.03, 0.15), PAINT2, 0.006)
box('grille_bar', (0, -2.263, 0.66), (0.70, 0.02, 0.022), CHROME, 0.004)
for sx in (-1, 1):
    box('head_%d' % sx, (sx * 0.58, -2.258, 0.72), (0.24, 0.02, 0.095), LIGHT, 0.010)
    box('head_ring_%d' % sx, (sx * 0.58, -2.252, 0.72), (0.27, 0.018, 0.125), CHROME, 0.008)
    box('tail_%d' % sx, (sx * 0.60, 2.295, 0.80), (0.24, 0.022, 0.12), TAIL, 0.010)
    box('fog_%d' % sx, (sx * 0.48, -2.256, 0.46), (0.12, 0.018, 0.055), LIGHT, 0.008)
    box('mirror_%d' % sx, (sx * 1.00, -0.34, 1.01), (0.10, 0.055, 0.07), PAINT, 0.016)
    box('mirror_arm_%d' % sx, (sx * 0.885, -0.34, 0.99), (0.075, 0.03, 0.022), PAINT2, 0.005)
    box('seam_a_%d' % sx, (sx * 0.893, -0.42, 0.60), (0.012, 0.010, 0.66), PAINT2, 0.0)
    box('seam_b_%d' % sx, (sx * 0.893, 0.35, 0.60), (0.012, 0.010, 0.66), PAINT2, 0.0)
    box('seam_c_%d' % sx, (sx * 0.893, 1.06, 0.60), (0.012, 0.010, 0.60), PAINT2, 0.0)
    box('handle_%d' % sx, (sx * 0.900, -0.14, 0.86), (0.018, 0.15, 0.032), CHROME, 0.007)
    box('handle2_%d' % sx, (sx * 0.900, 0.66, 0.86), (0.018, 0.15, 0.032), CHROME, 0.007)

box('bumper_f', (0, -2.285, 0.44), (1.68, 0.05, 0.16), PAINT2, 0.028)
box('bumper_r', (0, 2.325, 0.46), (1.66, 0.05, 0.16), PAINT2, 0.028)
box('plate_f', (0, -2.305, 0.54), (0.42, 0.02, 0.10), PLATE, 0.005)
box('plate_r', (0, 2.345, 0.56), (0.42, 0.02, 0.10), PLATE, 0.005)
cyl('exhaust', (0.50, 2.335, 0.33), 0.036, 0.13, CHROME, 'Y', 10)
box('wiper', (0, -0.50, 0.965), (0.92, 0.018, 0.012), PAINT2, 0.0)

# ------------------------------------------------------------------ wheels
for sx, side in ((-1, 'Z'), (1, 'P')):
    for ay, fb in ((AY_F, 'P'), (AY_R, 'T')):
        emp = bpy.data.objects.new('Wheel_%s_%s' % (fb, side), None)
        emp.empty_display_size = 0.2
        emp.location = (sx * TRACK_HALF, ay, WR)
        col.objects.link(emp)
        t = cyl('tyre_%s%s' % (fb, side), (0, 0, 0), WR, TW, RUBBER, 'X', 16)
        r = cyl('rim_%s%s' % (fb, side), (sx * 0.005, 0, 0), 0.195, TW - 0.09, PAINT2, 'X', 12)
        hub = cyl('hub_%s%s' % (fb, side), (sx * 0.03, 0, 0), 0.05, TW - 0.02, CHROME, 'X', 10)
        parts = [t, r, hub]
        for k in range(5):
            a = math.radians(k * 72)
            parts.append(box('spoke_%s%s_%d' % (fb, side, k),
                             (sx * 0.035, 0.10 * math.cos(a), 0.10 * math.sin(a)),
                             (TW - 0.03, 0.048, 0.024), CHROME, 0.004, rot=(a, 0, 0)))
        for ob in parts:
            ob.parent = emp
            ob.matrix_parent_inverse = Matrix.Identity(4)

# ------------------------------------------------------------------ interior
box('cabin_liner', (0, 0.26, 0.94), (1.28, 1.10, 0.36), INNER, 0.02)
box('parcel_shelf', (0, 0.86, 0.99), (1.22, 0.24, 0.04), INNER, 0.01)
box('Dashboard', (0, -0.30, 0.86), (1.44, 0.22, 0.13), INNER, 0.02)
box('console', (0, -0.05, 0.78), (0.28, 0.56, 0.16), INNER, 0.02)
box('cluster', (-0.38, -0.35, 0.92), (0.34, 0.06, 0.12), CLUSTER, 0.010)
box('screen', (0.06, -0.375, 0.90), (0.22, 0.04, 0.10), CLUSTER, 0.008)
box('seat_l', (-0.36, 0.16, 0.76), (0.44, 0.44, 0.28), SEAT, 0.03)
box('seatback_l', (-0.36, 0.37, 0.96), (0.44, 0.11, 0.42), SEAT, 0.03)
box('seat_r', (0.36, 0.16, 0.76), (0.44, 0.44, 0.28), SEAT, 0.03)
box('seatback_r', (0.36, 0.37, 0.96), (0.44, 0.11, 0.42), SEAT, 0.03)
box('bench', (0, 0.92, 0.74), (1.18, 0.42, 0.26), SEAT, 0.03)
box('benchback', (0, 1.09, 0.90), (1.18, 0.11, 0.28), SEAT, 0.03)
box('mirror_rear', (0, -0.22, 1.30), (0.24, 0.03, 0.06), PAINT2, 0.010)

bpy.ops.mesh.primitive_torus_add(major_radius=0.150, minor_radius=0.023, major_segments=20, minor_segments=8,
                                 location=(-0.38, -0.22, 0.98), rotation=(math.radians(64), 0, 0))
sw = bpy.context.object
sw.name = 'SteeringWheel'
sw.data.materials.append(INNER)
cyl('gear_lever', (0, -0.02, 0.86), 0.017, 0.18, CHROME, 'Z', 8)
box('gear_knob', (0, -0.02, 0.96), (0.05, 0.05, 0.05), INNER, 0.012)
for nm, x in (('arrowSpeed', -0.45), ('arrowTahom', -0.31)):
    box(nm, (x, -0.385, 0.92), (0.008, 0.008, 0.09), CHROME, 0.0)

# ------------------------------------------------------------------ reference lines
refs = []
for z in (BELT, ROOF, CLEAR):
    refs.append(box('ref_h_%d' % int(z * 100), (-1.30, 0.02, z), (0.006, 4.60, 0.006), REF, 0.0))
for ay in (AY_F, AY_R):
    refs.append(box('ref_v_%d' % int(ay * 100), (-1.30, ay, 0.75), (0.006, 0.006, 1.50), REF, 0.0))
refs.append(box('ref_axle', (-1.30, 0.02, WR), (0.006, 4.60, 0.006), REF, 0.0))

# ------------------------------------------------------------------ render
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 900
scene.render.resolution_y = 520
world = bpy.data.worlds.new('w')
scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.55, 0.62, 0.70, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 1.1

sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
sun.data.energy = 3.4
sun.data.shadow_buffer_bias = 0.05
sun.rotation_euler = (math.radians(52), math.radians(8), math.radians(40))
col.objects.link(sun)

cam_data = bpy.data.cameras.new('cam')
cam_data.type = 'ORTHO'
cam = bpy.data.objects.new('cam', cam_data)
col.objects.link(cam)
scene.camera = cam

bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
gp = bpy.context.object
gp.name = 'GroundPlane'
gp.data.materials.append(mat('ground', (0.32, 0.32, 0.33), 0.9, 0.0))


def shoot(tag, loc, tgt, osc=None, lens=None):
    if osc:
        cam_data.type = 'ORTHO'
        cam_data.ortho_scale = osc
    else:
        cam_data.type = 'PERSP'
        cam_data.lens = lens
    cam.location = loc
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = '/tmp/car3-%s.png' % tag
    bpy.ops.render.render(write_still=True)


shoot('ref', (9.0, 0.02, 0.73), (0, 0.02, 0.73), 5.2)
for r in refs:
    bpy.data.objects.remove(r, do_unlink=True)
shoot('side', (9.0, 0.02, 0.73), (0, 0.02, 0.73), 5.2)
shoot('front', (0, -9.0, 0.73), (0, 0, 0.73), 2.4)
shoot('rear', (0, 9.0, 0.73), (0, 0, 0.73), 2.4)
shoot('3q', (4.6, -6.4, 1.55), (0, -0.05, 0.75), lens=62)
shoot('nose', (2.0, -3.2, 1.05), (0, -2.1, 0.68), lens=85)

# ------------------------------------------------------------------ export
bpy.ops.object.select_all(action='SELECT')
for ob in list(bpy.data.objects):
    if ob.name in ('cam', 'sun', 'GroundPlane'):
        ob.select_set(False)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB',
                          use_selection=True, export_apply=True)
print('EXPORTED', os.path.abspath(OUT))
