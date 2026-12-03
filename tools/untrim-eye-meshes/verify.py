#!/usr/bin/env python3
"""Check a rebuilt Spec against the Spec it was built from. Independent of build.py.

usage: verify.py OLD_SPEC.vrm NEW_SPEC.vrm
"""
import sys, json, struct, hashlib
import numpy as np
CT = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def load(p):
    b = open(p, 'rb').read(); ln = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + ln]); o = 20 + ln + 8
    views = [b[o + v.get('byteOffset', 0):o + v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]
    return b, j, views
def acc(j, views, i):
    a = j['accessors'][i]; n = NC[a['type']]
    return np.frombuffer(views[a['bufferView']], CT[a['componentType']], a['count'] * n).reshape(a['count'], n)
ob, oj, ov = load(sys.argv[1]); nb, nj, nv = load(sys.argv[2])
ok = True
def check(name, cond, note=''):
    global ok; ok &= bool(cond); print(('PASS ' if cond else 'FAIL ') + name + (': ' + note if note else ''))
fm_o = oj['meshes'][0]; fm_n = nj['meshes'][0]
face_acc = set()
for p in fm_o['primitives']:
    face_acc |= set(p['attributes'].values()) | {p['indices']} | {v for t in p['targets'] for v in t.values()}
face_views = {oj['accessors'][a]['bufferView'] for a in face_acc}
same = sum(1 for i in range(len(ov)) if i not in face_views and ov[i] == nv[i]); other = len(ov) - len(face_views)
check('every buffer view outside the face mesh is byte-identical', same == other, f'{same} of {other}')
# JSON: everything but the face mesh, the lengths and the appended entries is equal
def strip(j, n_acc, n_views, n_mat, n_img, n_tex, n_smp):
    j = json.loads(json.dumps(j))
    for v in j['bufferViews']: v.pop('byteOffset', None); v.pop('byteLength', None)
    j['buffers'][0].pop('byteLength', None)
    for i in face_acc:
        for k in ('count', 'min', 'max'): j['accessors'][i].pop(k, None)
    j['meshes'][0] = None
    for key, n in (('accessors', n_acc), ('bufferViews', n_views), ('materials', n_mat), ('images', n_img), ('textures', n_tex), ('samplers', n_smp)):
        j[key] = j[key][:n]
    return j
counts = [len(oj[k]) for k in ('accessors', 'bufferViews', 'materials', 'images', 'textures', 'samplers')]
check('the JSON is unchanged outside the face mesh and the appended entries', strip(oj, *counts) == strip(nj, *counts))
added = {k: len(nj[k]) - len(oj[k]) for k in ('accessors', 'bufferViews', 'materials', 'images', 'textures', 'samplers', 'nodes', 'meshes', 'skins')}
check('entries appended: 1 material, 1 image, 1 texture, 1 sampler, 1 accessor, 2 buffer views; no nodes, meshes or skins',
      added == dict(accessors=1, bufferViews=2, materials=1, images=1, textures=1, samplers=1, nodes=0, meshes=0, skins=0), str(added))
check('VRM, spring bone and material extensions are unchanged', oj['extensions'] == nj['extensions'] and oj.get('extensionsUsed') == nj.get('extensionsUsed'))
# vertices Spec had keep their index and data
po, pn = fm_o['primitives'][0], fm_n['primitives'][0]; n0 = oj['accessors'][po['attributes']['POSITION']]['count']
for k in ('POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'):
    a, b_ = acc(oj, ov, po['attributes'][k]), acc(nj, nv, pn['attributes'][k])
    check(f'{k}: the first {n0} vertices are bit-identical', np.array_equal(a, b_[:n0]), f'{len(b_)} vertices now')
names = fm_o['extras']['targetNames']; check('the 57 blend shape names are unchanged', names == fm_n['extras']['targetNames'])
changed = []
for t, (to, tn) in enumerate(zip(po['targets'], pn['targets'])):
    for k in ('POSITION', 'NORMAL'):
        if not np.array_equal(acc(oj, ov, to[k]), acc(nj, nv, tn[k])[:n0]): changed.append(names[t])
changed = sorted(set(changed))
check('blend shapes changed on existing vertices are only the joy pair', set(changed) <= {'Fcl_EYE_Joy', 'Fcl_ALL_Joy'}, ', '.join(changed) or 'none')
ej = names.index('Fcl_EYE_Joy'); l, r = names.index('Fcl_EYE_Joy_L'), names.index('Fcl_EYE_Joy_R')
E = acc(nj, nv, pn['targets'][ej]['POSITION']); L = acc(nj, nv, pn['targets'][l]['POSITION']); R = acc(nj, nv, pn['targets'][r]['POSITION'])
if 'Fcl_EYE_Joy' in changed:
    check('the eye-joy shape now moves the eyes, close to left joy plus right joy (within 1 mm)', np.abs(E).max() > 5e-3 and np.abs(E - (L + R)).max() < 1e-3, 'largest difference %.2f mm, largest move %.2f mm' % (np.abs(E - (L + R)).max() * 1000, np.abs(E).max() * 1000))
# the face parts
mats = nj['materials']; pos = acc(nj, nv, pn['attributes']['POSITION']); uv = acc(nj, nv, pn['attributes']['TEXCOORD_0']); w = acc(nj, nv, pn['attributes']['WEIGHTS_0'])
check('all face parts share one set of vertex data', all(p['attributes'] == pn['attributes'] and p['targets'] == pn['targets'] for p in fm_n['primitives']))
check('weights of every vertex sum to 1', np.abs(w.sum(1) - 1).max() < 1e-5, 'largest error %.1e' % np.abs(w.sum(1) - 1).max())
check('no NaN in positions, normals or blend shapes', all(np.isfinite(acc(nj, nv, v)).all() for t in pn['targets'] for v in t.values()) and np.isfinite(pos).all())
print('\npart                       triangles before -> now   texture shown before -> now')
old = {mats[p['material']]['name']: p for p in fm_o['primitives']}
uvo = acc(oj, ov, po['attributes']['TEXCOORD_0'])
def cover(j, views, p, uvs):
    idx = acc(j, views, p['indices']).ravel().reshape(-1, 3); a = uvs[idx]
    return float(np.abs((a[:, 1, 0] - a[:, 0, 0]) * (a[:, 2, 1] - a[:, 0, 1]) - (a[:, 2, 0] - a[:, 0, 0]) * (a[:, 1, 1] - a[:, 0, 1])).sum() / 2 * 100)
for p in fm_n['primitives']:
    nm = mats[p['material']]['name']; idx = acc(nj, nv, p['indices']).ravel()
    check(nm[11:34].ljust(24) + ' indices in range, no degenerate triangles', idx.max() < len(pos) and all(len(set(t)) == 3 for t in idx.reshape(-1, 3).tolist()))
    o = old.get(nm)
    print('  %-24s %5s -> %4d          %6s -> %5.1f %%' % (nm[11:34], (oj['accessors'][o['indices']]['count'] // 3) if o else '-', len(idx) // 3,
          ('%.1f %%' % cover(oj, ov, o, uvo)) if o else '-', cover(nj, nv, p, uv)))
print('\nold sha256', hashlib.sha256(ob).hexdigest(), len(ob), 'bytes')
print('new sha256', hashlib.sha256(nb).hexdigest(), len(nb), 'bytes')
print('\nRESULT:', 'all checks passed' if ok else 'CHECKS FAILED'); sys.exit(0 if ok else 1)
