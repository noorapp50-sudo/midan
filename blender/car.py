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


PAINT = mat('paint', (0.88, 0.88, 0.85), 0.30, 0.05)
PAINT2 = mat('paint_dark', (0.075, 0.085, 0.10), 0.45, 0.05)
GLASS = mat('glass', (0.34, 0.44, 0.50), 0.06, 0.0, alpha=0.26)
CHROME = mat('chrome', (0.78, 0.80, 0.83), 0.24, 0.30)
RUBBER = mat('rubber', (0.045, 0.045, 0.05), 0.95, 0.0)
LIGHT = mat('headlight', (0.93, 0.94, 0.92), 0.16, 0.0, emit=(1.0, 0.97, 0.88))
TAIL = mat('taillight', (0.34, 0.03, 0.03), 0.22, 0.0, emit=(0.62, 0.05, 0.04))
INNER = mat('interior', (0.10, 0.10, 0.11), 0.78, 0.0)
SEAT = mat('seat', (0.20, 0.18, 0.16), 0.85, 0.0)
CLUSTER = mat('cluster', (0.04, 0.09, 0.14), 0.30, 0.0, emit=(0.28, 0.58, 0.86))
PLATE = mat('plate', (0.86, 0.86, 0.80), 0.55, 0.0)


def _finish(me, name, loc, material, rot=None):
    ob = bpy.data.objects.new(name, me)
    ob.location = loc
    if rot:
        ob.rotation_euler = rot
    col.objects.link(ob)
    ob.data.materials.append(material)
    return ob


def box(name, c, s, material, bevel=0.03, taper=None, endtaper=None, rot=None, seg=2):
    me = bpy.data.meshes.new(name)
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
    if endtaper:
        fx, fy = endtaper
        for v in bm.verts:
            if v.co.y < 0:
                v.co.x *= fx
            else:
                v.co.x *= fy
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
                        offset=bevel, segments=seg, affect='EDGES', clamp_overlap=True)
    bm.to_mesh(me)
    bm.free()
    return _finish(me, name, c, material, rot)


def cyl(name, c, r, depth, material, axis='X', verts=16):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=verts,
                          radius1=r, radius2=r, depth=depth)
    if axis == 'X':
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0),
                         matrix=Matrix.Rotation(math.radians(90), 3, 'Y'))
    elif axis == 'Y':
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0),
                         matrix=Matrix.Rotation(math.radians(90), 3, 'X'))
    bm.to_mesh(me)
    bm.free()
    return _finish(me, name, c, material)


def profile(name, pts, x0, x1, material, bevel=0.018, seg=2):
    """extrude a YZ outline across X"""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    vs = [bm.verts.new((x0, y, z)) for (y, z) in pts]
    f = bm.faces.new(vs)
    res = bmesh.ops.extrude_face_region(bm, geom=[f])
    newv = [g for g in res['geom'] if isinstance(g, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=newv, vec=(x1 - x0, 0, 0))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0008)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
                        offset=bevel, segments=seg, affect='EDGES', clamp_overlap=True)
    bm.to_mesh(me)
    bm.free()
    return _finish(me, name, (0, 0, 0), material)


# ================= lower body with wheel arches =================
WB_F, WB_R, WR, AR = -1.42, 1.42, 0.33, 0.405   # axles, wheel radius, arch radius
HW = 0.86                                        # body half width
BELT = 1.00

pts = [(-2.16, 0.33), (-1.82, 0.33)]
for i in range(9):
    a = math.radians(180 - i * 180 / 8)
    pts.append((WB_F + AR * math.cos(a), WR + AR * math.sin(a)))
pts += [(-1.02, 0.33), (1.02, 0.33)]
for i in range(9):
    a = math.radians(180 - i * 180 / 8)
    pts.append((WB_R + AR * math.cos(a), WR + AR * math.sin(a)))
pts += [
    (2.16, 0.33),
    (2.16, 0.70),
    (2.06, 0.99),
    (1.60, 1.02),
    (0.85, 1.03),
    (-0.58, 1.02),
    (-1.05, 1.04),
    (-2.00, 0.97),
    (-2.16, 0.86),
]
profile('body', pts, -HW, HW, PAINT, bevel=0.0, seg=1)

# rocker + wheel well liners
box('rocker_l', (-HW + 0.042, 0, 0.30), (0.09, 2.00, 0.15), PAINT2, 0.015)
box('rocker_r', (HW - 0.042, 0, 0.30), (0.09, 2.00, 0.15), PAINT2, 0.015)
for wy in (WB_F, WB_R):
    box('well_%d' % int(wy * 10), (0, wy, 0.42), (1.16, 0.78, 0.26), PAINT2, 0.02)

# ================= greenhouse =================
GH_Z0, GH_Z1 = 1.02, 1.45
box('windshield', (0, -0.44, 1.235), (1.40, 0.03, 0.52), GLASS, 0.0, taper=(0.93, 1.0), rot=(math.radians(-31), 0, 0))
box('rear_window', (0, 1.40, 1.235), (1.36, 0.03, 0.50), GLASS, 0.0, taper=(0.94, 1.0), rot=(math.radians(33), 0, 0))
box('roof', (0, 0.46, GH_Z1 + 0.02), (1.30, 1.62, 0.07), PAINT, 0.045, seg=2)
box('roof_rail_l', (-0.58, 0.46, GH_Z1 + 0.045), (0.035, 1.36, 0.022), PAINT2, 0.006)
box('roof_rail_r', (0.58, 0.46, GH_Z1 + 0.045), (0.035, 1.36, 0.022), PAINT2, 0.006)

for sx in (-1, 1):
    box('glass_f_%d' % sx, (sx * 0.735, 0.06, 1.24), (0.035, 0.96, 0.40), GLASS, 0.0, taper=(1.0, 0.97))
    box('glass_r_%d' % sx, (sx * 0.735, 1.10, 1.24), (0.035, 0.72, 0.40), GLASS, 0.0, taper=(1.0, 0.97))
    box('pA_%d' % sx, (sx * 0.70, -0.50, 1.24), (0.08, 0.09, 0.48), PAINT, 0.02, rot=(math.radians(-31), 0, 0))
    box('pB_%d' % sx, (sx * 0.745, 0.56, 1.24), (0.075, 0.075, 0.42), PAINT, 0.015)
    box('pC_%d' % sx, (sx * 0.70, 1.42, 1.24), (0.08, 0.09, 0.46), PAINT, 0.02, rot=(math.radians(33), 0, 0))
    box('belt_%d' % sx, (sx * (HW + 0.01), 0.35, 1.03), (0.05, 2.26, 0.05), PAINT2, 0.01)
    box('seam_a_%d' % sx, (sx * (HW + 0.005), -0.48, 0.72), (0.025, 0.02, 0.58), PAINT2, 0.0)
    box('seam_b_%d' % sx, (sx * (HW + 0.005), 0.50, 0.72), (0.025, 0.02, 0.58), PAINT2, 0.0)
    box('seam_c_%d' % sx, (sx * (HW + 0.005), 1.30, 0.72), (0.025, 0.02, 0.52), PAINT2, 0.0)
    box('handle_%d' % sx, (sx * (HW + 0.02), -0.26, 0.95), (0.035, 0.19, 0.05), CHROME, 0.01)
    box('handle2_%d' % sx, (sx * (HW + 0.02), 0.74, 0.95), (0.035, 0.19, 0.05), CHROME, 0.01)
    box('mirror_%d' % sx, (sx * (HW + 0.13), -0.50, 1.07), (0.15, 0.085, 0.095), PAINT2, 0.02)
    box('mirror_arm_%d' % sx, (sx * (HW + 0.05), -0.50, 1.04), (0.10, 0.045, 0.035), PAINT2, 0.008)

box('hood_line_l', (-0.80, -1.30, 0.985), (0.02, 1.44, 0.012), PAINT2, 0.0)
box('hood_line_r', (0.80, -1.30, 0.985), (0.02, 1.44, 0.012), PAINT2, 0.0)
box('trunk_line', (0, 1.55, 1.045), (1.60, 0.02, 0.012), PAINT2, 0.0)

# ================= front / rear =================
box('bumper_f', (0, -2.14, 0.62), (1.72, 0.16, 0.28), PAINT, 0.04, endtaper=(0.94, 1.0))
box('valance_f', (0, -2.13, 0.44), (1.66, 0.14, 0.14), PAINT2, 0.02)
box('bumper_r', (0, 2.14, 0.62), (1.72, 0.16, 0.28), PAINT, 0.04, endtaper=(1.0, 0.95))
box('valance_r', (0, 2.13, 0.44), (1.66, 0.14, 0.14), PAINT2, 0.02)
box('grille', (0, -2.235, 0.84), (0.86, 0.06, 0.17), PAINT2, 0.015)
box('grille_chrome', (0, -2.248, 0.94), (0.96, 0.045, 0.04), CHROME, 0.01)
box('plate_f', (0, -2.245, 0.56), (0.48, 0.045, 0.13), PLATE, 0.008)
box('plate_r', (0, 2.245, 0.56), (0.48, 0.045, 0.13), PLATE, 0.008)
for sx in (-1, 1):
    box('head_%d' % sx, (sx * 0.60, -2.205, 0.87), (0.30, 0.05, 0.13), LIGHT, 0.018)
    box('fog_%d' % sx, (sx * 0.60, -2.222, 0.56), (0.16, 0.045, 0.08), LIGHT, 0.014)
    box('tail_%d' % sx, (sx * 0.60, 2.22, 0.90), (0.34, 0.06, 0.17), TAIL, 0.02)
    box('tail_s_%d' % sx, (sx * 0.60, 2.225, 0.74), (0.28, 0.05, 0.07), TAIL, 0.012)
cyl('exhaust', (0.55, 2.24, 0.40), 0.045, 0.18, CHROME, 'Y', 10)
box('wiper', (0, -0.56, 1.03), (1.10, 0.04, 0.02), PAINT2, 0.0)

# ================= wheels (empty + children at origin) =================
for sx, side in ((-1, 'Z'), (1, 'P')):
    for wy, fb in ((WB_F, 'P'), (WB_R, 'T')):
        emp = bpy.data.objects.new('Wheel_%s_%s' % (fb, side), None)
        emp.empty_display_size = 0.2
        emp.location = (sx * 0.84, wy, WR)
        col.objects.link(emp)
        t = cyl('tyre_%s%s' % (fb, side), (0, 0, 0), WR, 0.22, RUBBER, 'X', 20)
        r = cyl('rim_%s%s' % (fb, side), (sx * 0.02, 0, 0), 0.205, 0.235, CHROME, 'X', 14)
        for ob in (t, r):
            ob.parent = emp
            ob.location = (ob.location.x, 0, 0)
            ob.matrix_parent_inverse = Matrix.Identity(4)

# ================= interior =================
box('Dashboard', (0, -0.60, 0.99), (1.44, 0.26, 0.16), INNER, 0.03)
box('console', (0, -0.34, 0.92), (0.32, 0.62, 0.20), INNER, 0.02)
box('cluster', (-0.42, -0.685, 1.05), (0.40, 0.09, 0.17), CLUSTER, 0.015)
box('screen', (0.05, -0.72, 1.02), (0.26, 0.05, 0.13), CLUSTER, 0.01)
box('seat_l', (-0.40, 0.30, 0.94), (0.50, 0.50, 0.40), SEAT, 0.04)
box('seatback_l', (-0.40, 0.52, 1.16), (0.50, 0.14, 0.52), SEAT, 0.04)
box('seat_r', (0.40, 0.30, 0.94), (0.50, 0.50, 0.40), SEAT, 0.04)
box('seatback_r', (0.40, 0.52, 1.16), (0.50, 0.14, 0.52), SEAT, 0.04)
box('bench', (0, 1.22, 0.92), (1.34, 0.46, 0.36), SEAT, 0.04)
box('benchback', (0, 1.40, 1.02), (1.32, 0.12, 0.34), SEAT, 0.04)
box('mirror_rear', (0, -0.36, 1.42), (0.30, 0.05, 0.09), PAINT2, 0.015)

bpy.ops.mesh.primitive_torus_add(major_radius=0.165, minor_radius=0.026, major_segments=20, minor_segments=8,
                                 location=(-0.42, -0.50, 1.14), rotation=(math.radians(68), 0, 0))
sw = bpy.context.object
sw.name = 'SteeringWheel'
sw.data.materials.append(INNER)
cyl('sw_hub', (-0.42, -0.48, 1.14), 0.05, 0.06, INNER, 'Y', 8)

cyl('gear_lever', (0, -0.30, 1.02), 0.022, 0.24, CHROME, 'Z', 8)
box('gear_knob', (0, -0.30, 1.16), (0.07, 0.07, 0.07), INNER, 0.02)

# needles (game drives them)
for nm, x, y in (('arrowSpeed', -0.52, -0.735), ('arrowTahom', -0.32, -0.735)):
    box(nm, (x, y, 1.05), (0.012, 0.012, 0.12), CHROME, 0.0)

# ================= preview =================
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 900
scene.render.resolution_y = 520
scene.render.film_transparent = False
world = bpy.data.worlds.new('w')
scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.52, 0.60, 0.70, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 1.05

sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
sun.data.energy = 3.6
sun.data.use_shadow = True
sun.data.shadow_buffer_bias = 0.06
sun.rotation_euler = (math.radians(50), math.radians(10), math.radians(35))
col.objects.link(sun)

cam_data = bpy.data.cameras.new('cam')
cam_data.lens = 58
cam = bpy.data.objects.new('cam', cam_data)
cam.location = (4.2, -6.2, 1.55)
direction = Vector((0, -0.1, 0.72)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
col.objects.link(cam)
scene.camera = cam

bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0))
gp = bpy.context.object
gp.name = 'GroundPlane'
gp.data.materials.append(mat('ground', (0.30, 0.30, 0.31), 0.9, 0.0))

for tag, loc, tgt, lens in (('front', (4.2, -6.2, 1.55), (0, -0.1, 0.72), 58),
                            ('rear', (-4.4, 6.0, 1.75), (0, 0.2, 0.74), 58),
                            ('side', (7.4, 0.1, 1.35), (0, 0.1, 0.78), 62)):
    cam.location = loc
    cam_data.lens = lens
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = '/tmp/car-%s.png' % tag
    bpy.ops.render.render(write_still=True)

# ================= export =================
bpy.ops.object.select_all(action='SELECT')
for ob in list(bpy.data.objects):
    if ob.name in ('cam', 'sun', 'GroundPlane'):
        ob.select_set(False)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB',
                          use_selection=True, export_apply=True)
print('EXPORTED', os.path.abspath(OUT))
