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


# ======================= rig + join + export =======================
import bmesh, re
from mathutils import Vector, Matrix

CHAR_MAT = bpy.data.materials.new('charmat')
CHAR_MAT.use_nodes = True
_nt = CHAR_MAT.node_tree
_bsdf = _nt.nodes.get('Principled BSDF')
_attr = _nt.nodes.new('ShaderNodeVertexColor')
_attr.layer_name = 'Col'
_nt.links.new(_attr.outputs['Color'], _bsdf.inputs['Base Color'])
_bsdf.inputs['Roughness'].default_value = 0.8

BONE_OF = [
    (r'^torso|^bag', 'trunk'),
    (r'^hips|^skirt', 'hips'),
    (r'^neck|^head|^eye|^nose|^hair|^hijab|^cap|^beard', 'head'),
    (r'^armL|^handL', 'armL'), (r'^armR|^handR', 'armR'),
    (r'^legL|^footL', 'legL'), (r'^legR|^footR', 'legR'),
]

def bone_for(name):
    for pat, b in BONE_OF:
        if re.match(pat, name):
            return b
    return 'trunk'

def part_color(ob):
    if not ob.data.materials:
        return (0.6, 0.6, 0.6, 1.0)
    m = ob.data.materials[0]
    n = m.node_tree.nodes.get('Principled BSDF') if m.use_nodes else None
    if n:
        c = n.inputs['Base Color'].default_value
        return (c[0], c[1], c[2], 1.0)
    return (m.diffuse_color[0], m.diffuse_color[1], m.diffuse_color[2], 1.0)

def make_action(arm, name, frames, fn):
    act = bpy.data.actions.new(name)
    arm.animation_data_create()
    arm.animation_data.action = act
    for f in range(1, frames + 1):
        fn(f, frames)
        for pb in arm.pose.bones:
            pb.keyframe_insert('rotation_euler', frame=f)
            pb.keyframe_insert('location', frame=f)
    for fc in act.fcurves:
        for kp in fc.keyframe_points:
            kp.interpolation = 'BEZIER'
    act.use_fake_user = True
    return act

def build_rigged(spec, idx):
    H = spec['h']
    hip_z, ankle_z = 0.530 * H, 0.050 * H
    sh_z, wr_z, neck_z = 0.820 * H, 0.470 * H, 0.855 * H
    sw = spec['shoulder'] * H
    hw = spec['hip'] * H

    root = make_char(spec, idx)
    root.location = (0, 0, 0)
    bpy.context.view_layer.update()
    parts = [ob for ob in root.children_recursive if ob.type == 'MESH']

    groups = {}
    for ob in parts:
        pcol = part_color(ob)
        me = ob.data
        mw = ob.matrix_world.copy()
        me.transform(mw)
        ob.matrix_world = Matrix.Identity(4)
        if not me.color_attributes:
            ca = me.color_attributes.new(name='Col', type='BYTE_COLOR', domain='CORNER')
        ca = me.color_attributes['Col']
        for i in range(len(ca.data)):
            ca.data[i].color = pcol
        bname = bone_for(ob.name)
        vg = ob.vertex_groups.new(name=bname)
        vg.add(range(len(me.vertices)), 1.0, 'REPLACE')
        groups[ob.name] = bname

    for ob in parts:
        ob.data.materials.clear()
        ob.data.materials.append(CHAR_MAT)

    bpy.ops.object.select_all(action='DESELECT')
    for ob in parts:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    body = bpy.context.object
    body.name = 'body'
    for ob in list(bpy.data.objects):
        if ob.type == 'EMPTY' and ob.name != 'body':
            bpy.data.objects.remove(ob, do_unlink=True)

    arm_data = bpy.data.armatures.new('rig')
    arm = bpy.data.objects.new('rig', arm_data)
    col.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode='EDIT')
    eb = arm_data.edit_bones
    b_hips = eb.new('hips'); b_hips.head = (0, 0, hip_z); b_hips.tail = (0, 0, hip_z + 0.04 * H)
    b_trunk = eb.new('trunk'); b_trunk.head = (0, 0, hip_z); b_trunk.tail = (0, 0, sh_z); b_trunk.parent = b_hips
    b_head = eb.new('head'); b_head.head = (0, 0, neck_z); b_head.tail = (0, 0, neck_z + 0.12 * H); b_head.parent = b_trunk
    for side, sx in (('L', 1), ('R', -1)):
        leg = eb.new('leg' + side); leg.head = (sx * hw * 0.5, 0, hip_z); leg.tail = (sx * hw * 0.5, 0, ankle_z); leg.parent = b_hips
        armb = eb.new('arm' + side); armb.head = (sx * (sw - 0.012 * H), 0, sh_z); armb.tail = (sx * (sw - 0.012 * H), 0, wr_z); armb.parent = b_trunk
    bpy.ops.object.mode_set(mode='OBJECT')

    body.parent = arm
    mod = body.modifiers.new('Armature', 'ARMATURE')
    mod.object = arm
    for pb in arm.pose.bones:
        pb.rotation_mode = 'XYZ'

    d = math.radians
    def walk(f, n):
        t = (f - 1) / n * 2 * math.pi
        s = math.sin(t)
        arm.pose.bones['legL'].rotation_euler = (d(26) * s, 0, 0)
        arm.pose.bones['legR'].rotation_euler = (-d(26) * s, 0, 0)
        arm.pose.bones['armL'].rotation_euler = (-d(18) * s, 0, 0)
        arm.pose.bones['armR'].rotation_euler = (d(18) * s, 0, 0)
        arm.pose.bones['trunk'].rotation_euler = (d(2) * math.cos(2 * t), 0, d(1.5) * s)
        arm.pose.bones['hips'].location = (0, 0, 0.012 * H * math.cos(2 * t))
        arm.pose.bones['head'].rotation_euler = (0, 0, -d(1.5) * s)
    def walk_fast(f, n):
        t = (f - 1) / n * 2 * math.pi
        s = math.sin(t)
        arm.pose.bones['legL'].rotation_euler = (d(38) * s, 0, 0)
        arm.pose.bones['legR'].rotation_euler = (-d(38) * s, 0, 0)
        arm.pose.bones['armL'].rotation_euler = (-d(26) * s, 0, 0)
        arm.pose.bones['armR'].rotation_euler = (d(26) * s, 0, 0)
        arm.pose.bones['trunk'].rotation_euler = (d(4), 0, d(2) * s)
        arm.pose.bones['hips'].location = (0, 0, 0.02 * H * math.cos(2 * t))
    def idle(f, n):
        t = (f - 1) / n * 2 * math.pi
        arm.pose.bones['trunk'].rotation_euler = (d(1.4) * math.sin(t), 0, 0)
        arm.pose.bones['head'].rotation_euler = (0, 0, d(1.2) * math.sin(t))
        arm.pose.bones['legL'].rotation_euler = (0, 0, 0)
        arm.pose.bones['legR'].rotation_euler = (0, 0, 0)
        arm.pose.bones['armL'].rotation_euler = (d(3) * math.sin(t), 0, 0)
        arm.pose.bones['armR'].rotation_euler = (-d(3) * math.sin(t), 0, 0)
        arm.pose.bones['hips'].location = (0, 0, 0)
    def idle_look(f, n):
        t = (f - 1) / n * 2 * math.pi
        arm.pose.bones['head'].rotation_euler = (0, d(22) * math.sin(t), 0)
        arm.pose.bones['trunk'].rotation_euler = (0, d(5) * math.sin(t), 0)
        arm.pose.bones['hips'].location = (0, 0, 0)

    acts = [make_action(arm, 'walk', 24, walk), make_action(arm, 'walk-fast', 18, walk_fast),
            make_action(arm, 'idle', 48, idle), make_action(arm, 'idle-look', 60, idle_look)]
    arm.animation_data.action = None
    for a in acts:
        tr = arm.animation_data.nla_tracks.new()
        tr.name = a.name
        tr.strips.new(a.name, 1, a)
        tr.mute = True

    tris = 0
    body.data.calc_loop_triangles()
    tris = len(body.data.loop_triangles)
    bpy.ops.object.select_all(action='DESELECT')
    arm.select_set(True)
    body.select_set(True)
    bpy.context.view_layer.objects.active = arm
    path = os.path.join(MODELS, 'char-%s.glb' % spec['name'])
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True,
                              export_apply=False, export_animations=True,
                              export_nla_strips=True, export_skins=True)
    print('CHAR', spec['name'], 'tris', tris, 'materials', len(body.data.materials), 'bones', len(arm_data.bones))
    bpy.data.objects.remove(body, do_unlink=True)
    bpy.data.objects.remove(arm, do_unlink=True)
    for a in acts:
        if a.users == 0 or True:
            try:
                bpy.data.actions.remove(a)
            except Exception:
                pass

for i, spec in enumerate(SPECS):
    build_rigged(spec, i)

# ---------------- render ----------------
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 800
scene.render.resolution_y = 430
