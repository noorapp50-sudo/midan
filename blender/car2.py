import bpy, bmesh, math, os
from mathutils import Vector, Matrix

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'models', 'car-player.glb')
PREV = '/tmp/car-preview.png'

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


PAINT = mat('paint', (0.85, 0.86, 0.85), 0.28, 0.05)
PAINT2 = mat('paint_dark', (0.07, 0.08, 0.09), 0.42, 0.05)
GLASS = mat('glass', (0.30, 0.40, 0.47), 0.05, 0.0, alpha=0.30)
CHROME = mat('chrome', (0.80, 0.82, 0.85), 0.20, 0.35)
RUBBER = mat('rubber', (0.045, 0.045, 0.05), 0.95, 0.0)
LIGHT = mat('headlight', (0.93, 0.94, 0.92), 0.14, 0.0, emit=(1.0, 0.97, 0.88))
TAIL = mat('taillight', (0.34, 0.03, 0.03), 0.20, 0.0, emit=(0.62, 0.05, 0.04))
INNER = mat('interior', (0.09, 0.09, 0.10), 0.78, 0.0)
SEAT = mat('seat', (0.18, 0.16, 0.15), 0.85, 0.0)
CLUSTER = mat('cluster', (0.04, 0.09, 0.14), 0.30, 0.0, emit=(0.28, 0.58, 0.86))
PLATE = mat('plate', (0.86, 0.86, 0.80), 0.55, 0.0)

# ---------------------------------------------------------------- proportions
L, W, H = 4.55, 1.78, 1.46
Y_F, Y_R = -2.25, 2.30            # nose, tail
WB = 2.70                          # wheelbase
AY_F, AY_R = Y_F + 0.90, Y_R - 0.95   # axles: -1.35, +1.35
WR, TW = 0.32, 0.21                # wheel radius, tyre width
CLEAR = 0.15                       # ground clearance
BELT = 0.95
HW = W / 2.0
CAB_IN = 0.08                      # cabin inset from body sides

# stations: (y, halfWidth, zBottom, zTop, beltStep)
ST = [
    (-2.25, 0.74, 0.30, 0.80, 0.0),
    (-2.10, 0.83, 0.20, 0.84, 0.0),
    (-1.75, 0.885, 0.16, 0.86, 0.0),
    (-1.10, 0.890, 0.15, 0.905, 0.0),
    (-0.78, 0.890, 0.15, 0.95, 0.0),
    (-0.70, 0.810, 0.15, 1.02, 0.02),
    (-0.60, 0.810, 0.15, 1.44, 0.02),
    (-0.10, 0.810, 0.15, 1.46, 0.02),
    (0.55, 0.810, 0.15, 1.46, 0.02),
    (0.86, 0.830, 0.15, 1.30, 0.015),
    (1.15, 0.890, 0.15, 1.00, 0.0),
    (1.70, 0.890, 0.15, 0.98, 0.0),
    (2.10, 0.860, 0.18, 0.94, 0.0),
    (2.30, 0.780, 0.28, 0.82, 0.0),
]


def section(hw, zb, zt, step):
    h = zt - zb
    right = [
        (0.58 * hw, zb),
        (0.92 * hw, zb + 0.10 * h),
        (hw, zb + 0.40 * h),
        (hw, zb + 0.62 * h),
        (hw - step, zb + 0.66 * h),
        (0.93 * hw - step, zb + 0.87 * h),
        (0.76 * hw - step, zt),
    ]
    pts = right + [(-x, z) for (x, z) in reversed(right[1:-1])] + [(-right[0][0], zb)]
    return pts


def loft(name, stations, material):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = []
    for (y, hw, zb, zt, step) in stations:
        ring = [bm.verts.new((x, y, z)) for (x, z) in section(hw, zb, zt, step)]
        rings.append(ring)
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
body.data.materials.append(GLASS)     # slot 1
body.data.materials.append(PAINT2)    # slot 2

# subdivision
sub = body.modifiers.new('sub', 'SUBSURF')
sub.levels = 2
sub.render_levels = 2
bpy.context.view_layer.objects.active = body
bpy.ops.object.modifier_apply(modifier='sub')

# wheel arch pockets
for ay in (AY_F, AY_R):
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.405, depth=0.34,
                                            location=(sx * 0.80, ay, WR),
                                            rotation=(0, math.radians(90), 0))
        cut = bpy.context.object
        bo = body.modifiers.new('cut', 'BOOLEAN')
        bo.operation = 'DIFFERENCE'
        bo.object = cut
        bo.solver = 'EXACT'
        bpy.context.view_layer.objects.active = body
        bpy.ops.object.modifier_apply(modifier='cut')
        bpy.data.objects.remove(cut, do_unlink=True)

# bevel + smooth
bv = body.modifiers.new('bev', 'BEVEL')
bv.width = 0.006
bv.segments = 1
bv.limit_method = 'ANGLE'
bv.angle_limit = math.radians(38)
bpy.context.view_layer.objects.active = body
bpy.ops.object.modifier_apply(modifier='bev')
for p in body.data.polygons:
    p.use_smooth = True
body.data.use_auto_smooth = True
body.data.auto_smooth_angle = math.radians(38)

# glass assignment
me = body.data
for p in me.polygons:
    c = p.center
    nrm = p.normal
    gi = 0
    if c.z > 1.00 and c.z < 1.40 and abs(nrm.z) < 0.55:
        if abs(nrm.x) > 0.45:                      # side glass
            if (-0.58 < c.y < 0.40) or (0.52 < c.y < 0.98):
                gi = 1
        elif nrm.y < -0.35 and c.y < -0.30:        # windshield
            gi = 1
        elif nrm.y > 0.35 and c.y > 0.35:          # rear window
            gi = 1
    p.material_index = gi


# ---------------------------------------------------------------- details
def box(name, c, s, material, bevel=0.012, rot=None, taper=None):
    me2 = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= s[0]
        v.co.y *= s[1]
        v.co.z *= s[2]
    if taper:
        fx, fy = taper
        for v in bm.verts:
            if v.co.z > 0:
                v.co.x *= fx
                v.co.y *= fy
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


def cyl(name, c, r, depth, material, axis='X', verts=16, rot=None):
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


# grille + lights, slightly inset in the nose
box('grille', (0, -2.245, 0.62), (0.62, 0.03, 0.16), PAINT2, 0.008)
box('grille_bar', (0, -2.255, 0.62), (0.66, 0.02, 0.025), CHROME, 0.005)
for sx in (-1, 1):
    box('head_%d' % sx, (sx * 0.56, -2.25, 0.70), (0.26, 0.025, 0.10), LIGHT, 0.012)
    box('head_ring_%d' % sx, (sx * 0.56, -2.243, 0.70), (0.29, 0.02, 0.13), CHROME, 0.01)
    box('tail_%d' % sx, (sx * 0.58, 2.295, 0.78), (0.26, 0.025, 0.13), TAIL, 0.012)
    box('fog_%d' % sx, (sx * 0.50, -2.25, 0.45), (0.13, 0.02, 0.06), LIGHT, 0.01)
    # mirror on a stalk
    box('mirror_%d' % sx, (sx * 1.02, -0.60, 1.02), (0.11, 0.06, 0.075), PAINT, 0.018)
    box('mirror_arm_%d' % sx, (sx * 0.90, -0.60, 1.00), (0.07, 0.035, 0.025), PAINT2, 0.006)
    # door shut lines
    box('seam_a_%d' % sx, (sx * 0.885, -0.52, 0.62), (0.014, 0.012, 0.68), PAINT2, 0.0)
    box('seam_b_%d' % sx, (sx * 0.885, 0.46, 0.62), (0.014, 0.012, 0.68), PAINT2, 0.0)
    box('seam_c_%d' % sx, (sx * 0.885, 1.10, 0.62), (0.014, 0.012, 0.60), PAINT2, 0.0)
    box('handle_%d' % sx, (sx * 0.895, -0.22, 0.86), (0.02, 0.16, 0.035), CHROME, 0.008)
    box('handle2_%d' % sx, (sx * 0.895, 0.74, 0.86), (0.02, 0.16, 0.035), CHROME, 0.008)

box('bumper_f', (0, -2.28, 0.42), (1.66, 0.06, 0.17), PAINT2, 0.03, taper=(1.0, 1.0))
box('bumper_r', (0, 2.32, 0.44), (1.64, 0.06, 0.17), PAINT2, 0.03)
box('plate_f', (0, -2.30, 0.52), (0.42, 0.02, 0.11), PLATE, 0.006)
box('plate_r', (0, 2.34, 0.55), (0.42, 0.02, 0.11), PLATE, 0.006)
cyl('exhaust', (0.52, 2.33, 0.32), 0.038, 0.14, CHROME, 'Y', 10)
box('wiper', (0, -0.76, 0.97), (0.95, 0.02, 0.014), PAINT2, 0.0)

# ---------------------------------------------------------------- wheels
for sx, side in ((-1, 'Z'), (1, 'P')):
    for ay, fb in ((AY_F, 'P'), (AY_R, 'T')):
        emp = bpy.data.objects.new('Wheel_%s_%s' % (fb, side), None)
        emp.empty_display_size = 0.2
        emp.location = (sx * (HW - 0.09), ay, WR)
        col.objects.link(emp)
        t = cyl('tyre_%s%s' % (fb, side), (0, 0, 0), WR, TW, RUBBER, 'X', 16)
        r = cyl('rim_%s%s' % (fb, side), (sx * 0.010, 0, 0), 0.195, TW - 0.08, PAINT2, 'X', 12)
        hub = cyl('hub_%s%s' % (fb, side), (sx * 0.03, 0, 0), 0.055, TW - 0.01, CHROME, 'X', 10)
        parts = [t, r, hub]
        for k in range(5):
            a = math.radians(k * 72)
            sp = box('spoke_%s%s_%d' % (fb, side, k),
                     (sx * 0.035, 0.105 * math.cos(a), 0.105 * math.sin(a)),
                     (TW - 0.02, 0.05, 0.026), CHROME, 0.004,
                     rot=(a, 0, 0))
            parts.append(sp)
        for ob in parts:
            ob.parent = emp
            ob.matrix_parent_inverse = Matrix.Identity(4)

# ---------------------------------------------------------------- interior
box('Dashboard', (0, -0.56, 0.87), (1.42, 0.22, 0.13), INNER, 0.02)
box('console', (0, -0.30, 0.80), (0.28, 0.56, 0.16), INNER, 0.02)
box('cluster', (-0.40, -0.615, 0.93), (0.34, 0.06, 0.13), CLUSTER, 0.012)
box('screen', (0.06, -0.645, 0.91), (0.22, 0.04, 0.11), CLUSTER, 0.01)
box('seat_l', (-0.38, 0.18, 0.78), (0.44, 0.46, 0.30), SEAT, 0.03)
box('seatback_l', (-0.38, 0.40, 0.99), (0.44, 0.11, 0.44), SEAT, 0.03)
box('seat_r', (0.38, 0.18, 0.78), (0.44, 0.46, 0.30), SEAT, 0.03)
box('seatback_r', (0.38, 0.40, 0.99), (0.44, 0.11, 0.44), SEAT, 0.03)
box('bench', (0, 1.02, 0.76), (1.20, 0.42, 0.28), SEAT, 0.03)
box('benchback', (0, 1.20, 0.94), (1.20, 0.11, 0.30), SEAT, 0.03)
box('mirror_rear', (0, -0.44, 1.28), (0.26, 0.035, 0.07), PAINT2, 0.012)

bpy.ops.mesh.primitive_torus_add(major_radius=0.155, minor_radius=0.024, major_segments=20, minor_segments=8,
                                 location=(-0.40, -0.46, 0.99), rotation=(math.radians(66), 0, 0))
sw = bpy.context.object
sw.name = 'SteeringWheel'
sw.data.materials.append(INNER)
cyl('gear_lever', (0, -0.24, 0.90), 0.018, 0.20, CHROME, 'Z', 8)
box('gear_knob', (0, -0.24, 1.01), (0.055, 0.055, 0.055), INNER, 0.015)
for nm, x in (('arrowSpeed', -0.48), ('arrowTahom', -0.32)):
    box(nm, (x, -0.65, 0.93), (0.009, 0.009, 0.10), CHROME, 0.0)

# ---------------------------------------------------------------- render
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
cam_data.ortho_scale = 5.4
cam = bpy.data.objects.new('cam', cam_data)
col.objects.link(cam)
scene.camera = cam

bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
gp = bpy.context.object
gp.name = 'GroundPlane'
gp.data.materials.append(mat('ground', (0.32, 0.32, 0.33), 0.9, 0.0))

views = (
    ('side', (9.0, 0.02, 0.72), (0, 0.02, 0.72), 5.2),
    ('front', (0, -9.0, 0.72), (0, 0, 0.72), 3.2),
    ('rear', (0, 9.0, 0.72), (0, 0, 0.72), 3.2),
)
for tag, loc, tgt, osc in views:
    cam_data.ortho_scale = osc
    cam.location = loc
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = '/tmp/car2-%s.png' % tag
    bpy.ops.render.render(write_still=True)

cam_data.type = 'PERSP'
cam_data.lens = 62
cam.location = (4.6, -6.4, 1.6)
cam.rotation_euler = (Vector((0, -0.05, 0.75)) - Vector(cam.location)).to_track_quat('-Z', 'Y').to_euler()
scene.render.filepath = '/tmp/car2-3q.png'
bpy.ops.render.render(write_still=True)

# ---------------------------------------------------------------- export
bpy.ops.object.select_all(action='SELECT')
for ob in list(bpy.data.objects):
    if ob.name in ('cam', 'sun', 'GroundPlane'):
        ob.select_set(False)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB',
                          use_selection=True, export_apply=True)
print('EXPORTED', os.path.abspath(OUT))
