import bpy, bmesh, math, os, sys
from mathutils import Vector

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
            b.inputs['Emission Strength'].default_value = 1.4
    if alpha < 1.0:
        b.inputs['Alpha'].default_value = alpha
        m.blend_method = 'BLEND'
    return m


PAINT = mat('paint', (0.86, 0.86, 0.83), 0.32, 0.05)
PAINT2 = mat('paint_dark', (0.10, 0.11, 0.13), 0.40, 0.05)
GLASS = mat('glass', (0.42, 0.55, 0.62), 0.06, 0.0, alpha=0.34)
CHROME = mat('chrome', (0.80, 0.82, 0.84), 0.22, 0.55)
RUBBER = mat('rubber', (0.045, 0.045, 0.05), 0.95, 0.0)
LIGHT = mat('headlight', (0.92, 0.94, 0.95), 0.18, 0.0, emit=(1.0, 0.96, 0.86))
TAIL = mat('taillight', (0.55, 0.06, 0.06), 0.25, 0.0, emit=(0.85, 0.08, 0.06))
INNER = mat('interior', (0.11, 0.11, 0.12), 0.75, 0.0)
CLUSTER = mat('cluster', (0.05, 0.10, 0.16), 0.35, 0.0, emit=(0.30, 0.62, 0.90))


def box(name, c, s, material, bevel=0.035, taper=None, rot=None, seg=2, endtaper=None):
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
                        offset=bevel, segments=seg, affect='EDGES')
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    ob.location = c
    if rot:
        ob.rotation_euler = rot
    col.objects.link(ob)
    ob.data.materials.append(material)
    return ob


def cyl(name, c, r, depth, material, axis='X', verts=16):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=verts,
                          radius1=r, radius2=r, depth=depth)
    if axis == 'X':
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0),
                         matrix=mathutils_matrix(0, math.radians(90), 0))
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    ob.location = c
    col.objects.link(ob)
    ob.data.materials.append(material)
    return ob


def mathutils_matrix(rx, ry, rz):
    from mathutils import Matrix
    return (Matrix.Rotation(rz, 3, 'Z') @ Matrix.Rotation(ry, 3, 'Y') @ Matrix.Rotation(rx, 3, 'X'))


# ---------------- body (nose towards -Y) ----------------
box('body_lower', (0, 0.05, 0.62), (1.80, 4.30, 0.54), PAINT, 0.07, endtaper=(0.93, 0.95), seg=3)
box('hood', (0, -1.42, 0.89), (1.68, 1.55, 0.15), PAINT, 0.06, endtaper=(0.95, 1.0), seg=3)
box('trunk', (0, 1.72, 0.91), (1.66, 0.95, 0.15), PAINT, 0.06, endtaper=(1.0, 0.96), seg=3)
box('skirt', (0, 0.05, 0.40), (1.84, 4.10, 0.16), PAINT2, 0.03)

# greenhouse: glass shell + pillars + roof
box('glass_house', (0, 0.20, 1.13), (1.52, 1.94, 0.44), GLASS, 0.03, taper=(0.86, 0.90), seg=2)
box('roof', (0, 0.22, 1.34), (1.44, 1.84, 0.08), PAINT, 0.045, seg=2)
box('pillar_a_l', (-0.70, -0.72, 1.06), (0.08, 0.09, 0.34), PAINT, 0.02, rot=(0.30, 0, 0))
box('pillar_a_r', (0.70, -0.72, 1.06), (0.08, 0.09, 0.34), PAINT, 0.02, rot=(0.30, 0, 0))
box('pillar_b_l', (-0.72, 0.22, 1.06), (0.07, 0.07, 0.36), PAINT, 0.02)
box('pillar_b_r', (0.72, 0.22, 1.06), (0.07, 0.07, 0.36), PAINT, 0.02)
box('pillar_c_l', (-0.68, 0.90, 1.06), (0.08, 0.10, 0.34), PAINT, 0.02, rot=(-0.26, 0, 0))
box('pillar_c_r', (0.68, 0.90, 1.06), (0.08, 0.10, 0.34), PAINT, 0.02, rot=(-0.26, 0, 0))

# bumpers, grille, lights
box('bumper_f', (0, -2.14, 0.56), (1.74, 0.24, 0.36), PAINT, 0.06, endtaper=(0.94, 1.0), seg=2)
box('bumper_r', (0, 2.14, 0.56), (1.74, 0.24, 0.36), PAINT, 0.06, endtaper=(1.0, 0.95), seg=2)
box('grille', (0, -2.28, 0.80), (1.08, 0.09, 0.24), PAINT2, 0.02)
box('grille_chrome', (0, -2.30, 0.93), (1.14, 0.06, 0.05), CHROME, 0.015)
box('plate_f', (0, -2.31, 0.55), (0.52, 0.05, 0.14), CHROME, 0.01)
box('head_l', (-0.58, -2.12, 0.86), (0.34, 0.06, 0.13), LIGHT, 0.02)
box('head_r', (0.58, -2.12, 0.86), (0.34, 0.06, 0.13), LIGHT, 0.02)
box('tail_l', (-0.60, 2.19, 0.90), (0.36, 0.07, 0.16), TAIL, 0.02)
box('tail_r', (0.60, 2.19, 0.90), (0.36, 0.07, 0.16), TAIL, 0.02)
box('mirror_l', (-0.96, -0.72, 0.96), (0.20, 0.09, 0.10), PAINT2, 0.02)
box('mirror_r', (0.96, -0.72, 0.96), (0.20, 0.09, 0.10), PAINT2, 0.02)
box('door_line_l', (-0.90, 0.10, 0.72), (0.03, 0.02, 0.62), PAINT2, 0.0)
box('door_line_r', (0.90, 0.10, 0.72), (0.03, 0.02, 0.62), PAINT2, 0.0)

# wheels: عجلة = Empty باسم Wheel_F_L وابنها الإطار والجنط (اللعبة بتلف الأب)
for sx in (-1, 1):
    for sy, name, fb in ((-1.42, 'f', 'F'), (1.42, 'r', 'B')):
        side = 'L' if sx < 0 else 'R'
        emp = bpy.data.objects.new('Wheel_%s_%s' % (fb, side), None)
        emp.empty_display_size = 0.2
        emp.location = (sx * 0.84, sy, 0.35)
        col.objects.link(emp)
        t = cyl('tyre_%s%s' % (name, side), (sx * 0.84, sy, 0.35), 0.35, 0.24, RUBBER, 'X', 18)
        r = cyl('rim_%s%s' % (name, side), (sx * 0.86, sy, 0.35), 0.21, 0.26, CHROME, 'X', 12)
        for ob in (t, r):
            ob.parent = emp
            ob.matrix_parent_inverse = emp.matrix_world.inverted()

# ---------------- interior (driver at -X) ----------------
box('dash', (0, -0.58, 0.96), (1.42, 0.22, 0.16), INNER, 0.03)
box('console', (0, -0.42, 0.94), (0.34, 0.70, 0.22), INNER, 0.02)
box('cluster', (-0.42, -0.66, 1.08), (0.38, 0.08, 0.16), CLUSTER, 0.015)
box('screen', (0, -0.70, 1.04), (0.28, 0.05, 0.14), CLUSTER, 0.01)
box('seat_l', (-0.40, 0.42, 1.00), (0.52, 0.52, 0.46), INNER, 0.04)
box('seat_r', (0.40, 0.42, 1.00), (0.52, 0.52, 0.46), INNER, 0.04)
box('bench', (0, 1.18, 0.98), (1.30, 0.50, 0.42), INNER, 0.04)


# steering wheel: torus
bpy.ops.mesh.primitive_torus_add(major_radius=0.17, minor_radius=0.028, major_segments=20, minor_segments=8,
                                 location=(-0.42, -0.50, 1.12), rotation=(math.radians(72), 0, 0))
sw = bpy.context.object
sw.name = 'steering_wheel'
sw.data.materials.append(INNER)

# gear lever
cyl('gear_lever', (0, -0.28, 1.06), 0.025, 0.26, CHROME, 'Z', 8)
box('gear_knob', (0, -0.28, 1.20), (0.08, 0.08, 0.08), INNER, 0.02)

# ---------------- preview render ----------------
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 800
scene.render.resolution_y = 450
scene.render.film_transparent = False
world = bpy.data.worlds.new('w')
scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.55, 0.62, 0.72, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 1.0

sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
sun.data.energy = 4.0
sun.rotation_euler = (math.radians(52), math.radians(12), math.radians(40))
col.objects.link(sun)

cam_data = bpy.data.cameras.new('cam')
cam_data.lens = 52
cam = bpy.data.objects.new('cam', cam_data)
cam.location = (4.6, -5.6, 2.6)
direction = Vector((0, 0, 0.8)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
col.objects.link(cam)
scene.camera = cam

# ground
bpy.ops.mesh.primitive_plane_add(size=24, location=(0, 0, 0))
gp = bpy.context.object
gp.data.materials.append(mat('ground', (0.32, 0.32, 0.33), 0.9, 0.0))

scene.render.filepath = PREV
bpy.ops.render.render(write_still=True)

# ---------------- export ----------------
bpy.ops.object.select_all(action='SELECT')
for ob in list(bpy.data.objects):
    if ob.name in ('cam', 'sun', 'Plane'):
        ob.select_set(False)
bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB',
                          use_selection=True, export_apply=True)
print('EXPORTED', os.path.abspath(OUT))
