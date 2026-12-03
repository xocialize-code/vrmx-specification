#!/usr/bin/env python3
"""Give Spec full (untrimmed) eye meshes.

VRoid Studio cuts the iris, highlight, brow and eyeline meshes down to the character's own
art when it exports, and drops the eyelash mesh when its texture is blank. This script takes
Spec and a second export of VRoid's default face made with "Delete Transparent Meshes" off,
checks that the two faces are the same, and writes a copy of Spec whose eye meshes are the
full ones. Every vertex Spec already has keeps its index and all its data; new vertices are
appended. Nothing outside the face mesh is touched.

usage: build.py SPEC.vrm FULL_EXPORT.vrm OUT.vrm [--report report.json]
"""
import sys, json, struct, io, copy, argparse
import numpy as np
from scipy.spatial import cKDTree

CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
GROUPS = ('FaceMouth', 'EyeIris', 'EyeHighlight', 'Face_00_SKIN', 'EyeWhite', 'FaceBrow', 'FaceEyelash', 'FaceEyeline')
REPLACED = ('EyeIris', 'EyeHighlight', 'FaceBrow', 'FaceEyeline')     # meshes swapped for the full ones
ADDED = 'FaceEyelash'                                                  # mesh Spec does not have
TOL_POS, TOL_UV, TOL_DELTA, TOL_W = 2.5e-5, 1e-6, 2e-6, 1e-6           # metres, uv, metres, weight


class GLB:
    def __init__(self, path):
        b = open(path, 'rb').read()
        assert b[:4] == b'glTF' and struct.unpack('<I', b[8:12])[0] == len(b), 'not a GLB'
        ln = struct.unpack('<I', b[12:16])[0]
        assert b[16:20] == b'JSON'
        self.j = json.loads(b[20:20 + ln].decode('utf-8'))
        o = 20 + ln
        bl = struct.unpack('<I', b[o:o + 4])[0]
        assert b[o + 4:o + 8] == b'BIN\x00'
        binc = b[o + 8:o + 8 + bl]
        self.views = [bytes(binc[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]) for v in self.j['bufferViews']]

    def acc(self, i):
        a = self.j['accessors'][i]
        assert 'sparse' not in a and a.get('byteOffset', 0) == 0 and 'byteStride' not in self.j['bufferViews'][a['bufferView']]
        dt, n = np.dtype(CT[a['componentType']]), NC[a['type']]
        return np.frombuffer(self.views[a['bufferView']], dt, a['count'] * n).reshape(a['count'], n).copy()

    def face(self):
        mats = self.j['materials']
        for mi, m in enumerate(self.j['meshes']):
            if any('Face_00_SKIN' in mats[p['material']]['name'] for p in m['primitives']):
                return mi, m
        raise SystemExit('no face mesh')

    def groups(self):
        _, m = self.face()
        out = {}
        for pi, p in enumerate(m['primitives']):
            name = self.j['materials'][p['material']]['name']
            key = [g for g in GROUPS if g in name]
            assert len(key) == 1, name
            assert key[0] not in out, 'a face part split over two primitives'
            out[key[0]] = pi
        return out

    def face_data(self):
        _, m = self.face()
        p0 = m['primitives'][0]
        for p in m['primitives']:
            assert p['attributes'] == p0['attributes'] and p['targets'] == p0['targets'], 'face parts do not share their vertex data'
        at = p0['attributes']
        d = {k: self.acc(at[k]) for k in ('POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0')}
        d['tp'] = np.stack([self.acc(t['POSITION']) for t in p0['targets']])
        d['tn'] = np.stack([self.acc(t['NORMAL']) for t in p0['targets']])
        d['idx'] = {g: self.acc(m['primitives'][pi]['indices']).ravel() for g, pi in self.groups().items()}
        d['names'] = m['extras']['targetNames']
        mi, _ = self.face()
        node = [n for n in self.j['nodes'] if n.get('mesh') == mi][0]
        d['joints'] = [self.j['nodes'][i]['name'] for i in self.j['skins'][node['skin']]['joints']]
        return d

    def write(self, path):
        j = self.j
        blob = bytearray()
        for v, data in zip(j['bufferViews'], self.views):
            while len(blob) % 4: blob.append(0)
            v['byteOffset'] = len(blob); v['byteLength'] = len(data); blob += data
        while len(blob) % 4: blob.append(0)
        j['buffers'][0]['byteLength'] = len(blob)
        js = json.dumps(j, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        js += b' ' * ((4 - len(js) % 4) % 4)
        total = 12 + 8 + len(js) + 8 + len(blob)
        with open(path, 'wb') as f:
            f.write(b'glTF' + struct.pack('<II', 2, total))
            f.write(struct.pack('<I', len(js)) + b'JSON' + js)
            f.write(struct.pack('<I', len(blob)) + b'BIN\x00' + bytes(blob))
        return total


def weights_by_name(d, ids):
    out = []
    for i in ids:
        m = {}
        for jj, ww in zip(d['JOINTS_0'][i], d['WEIGHTS_0'][i]):
            if ww > 0: m[d['joints'][jj]] = m.get(d['joints'][jj], 0.0) + float(ww)
        out.append(m)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('spec'); ap.add_argument('full'); ap.add_argument('out')
    ap.add_argument('--report')
    ap.add_argument('--keep-empty-joy', action='store_true', help="leave Spec's Fcl_EYE_Joy empty, as VRoid Studio 2.13 wrote it (default: take the working shape from the export)")
    a = ap.parse_args()
    S, F = GLB(a.spec), GLB(a.full)
    s, f = S.face_data(), F.face_data()
    rep = {'spec': a.spec, 'full_export': a.full, 'checks': {}, 'parts': {}}
    assert s['names'] == f['names'], 'blend shape lists differ'
    N = s['names']
    used = [np.unique(v) for v in f['idx'].values()]
    assert sum(len(u) for u in used) == len(np.unique(np.concatenate(used))), 'export vertices shared between face parts'

    # 1. match every Spec vertex of every face part to an export vertex
    match = {}                                         # export vertex -> Spec vertex
    offset = {}
    EJ, AJ = N.index('Fcl_EYE_Joy'), N.index('Fcl_ALL_Joy')
    assert not np.any(s['tp'][EJ]) and not np.any(s['tn'][EJ]), "Spec's Fcl_EYE_Joy is expected to be empty"
    for g in s['idx']:
        ua, ub = np.unique(s['idx'][g]), np.unique(f['idx'][g])
        # the two models stand at different heights: a constant shift, found from texture-coordinate neighbours
        _, n0 = cKDTree(f['TEXCOORD_0'][ub]).query(s['TEXCOORD_0'][ua])
        T = np.median(s['POSITION'][ua].astype(np.float64) - f['POSITION'][ub[n0]], axis=0)
        KB = np.hstack([f['POSITION'][ub] + T, f['TEXCOORD_0'][ub] * 0.05, f['NORMAL'][ub] * 0.002])
        KA = np.hstack([s['POSITION'][ua], s['TEXCOORD_0'][ua] * 0.05, s['NORMAL'][ua] * 0.002])
        _, nn = cKDTree(KB).query(KA); mb = ub[nn]
        assert len(set(nn.tolist())) == len(ua), f'{g}: match is not one to one'
        T = (s['POSITION'][ua].astype(np.float64) - f['POSITION'][mb]).mean(0)
        dpos = float(np.abs(s['POSITION'][ua] - (f['POSITION'][mb] + T)).max())
        duv = float(np.abs(s['TEXCOORD_0'][ua] - f['TEXCOORD_0'][mb]).max())
        dn = float(np.abs(s['NORMAL'][ua] - f['NORMAL'][mb]).max())
        others = [i for i in range(len(N)) if i not in (EJ, AJ)]
        dd = float(np.abs(s['tp'][others][:, ua] - f['tp'][others][:, mb]).max())
        djoy = float(np.abs((s['tp'][AJ][ua] - s['tp'][EJ][ua]) - (f['tp'][AJ][mb] - f['tp'][EJ][mb])).max())
        dw = max(max(abs(x.get(n, 0) - y.get(n, 0)) for n in set(x) | set(y)) for x, y in zip(weights_by_name(s, ua), weights_by_name(f, mb)))
        remap = dict(zip(ua.tolist(), mb.tolist()))
        tris_f = set(tuple(sorted(t)) for t in f['idx'][g].reshape(-1, 3).tolist())
        found = sum(1 for t in s['idx'][g].reshape(-1, 3).tolist() if tuple(sorted(remap[v] for v in t)) in tris_f)
        ok = dpos < TOL_POS and duv < TOL_UV and dd < TOL_DELTA and djoy < TOL_DELTA and dw < TOL_W and found == len(s['idx'][g]) // 3
        rep['parts'][g] = dict(spec_triangles=len(s['idx'][g]) // 3, spec_vertices=len(ua), export_triangles=len(f['idx'][g]) // 3,
                               export_vertices=len(ub), shift_mm=[round(float(x) * 1000, 4) for x in T], max_position_diff_m=dpos, max_uv_diff=duv,
                               max_normal_diff=dn, max_blend_shape_diff_m_excluding_joy=dd, max_joy_remainder_diff_m=djoy,
                               max_weight_diff=dw, spec_triangles_found_in_export=found, identical=bool(ok))
        assert ok, f'{g}: the two faces differ: {rep["parts"][g]}'
        offset[g] = T
        for sa, fb in remap.items(): match[fb] = sa
    offset[ADDED] = offset['FaceEyeline']               # lashes ride on the head, as the eyeline does
    if not a.keep_empty_joy:                            # Spec's eye-joy shape is empty (and so missing from its all-joy): take the export's
        fb = np.array(list(match.keys())); sa = np.array(list(match.values()))
        for T_ in (EJ, AJ):
            s['tp'][T_][sa] = f['tp'][T_][fb]; s['tn'][T_][sa] = f['tn'][T_][fb]
        rep['checks']['joy_vertices_changed'] = int((np.abs(s['tp'][EJ]).max(1) > 0).sum())

    # 2. new vertices: the export's vertices of the replaced and added parts that Spec lacks
    jmap = {}
    for i, n in enumerate(f['joints']):
        if n in s['joints']: jmap[i] = s['joints'].index(n)
    n0 = len(s['POSITION']); new = []                   # (export vertex, part)
    for g in ('EyeIris', 'EyeHighlight', 'FaceBrow', ADDED, 'FaceEyeline'):
        for v in np.unique(f['idx'][g]).tolist():
            if v not in match:
                match[v] = n0 + len(new); new.append((v, g))
    fv = np.array([v for v, _ in new]); K = len(new)
    T_new = np.stack([offset[g] for _, g in new])
    pos = np.vstack([s['POSITION'], (f['POSITION'][fv].astype(np.float64) + T_new).astype(np.float32)])
    nrm = np.vstack([s['NORMAL'], f['NORMAL'][fv]])
    uv = np.vstack([s['TEXCOORD_0'], f['TEXCOORD_0'][fv]])
    jn = f['JOINTS_0'][fv].copy(); wn = f['WEIGHTS_0'][fv]
    for r in range(K):
        for c in range(4):
            if wn[r, c] > 0:
                assert int(jn[r, c]) in jmap, 'a new vertex follows a bone Spec does not have'
                jn[r, c] = jmap[int(jn[r, c])]
            else: jn[r, c] = 0
    joints = np.vstack([s['JOINTS_0'], jn.astype(s['JOINTS_0'].dtype)]); weights = np.vstack([s['WEIGHTS_0'], wn])
    tp_new, tn_new = f['tp'][:, fv].copy(), f['tn'][:, fv].copy()
    if a.keep_empty_joy:                                # keep Spec's old behaviour: its eye-joy shape moves nothing
        tp_new[AJ] = tp_new[AJ] - tp_new[EJ]; tn_new[AJ] = tn_new[AJ] - tn_new[EJ]
        tp_new[EJ] = 0; tn_new[EJ] = 0
    tp = np.concatenate([s['tp'], tp_new], axis=1); tn = np.concatenate([s['tn'], tn_new], axis=1)

    # 3. write the longer arrays back into Spec's own accessors
    j = S.j; mi, m = S.face(); p0 = m['primitives'][0]
    def put(ai, arr):
        acc = j['accessors'][ai]; arr = np.ascontiguousarray(arr.astype(CT[acc['componentType']]))
        S.views[acc['bufferView']] = arr.tobytes(); acc['count'] = int(arr.shape[0])
        if 'min' in acc:
            acc['min'] = [float(x) if acc['componentType'] == 5126 else int(x) for x in arr.min(0)]
            acc['max'] = [float(x) if acc['componentType'] == 5126 else int(x) for x in arr.max(0)]
    at = p0['attributes']
    put(at['POSITION'], pos); put(at['NORMAL'], nrm); put(at['TEXCOORD_0'], uv); put(at['JOINTS_0'], joints); put(at['WEIGHTS_0'], weights)
    for t, tgt in enumerate(p0['targets']):
        put(tgt['POSITION'], tp[t]); put(tgt['NORMAL'], tn[t])
    gs = S.groups()
    for g in REPLACED:
        idx = np.array([match[v] for v in f['idx'][g].tolist()], dtype=np.uint32)
        acc = j['accessors'][m['primitives'][gs[g]]['indices']]
        S.views[acc['bufferView']] = idx.tobytes(); acc['count'] = int(len(idx))
        if 'min' in acc: acc['min'] = [int(idx.min())]; acc['max'] = [int(idx.max())]

    # 4. the eyelash part: its triangles, a blank texture and a material, taken from the export
    fj = F.j; _, fm = F.face(); fgs = F.groups()
    fprim = fm['primitives'][fgs[ADDED]]; fmat = copy.deepcopy(fj['materials'][fprim['material']])
    eyeline_prim = m['primitives'][gs['FaceEyeline']]; eyeline_mat = j['materials'][eyeline_prim['material']]
    f_eyeline_mat = fj['materials'][fm['primitives'][fgs['FaceEyeline']]['material']]
    ftex = fj['textures'][fmat['pbrMetallicRoughness']['baseColorTexture']['index']]; fimg = fj['images'][ftex['source']]
    j['bufferViews'].append({'buffer': 0, 'byteLength': 0}); S.views.append(F.views[fimg['bufferView']])
    j['images'].append({'name': 'Eyelash_blank', 'mimeType': fimg['mimeType'], 'bufferView': len(j['bufferViews']) - 1})
    j['samplers'].append(copy.deepcopy(fj['samplers'][ftex['sampler']]))
    j['textures'].append({'sampler': len(j['samplers']) - 1, 'source': len(j['images']) - 1})
    new_tex = len(j['textures']) - 1
    # texture slots: the lash texture is new; the shared ones point where Spec's eyeline material points
    def same_role(path_f, path_s):
        return path_s
    fmat['pbrMetallicRoughness']['baseColorTexture']['index'] = new_tex
    mt = fmat['extensions']['VRMC_materials_mtoon']; smt = eyeline_mat['extensions']['VRMC_materials_mtoon']; fmt_ = f_eyeline_mat['extensions']['VRMC_materials_mtoon']
    assert fmat['normalTexture']['index'] == f_eyeline_mat['normalTexture']['index'] and fmat['emissiveTexture']['index'] == f_eyeline_mat['emissiveTexture']['index']
    fmat['normalTexture']['index'] = eyeline_mat['normalTexture']['index']
    fmat['emissiveTexture']['index'] = eyeline_mat['emissiveTexture']['index']
    mt['shadeMultiplyTexture']['index'] = new_tex
    if 'matcapTexture' in mt:
        assert mt['matcapTexture']['index'] == fmt_['matcapTexture']['index']
        mt['matcapTexture']['index'] = smt['matcapTexture']['index']
    for k in list(mt):
        if k.endswith('Texture') and k not in ('shadeMultiplyTexture', 'matcapTexture'): raise SystemExit('unhandled texture slot ' + k)
    j['materials'].append(fmat)
    idx = np.array([match[v] for v in f['idx'][ADDED].tolist()], dtype=np.uint32)
    src_view = j['bufferViews'][j['accessors'][eyeline_prim['indices']]['bufferView']]
    nv = {'buffer': 0, 'byteLength': 0}
    if 'target' in src_view: nv['target'] = src_view['target']
    j['bufferViews'].append(nv); S.views.append(idx.tobytes())
    na = copy.deepcopy(j['accessors'][eyeline_prim['indices']]); na['bufferView'] = len(j['bufferViews']) - 1; na['count'] = int(len(idx))
    if 'min' in na: na['min'] = [int(idx.min())]; na['max'] = [int(idx.max())]
    j['accessors'].append(na)
    prim = copy.deepcopy(eyeline_prim); prim['indices'] = len(j['accessors']) - 1; prim['material'] = len(j['materials']) - 1
    m['primitives'].insert(gs['FaceEyeline'], prim)          # VRoid's order: lashes before the eyeline

    total = S.write(a.out)
    rep['result'] = dict(out=a.out, bytes=total, vertices_before=int(n0), vertices_added=int(K), vertices_after=int(n0 + K),
                         joy='kept empty, as in the Spec given' if a.keep_empty_joy else 'Fcl_EYE_Joy and Fcl_ALL_Joy taken from the export',
                         triangles={g: len(f['idx'][g]) // 3 for g in REPLACED + (ADDED,)})
    print(json.dumps(rep['result'], indent=1))
    for g, r in rep['parts'].items():
        print(f"{g:13s} identical={r['identical']} shift_mm={r['shift_mm']} pos={r['max_position_diff_m']:.1e} blend={r['max_blend_shape_diff_m_excluding_joy']:.1e}")
    if a.report: json.dump(rep, open(a.report, 'w'), indent=1)


if __name__ == '__main__':
    main()
