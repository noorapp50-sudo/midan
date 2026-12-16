import bpy, bmesh, math, os
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
MODELS = os.path.abspath(os.path.join(HERE, '..', 'assets', 'models'))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = bpy.context.collection


def mat(name, color, rough=0.75, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (color[0], color[1], color[2], 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    return m


def cube_local(name, w, d, h, material, bevel=0.02, drop=True):
    """cube whose origin sits at the TOP centre (the joint), body hanging down"""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0))
    ob = bpy.context.object
    ob.name = name
    ob.scale = (w, d, h)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.transform(Matrix.Translation((0, 0, -h / 2 if drop else 0)))
    ob.data.materials.append(material)
    if bevel > 0:
        md = ob.modifiers.new('bev', 'BEVEL')
        md.width = bevel
        md.segments = 2
        md.limit_method = 'ANGLE'
        md.angle_limit = math.radians(40)
    return ob


def cone_local(name, r1, r2, length, material, seg=12):
    """truncated cone hanging down from the joint at its top"""
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r1, radius2=r2, depth=length, location=(0, 0, 0))
    ob = bpy.context.object
    ob.name = name
    ob.data.transform(Matrix.Translation((0, 0, -length / 2)))
    ob.data.materials.append(material)
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob


def sphere_local(name, rx, ry, rz, material, seg=12, ring=8, shift=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=1, location=(0, 0, 0))
    ob = bpy.context.object
    ob.name = name
    ob.scale = (rx, ry, rz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.transform(Matrix.Translation(shift))
    ob.data.materials.append(material)
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob


def loft_local(name, rings, material, seg=12):
    """elliptical tube from ring list [(z, rx, ry), ...] (z <= 0, origin at the joint)"""
    verts, faces = [], []
    n = len(rings)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        ca, sa = math.cos(a), math.sin(a)
        for (z, rx, ry) in rings:
            verts.append((rx * ca, ry * sa, z))
    for i in range(seg):
        i2 = (i + 1) % seg
        for j in range(n - 1):
            faces.append((i * n + j, i2 * n + j, i2 * n + j + 1, i * n + j + 1))
    # caps
    zt = rings[0][0]
    zb = rings[-1][0]
    verts.append((0, 0, zt)); top = len(verts) - 1
    verts.append((0, 0, zb)); bot = len(verts) - 1
    for i in range(seg):
        i2 = (i + 1) % seg
        faces.append((top, i2 * n, i * n))
        faces.append((bot, (n - 1) + i * n, (n - 1) + i2 * n))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    ob = bpy.data.objects.new(name, me)
    col.objects.link(ob)
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    return ob


def attach(ob, parent, loc):
    ob.parent = parent
    ob.matrix_parent_inverse = Matrix.Identity(4)
    ob.location = loc
    return ob


def make_char(spec, idx):
    H = spec['h']
    skin = mat('skin%d' % idx, spec['skin'], 0.68)
    top = mat('top%d' % idx, spec['top'], 0.82)
    bot = mat('bot%d' % idx, spec['bottom'], 0.85)
    shoe = mat('shoe%d' % idx, spec['shoe'], 0.7)
    head_m = mat('hair%d' % idx, spec['headwear_col'], 0.85)
    dark = mat('dark%d' % idx, (0.06, 0.06, 0.07), 0.8)

    hip_z, knee_z, ankle_z = 0.530 * H, 0.285 * H, 0.050 * H
    sh_z, el_z, wr_z = 0.820 * H, 0.630 * H, 0.470 * H
    neck_z = 0.855 * H
    sw = spec['shoulder'] * H          # half shoulder width
    hw = spec['hip'] * H               # half hip width
    limb = spec['limb']                # limb thickness multiplier

    root = bpy.data.objects.new('root', None)
    col.objects.link(root)

    # torso: shoulders down to hips
    tl = sh_z - hip_z
    torso = loft_local('torso', [
        (0.012 * H, sw * 0.92, 0.108 * H * limb),
        (-0.035 * H, sw, 0.118 * H * limb),
        (-0.110 * H, sw * 0.94, 0.112 * H * limb),
        (-0.190 * H, sw * 0.84, 0.104 * H * limb),
        (-tl * 0.80, hw * 1.00, 0.100 * H * limb),
        (-tl, hw * 1.04, 0.098 * H * limb),
    ], top, 14)
    attach(torso, root, (0, 0, sh_z))

    hips = loft_local('hips', [
        (0.02 * H, hw * 1.02, 0.100 * H * limb),
        (-0.02 * H, hw * 1.08, 0.104 * H * limb),
        (-0.09 * H, hw * 0.98, 0.096 * H * limb),
    ], bot, 12)
    attach(hips, torso, (0, 0, hip_z - sh_z))

    neck = cone_local('neck', 0.042 * H, 0.048 * H, 0.055 * H, skin, 8)
    attach(neck, torso, (0, 0, neck_z - sh_z))

    head = sphere_local('head', 0.075 * H, 0.082 * H, 0.098 * H, skin, 14, 10, (0, 0, 0.070 * H))
    attach(head, neck, (0, 0, 0.050 * H))
    for sx in (1, -1):
        eye = cube_local('eye', 0.016 * H, 0.012 * H, 0.010 * H, dark, 0.0, drop=False)
        attach(eye, head, (sx * 0.028 * H, -0.070 * H, 0.082 * H))
    nose = cube_local('nose', 0.014 * H, 0.020 * H, 0.024 * H, skin, 0.004 * H, drop=False)
    attach(nose, head, (0, -0.078 * H, 0.062 * H))

    # headwear / hair
    hk = spec['headwear']
    if hk == 'hijab':
        cap = sphere_local('hijab', 0.083 * H, 0.090 * H, 0.092 * H, head_m, 12, 8, (0, 0.006 * H, 0.075 * H))
        attach(cap, neck, (0, 0, 0.050 * H))
        drape = cone_local('hijab_drape', 0.070 * H, 0.125 * H, 0.20 * H, head_m, 12)
        attach(drape, neck, (0, 0, 0.038 * H))
    elif hk == 'hair':
        cap = sphere_local('hair', 0.079 * H, 0.085 * H, 0.080 * H, head_m, 12, 8, (0, 0.010 * H, 0.082 * H))
        attach(cap, neck, (0, 0, 0.050 * H))
    elif hk == 'longhair':
        cap = sphere_local('hair', 0.080 * H, 0.086 * H, 0.082 * H, head_m, 12, 8, (0, 0.010 * H, 0.080 * H))
        attach(cap, neck, (0, 0, 0.050 * H))
        fall = cube_local('hair_fall', 0.115 * H, 0.055 * H, 0.19 * H, head_m, 0.02 * H)
        attach(fall, neck, (0, -0.030 * H, 0.048 * H))
    elif hk == 'cap':
        cap = sphere_local('cap', 0.080 * H, 0.086 * H, 0.070 * H, head_m, 12, 6, (0, 0.008 * H, 0.090 * H))
        attach(cap, neck, (0, 0, 0.050 * H))
        brim = cube_local('cap_brim', 0.10 * H, 0.075 * H, 0.012 * H, head_m, 0.006 * H, drop=False)
        attach(brim, neck, (0, 0.055 * H, 0.088 * H))
    else:
        cap = sphere_local('hair', 0.078 * H, 0.084 * H, 0.070 * H, head_m, 12, 8, (0, 0.008 * H, 0.086 * H))
        attach(cap, neck, (0, 0, 0.050 * H))

    if spec.get('beard'):
        beard = cube_local('beard', 0.085 * H, 0.045 * H, 0.045 * H, head_m, 0.012 * H, drop=False)
        attach(beard, neck, (0, 0.040 * H, 0.036 * H))

    # arms
    for side, sx in (('L', 1), ('R', -1)):
        up = cone_local('arm%s' % side, 0.038 * H * limb, 0.031 * H * limb, (sh_z - el_z), top, 12)
        attach(up, torso, (sx * (sw - 0.012 * H), 0, 0.006 * H))
        lo = cone_local('arm%s2' % side, 0.031 * H * limb, 0.026 * H * limb, (el_z - wr_z), spec.get('sleeve', top) if spec.get('long_sleeve', True) else skin, 8)
        attach(lo, up, (0, 0, -(sh_z - el_z)))
        hand = cube_local('hand%s' % side, 0.038 * H, 0.048 * H, 0.075 * H, skin, 0.012 * H)
        attach(hand, lo, (0, 0, -(el_z - wr_z)))

    # legs
    for side, sx in (('L', 1), ('R', -1)):
        up = cone_local('leg%s' % side, 0.056 * H * limb, 0.042 * H * limb, (hip_z - knee_z), bot, 12)
        attach(up, hips, (sx * hw * 0.50, 0, -0.01 * H))
        lo = cone_local('leg%s2' % side, 0.042 * H * limb, 0.032 * H * limb, (knee_z - ankle_z), bot, 12)
        attach(lo, up, (0, 0, -(hip_z - knee_z)))
        foot = cube_local('foot%s' % side, 0.058 * H, 0.115 * H, 0.052 * H, shoe, 0.012 * H, drop=False)
        attach(foot, lo, (0, 0.022 * H, -(knee_z - ankle_z) + 0.012 * H))

    # clothing extras
    if spec.get('skirt'):
        skirt = cone_local('skirt', hw * 1.10, hw * 1.55, 0.30 * H, bot, 12)
        attach(skirt, hips, (0, 0, 0.02 * H))
    if spec.get('bag'):
        bag = cube_local('bag', 0.10 * H, 0.055 * H, 0.14 * H, dark, 0.015 * H)
        attach(bag, torso, (hw * 1.15, -0.045 * H, 0.10 * H))

    root['char'] = spec['name']
    return root


def all_parts(root):
    out = [root]
    for ob in root.children_recursive:
        out.append(ob)
    return out


SPECS = [
    dict(name='m1', h=1.82, shoulder=0.115, hip=0.082, limb=1.05, skin=(0.62, 0.44, 0.30),
         top=(0.90, 0.89, 0.85), bottom=(0.90, 0.89, 0.85), shoe=(0.20, 0.16, 0.12),
         headwear='hair', headwear_col=(0.10, 0.08, 0.07), beard=True, long_sleeve=True),
    dict(name='m2', h=1.71, shoulder=0.108, hip=0.078, limb=1.0, skin=(0.55, 0.38, 0.25),
         top=(0.22, 0.36, 0.52), bottom=(0.16, 0.18, 0.24), shoe=(0.12, 0.11, 0.11),
         headwear='cap', headwear_col=(0.20, 0.26, 0.34), long_sleeve=False),
    dict(name='f1', h=1.63, shoulder=0.093, hip=0.080, limb=0.92, skin=(0.72, 0.55, 0.40),
         top=(0.20, 0.20, 0.24), bottom=(0.20, 0.20, 0.24), shoe=(0.14, 0.12, 0.12),
         headwear='hijab', headwear_col=(0.16, 0.20, 0.30), long_sleeve=True),
    dict(name='f2', h=1.68, shoulder=0.096, hip=0.082, limb=0.94, skin=(0.66, 0.48, 0.34),
         top=(0.62, 0.24, 0.32), bottom=(0.62, 0.24, 0.32), shoe=(0.18, 0.14, 0.14),
         headwear='longhair', headwear_col=(0.16, 0.11, 0.08), skirt=True, long_sleeve=True),
    dict(name='m3', h=1.66, shoulder=0.118, hip=0.092, limb=1.14, skin=(0.48, 0.33, 0.22),
         top=(0.86, 0.84, 0.78), bottom=(0.30, 0.34, 0.30), shoe=(0.16, 0.14, 0.12),
         headwear='none', headwear_col=(0.09, 0.07, 0.06), long_sleeve=False),
    dict(name='f3', h=1.74, shoulder=0.098, hip=0.084, limb=0.96, skin=(0.78, 0.62, 0.46),
         top=(0.28, 0.46, 0.42), bottom=(0.20, 0.22, 0.28), shoe=(0.14, 0.12, 0.12),
         headwear='hijab', headwear_col=(0.72, 0.68, 0.60), bag=True, long_sleeve=True),
]

built = []
for i, spec in enumerate(SPECS):
    root = make_char(spec, i)
    parts = all_parts(root)
    root.location = (i * 0.95, 0, 0)
    built.append((spec, root, parts))
    tris = 0
    for ob in parts:
        if ob.type == 'MESH':
            ob.data.calc_loop_triangles()
            tris += len(ob.data.loop_triangles)
    print('CHAR', spec['name'], 'parts', len(parts) - 1, 'tris', tris)

# export each character
for spec, root, parts in built:
    bpy.ops.object.select_all(action='DESELECT')
    for ob in parts:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = root
    path = os.path.join(MODELS, 'char-%s.glb' % spec['name'])
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True)
    print('EXPORTED', path)

# ---------------- render ----------------
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 800
scene.render.resolution_y = 430
scene.eevee.taa_render_samples = 8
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
fill.data.energy = 500
fill.data.size = 8
fill.location = (-4, 6, 4)
fill.rotation_euler = (Vector((2, 0, 1)) - Vector((-4, 6, 4))).to_track_quat('-Z', 'Y').to_euler()
col.objects.link(fill)
bpy.ops.mesh.primitive_plane_add(size=40, location=(2.4, 0, 0))
gp = bpy.context.object
gp.name = 'GroundPlane'
gp.data.materials.append(mat('ground', (0.30, 0.31, 0.33), 0.9))

cam_data = bpy.data.cameras.new('cam')
cam_data.lens = 55
cam = bpy.data.objects.new('cam', cam_data)
col.objects.link(cam)
scene.camera = cam


def shoot(tag, loc, tgt, lens=55):
    cam_data.lens = lens
    cam.location = loc
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = '/tmp/ch-%s.png' % tag
    bpy.ops.render.render(write_still=True)


if not os.environ.get('NOSHOT'):
    shoot('row', (2.4, -7.4, 1.90), (2.4, 0, 1.05), 52)
    shoot('close', (2.4, -3.6, 1.60), (2.4, 0, 1.18), 60)
print('RENDERED')
