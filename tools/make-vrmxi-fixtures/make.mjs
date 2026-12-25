#!/usr/bin/env node
// Writes fixtures-vrmxi/: a valid item of each VRMX-I type (§2) and a plain prop, a VRMX-W with a world form
// (VRMX-W §5.6), and invalid ones that each break one rule of VRMX-I §13 or VRMX-W §13 World form, with expected.json.
// Node 22 or later, no dependencies.
//
//   node tools/make-vrmxi-fixtures/make.mjs [--out <folder>] [--check]
//
// --check writes nothing: it builds everything in memory and fails if any file differs from the committed copy.
//
// Repeatable: ids and times are fixed, ZIP timestamps are zeroed (VRMX-A §3.2) and every entry is stored (method 0),
// so the bytes don't depend on a zlib version. The models are boxes and simple shapes made here, with
// KHR_physics_rigid_bodies + KHR_implicit_shapes colliders and sensors as VRMXG's physics reads them. The wearable
// with a world form is fixtures/items/states-pinned.vrmxw, its entries kept byte for byte and stored, with world.glb
// and the world sections added as its next revision.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, inflateRawSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(here, '..', '..');
const args = process.argv.slice(2);
const OUT = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : join(REPO, 'fixtures-vrmxi');
const CHECK = args.includes('--check');
const GEN = 'vrmx-specification tools/make-vrmxi-fixtures/make.mjs';
const CREATED = '2026-11-17T00:00:00.000Z';
const sha256 = (u8) => createHash('sha256').update(u8).digest('hex');
const enc = (s) => new TextEncoder().encode(s);
const clone = (o) => JSON.parse(JSON.stringify(o));

// ---------------------------------------------------------------- ZIP (stored, zeroed timestamps, UTF-8 names)
function zip(entries) {
  const locals = [], centrals = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const n = enc(name), crc = crc32(data) >>> 0;
    const lh = new Uint8Array(30 + n.length), dv = new DataView(lh.buffer);
    dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true); dv.setUint16(6, 0x0800, true); dv.setUint16(8, 0, true);
    dv.setUint32(14, crc, true); dv.setUint32(18, data.length, true); dv.setUint32(22, data.length, true); dv.setUint16(26, n.length, true);
    lh.set(n, 30);
    const ch = new Uint8Array(46 + n.length), cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true); cv.setUint32(24, data.length, true); cv.setUint16(28, n.length, true);
    cv.setUint32(42, offset, true);
    ch.set(n, 46);
    locals.push(lh, data); centrals.push(ch);
    offset += lh.length + data.length;
  }
  const cdSize = centrals.reduce((a, c) => a + c.length, 0);
  const end = new Uint8Array(22), ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, entries.length, true); ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
  const parts = [...locals, ...centrals, end];
  const out = new Uint8Array(parts.reduce((a, p) => a + p.length, 0));
  let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

// ---------------------------------------------------------------- GLB: boxes, a node tree, KHR physics, animations
const srgbToLinear = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const colour = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => +srgbToLinear(v / 255).toFixed(6)); };
function box([sx, sy, sz]) {
  const x = sx / 2, y = sy / 2, z = sz / 2;
  const faces = [
    [[1, 0, 0], [[x, -y, z], [x, -y, -z], [x, y, -z], [x, y, z]]], [[-1, 0, 0], [[-x, -y, -z], [-x, -y, z], [-x, y, z], [-x, y, -z]]],
    [[0, 1, 0], [[-x, y, z], [x, y, z], [x, y, -z], [-x, y, -z]]], [[0, -1, 0], [[-x, -y, -z], [x, -y, -z], [x, -y, z], [-x, -y, z]]],
    [[0, 0, 1], [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]]], [[0, 0, -1], [[x, -y, -z], [-x, -y, -z], [-x, y, -z], [x, y, -z]]],
  ];
  const pos = [], nor = [], idx = [];
  faces.forEach(([nn, vs], f) => { for (const v of vs) { pos.push(...v); nor.push(...nn); } const b = f * 4; idx.push(b, b + 1, b + 2, b, b + 2, b + 3); });
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint16Array(idx), min: [-x, -y, -z], max: [x, y, z] };
}

/**
 * spec: { name, nodes: [{ name, t?, r?, children?: [name], box?: { size, color }, motion?, collider?: shape, trigger?: shape,
 *         filter? }], roots: [name], animations?: [{ name, channels: [{ node, path, times, values: [[...]] }] }] }
 * shape: a KHR_implicit_shapes entry ({ type, box|sphere|capsule|cylinder|plane: {...} })
 */
function glb(spec) {
  const chunks = [], bufferViews = [], accessors = [], meshes = [], materials = [], shapes = [];
  let offset = 0;
  const view = (a, target) => {
    const pad = (4 - (offset % 4)) % 4; if (pad) { chunks.push(new Uint8Array(pad)); offset += pad; }
    bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: a.byteLength, ...(target ? { target } : {}) });
    chunks.push(new Uint8Array(a.buffer, a.byteOffset, a.byteLength)); offset += a.byteLength; return bufferViews.length - 1;
  };
  const index = new Map(spec.nodes.map((n, i) => [n.name, i]));
  const geoms = new Map(), mats = new Map();
  const shapeIndex = (s) => { const k = JSON.stringify(s); let i = shapes.findIndex((x) => JSON.stringify(x) === k); if (i < 0) { shapes.push(s); i = shapes.length - 1; } return i; };
  const nodes = spec.nodes.map((n) => {
    const out = { name: n.name };
    if (n.children?.length) out.children = n.children.map((c) => index.get(c));
    if (n.t) out.translation = n.t;
    if (n.r) out.rotation = n.r;
    if (n.box) {
      const key = n.box.size.join(',');
      if (!geoms.has(key)) {
        const g = box(n.box.size);
        const pv = view(g.pos, 34962), nv = view(g.nor, 34962), iv = view(g.idx, 34963);
        accessors.push({ bufferView: pv, componentType: 5126, count: g.pos.length / 3, type: 'VEC3', min: g.min, max: g.max });
        accessors.push({ bufferView: nv, componentType: 5126, count: g.nor.length / 3, type: 'VEC3' });
        accessors.push({ bufferView: iv, componentType: 5123, count: g.idx.length, type: 'SCALAR' });
        geoms.set(key, accessors.length - 3);
      }
      if (!mats.has(n.box.color)) { materials.push({ name: n.box.color, pbrMetallicRoughness: { baseColorFactor: [...colour(n.box.color), 1], roughnessFactor: 0.8, metallicFactor: 0 } }); mats.set(n.box.color, materials.length - 1); }
      const a = geoms.get(key);
      meshes.push({ name: n.name, primitives: [{ attributes: { POSITION: a, NORMAL: a + 1 }, indices: a + 2, material: mats.get(n.box.color) }] });
      out.mesh = meshes.length - 1;
    }
    const khr = {};
    if (n.motion) khr.motion = n.motion;
    if (n.collider) khr.collider = { geometry: { shape: shapeIndex(n.collider) } };
    if (n.trigger) khr.trigger = { geometry: { shape: shapeIndex(n.trigger) }, ...(n.filter ? { collisionFilter: 0 } : {}) };
    if (n.joint) khr.joint = n.joint;
    if (Object.keys(khr).length) out.extensions = { KHR_physics_rigid_bodies: khr };
    return out;
  });
  const animations = (spec.animations || []).map((a) => {
    const samplers = [], channels = [];
    for (const ch of a.channels) {
      const times = new Float32Array(ch.times);
      const values = new Float32Array(ch.values.flat());
      const tv = view(times), vv = view(values);
      accessors.push({ bufferView: tv, componentType: 5126, count: times.length, type: 'SCALAR', min: [Math.min(...ch.times)], max: [Math.max(...ch.times)] });
      accessors.push({ bufferView: vv, componentType: 5126, count: ch.values.length, type: ch.values[0].length === 4 ? 'VEC4' : 'VEC3' });
      samplers.push({ input: accessors.length - 2, output: accessors.length - 1, interpolation: 'LINEAR' });
      channels.push({ sampler: samplers.length - 1, target: { node: index.get(ch.node), path: ch.path } });
    }
    return { name: a.name, samplers, channels };
  });
  const bin = new Uint8Array(offset + ((4 - (offset % 4)) % 4));
  let o = 0; for (const c of chunks) { bin.set(c, o); o += c.byteLength; }
  const json = { asset: { version: '2.0', generator: GEN }, scene: 0, scenes: [{ name: spec.name, nodes: spec.roots.map((r) => index.get(r)) }], nodes };
  if (meshes.length) Object.assign(json, { meshes, materials });
  if (animations.length) json.animations = animations;
  if (accessors.length) Object.assign(json, { accessors, bufferViews, buffers: [{ byteLength: bin.byteLength }] });
  const usesPhysics = spec.nodes.some((n) => n.motion || n.collider || n.trigger || n.joint);
  if (usesPhysics) {
    json.extensionsUsed = ['KHR_physics_rigid_bodies', 'KHR_implicit_shapes'];
    json.extensions = { KHR_implicit_shapes: { shapes } };
    if (spec.nodes.some((n) => n.filter)) json.extensions.KHR_physics_rigid_bodies = { collisionFilters: [{ collisionSystems: ['sensor'], collideWithSystems: ['character'] }] };
  }
  if (spec.mutate) spec.mutate(json);
  let text = enc(JSON.stringify(json));
  const jpad = (4 - (text.byteLength % 4)) % 4;
  if (jpad) { const t = new Uint8Array(text.byteLength + jpad).fill(0x20); t.set(text); text = t; }
  const total = 12 + 8 + text.byteLength + (bin.byteLength ? 8 + bin.byteLength : 0);
  const out = new Uint8Array(total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
  dv.setUint32(12, text.byteLength, true); dv.setUint32(16, 0x4e4f534a, true); out.set(text, 20);
  if (bin.byteLength) { const b = 20 + text.byteLength; dv.setUint32(b, bin.byteLength, true); dv.setUint32(b + 4, 0x004e4942, true); out.set(bin, b + 8); }
  return out;
}

// quaternion about one axis (content tool, not simulation)
const qx = (a) => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)];
const box3 = (size) => ({ type: 'box', box: { size } });
const sphere = (radius) => ({ type: 'sphere', sphere: { radius } });
const capsule = (height, radius) => ({ type: 'capsule', capsule: { height, radiusTop: radius, radiusBottom: radius } });
const cylinder = (height, radius) => ({ type: 'cylinder', cylinder: { height, radiusTop: radius, radiusBottom: radius } });

// ---------------------------------------------------------------- the models
const MODELS = {
  door: () => ({
    name: 'Storeroom door', roots: ['Door'],
    nodes: [
      { name: 'Door', children: ['Frame', 'Leaf', 'Reach'] },
      { name: 'Frame', children: ['Jamb left', 'Jamb right', 'Head'] },
      { name: 'Jamb left', t: [-0.5, 1.05, 0], box: { size: [0.1, 2.1, 0.12], color: '#6b4f3a' }, collider: box3([0.1, 2.1, 0.12]) },
      { name: 'Jamb right', t: [0.5, 1.05, 0], box: { size: [0.1, 2.1, 0.12], color: '#6b4f3a' }, collider: box3([0.1, 2.1, 0.12]) },
      { name: 'Head', t: [0, 2.15, 0], box: { size: [1.1, 0.1, 0.12], color: '#6b4f3a' }, collider: box3([1.1, 0.1, 0.12]) },
      { name: 'Leaf', t: [0, 1.0, 0], motion: { mass: 20 }, children: ['Panel', 'Handle'] },
      { name: 'Panel', box: { size: [0.9, 2.0, 0.04], color: '#a07850' }, collider: box3([0.9, 2.0, 0.04]) },
      { name: 'Handle', t: [0.36, 0, 0.04], box: { size: [0.1, 0.02, 0.03], color: '#c8c8c8' } },
      { name: 'Reach', t: [0, 1.0, 0], trigger: box3([1.2, 2.0, 1.6]), filter: true },
    ],
  }),
  chest: () => ({
    name: 'Loot chest', roots: ['Chest'],
    nodes: [
      { name: 'Chest', children: ['Base', 'Lid pivot', 'Glow', 'Reach'] },
      { name: 'Base', t: [0, 0.2, 0], box: { size: [0.8, 0.4, 0.5], color: '#7a5230' }, collider: box3([0.8, 0.4, 0.5]) },
      { name: 'Lid pivot', t: [0, 0.4, -0.25], motion: { isKinematic: true, mass: 3 }, children: ['Lid'] },
      { name: 'Lid', t: [0, 0.05, 0.25], box: { size: [0.8, 0.1, 0.5], color: '#8a6238' }, collider: box3([0.8, 0.1, 0.5]) },
      { name: 'Glow', t: [0, 0.47, 0], box: { size: [0.3, 0.02, 0.2], color: '#ffd84a' } },
      { name: 'Reach', t: [0, 0.5, 0.6], trigger: sphere(0.9) },
    ],
    animations: [
      { name: 'LidOpen', channels: [{ node: 'Lid pivot', path: 'rotation', times: [0, 0.6], values: [qx(0), qx(-1.9)] }] },
      { name: 'LidClose', channels: [{ node: 'Lid pivot', path: 'rotation', times: [0, 0.4], values: [qx(-1.9), qx(0)] }] },
    ],
  }),
  sword: () => ({
    name: 'Short sword (on the counter)', roots: ['Sword'],
    nodes: [
      { name: 'Sword', t: [0, 0.015, 0], motion: { mass: 1.2 }, children: ['Blade', 'Hilt', 'Reach'] },
      { name: 'Blade', t: [0.16, 0, 0], box: { size: [0.6, 0.01, 0.05], color: '#d0d4d8' }, collider: box3([0.6, 0.01, 0.05]) },
      { name: 'Hilt', t: [-0.22, 0, 0], box: { size: [0.16, 0.03, 0.03], color: '#4a3020' }, collider: capsule(0.13, 0.015) },
      { name: 'Reach', trigger: sphere(0.8) },
    ],
  }),
  key: () => ({
    name: 'Storeroom key', roots: ['Key'],
    nodes: [
      { name: 'Key', t: [0, 0.005, 0], children: ['Bow', 'Shank', 'Reach'] },
      { name: 'Bow', t: [-0.03, 0, 0], box: { size: [0.03, 0.006, 0.03], color: '#c9a227' }, collider: box3([0.03, 0.006, 0.03]) },
      { name: 'Shank', t: [0.02, 0, 0], box: { size: [0.06, 0.006, 0.01], color: '#c9a227' }, collider: box3([0.06, 0.006, 0.01]) },
      { name: 'Reach', trigger: sphere(0.6) },
    ],
  }),
  fern: () => ({
    name: 'Potted fern', roots: ['Fern'],
    nodes: [
      { name: 'Fern', children: ['Pot', 'Leaf', 'Leaf '] },
      { name: 'Pot', t: [0, 0.12, 0], box: { size: [0.24, 0.24, 0.24], color: '#a0522d' } },
      { name: 'Leaf', t: [0.05, 0.36, 0], box: { size: [0.06, 0.24, 0.02], color: '#2e8b57' } },
      { name: 'Leaf ', t: [-0.05, 0.36, 0], box: { size: [0.06, 0.24, 0.02], color: '#3cb371' } },
    ],
    // two nodes share the name Leaf (written here with a space, then renamed in the glTF): a plain prop names no node,
    // so its names may repeat (item core §5, IC5)
    mutate: (j) => { j.nodes.find((n) => n.name === 'Leaf ').name = 'Leaf'; j.meshes.find((me) => me.name === 'Leaf ').name = 'Leaf'; },
  }),
  switch: () => ({
    name: 'Light switch', roots: ['Switch'],
    nodes: [
      { name: 'Switch', t: [0, 1.2, 0], children: ['Plate', 'Lever pivot', 'Lamp dark', 'Lamp lit', 'Reach'] },
      { name: 'Plate', t: [0, 0, 0.005], box: { size: [0.08, 0.12, 0.01], color: '#eeeeea' }, collider: box3([0.08, 0.12, 0.01]) },
      { name: 'Lever pivot', t: [0, 0, 0.01], r: qx(0.35), motion: { isKinematic: true, mass: 0.05 }, children: ['Lever'] },
      { name: 'Lever', t: [0, 0.02, 0.01], box: { size: [0.015, 0.04, 0.015], color: '#ffffff' }, collider: capsule(0.025, 0.0075) },
      { name: 'Lamp dark', t: [0, 0.08, 0.005], box: { size: [0.02, 0.01, 0.01], color: '#404040' } },
      { name: 'Lamp lit', t: [0, 0.08, 0.005], box: { size: [0.02, 0.01, 0.01], color: '#ffe066' } },
      { name: 'Reach', t: [0, 0, 0.5], trigger: box3([0.8, 1.2, 1.0]) },
    ],
    animations: [
      { name: 'FlipOn', channels: [{ node: 'Lever pivot', path: 'rotation', times: [0, 0.15], values: [qx(0.35), qx(-0.35)] }] },
      { name: 'FlipOff', channels: [{ node: 'Lever pivot', path: 'rotation', times: [0, 0.15], values: [qx(-0.35), qx(0.35)] }] },
    ],
  }),
  stool: () => ({
    name: 'Stool', roots: ['Stool'],
    nodes: [
      { name: 'Stool', motion: { mass: 4 }, children: ['Top', 'Leg', 'Foot', 'Sit', 'Stand', 'Reach'] },
      { name: 'Top', t: [0, 0.6, 0], box: { size: [0.36, 0.04, 0.36], color: '#8b5a2b' }, collider: cylinder(0.04, 0.18) },
      { name: 'Leg', t: [0, 0.3, 0], box: { size: [0.05, 0.56, 0.05], color: '#555555' }, collider: cylinder(0.56, 0.025) },
      { name: 'Foot', t: [0, 0.01, 0], box: { size: [0.34, 0.02, 0.34], color: '#555555' }, collider: cylinder(0.02, 0.17) },
      { name: 'Sit', t: [0, 0.66, 0.02] },
      { name: 'Stand', t: [0, 0, 0.45] },
      { name: 'Reach', t: [0, 0.6, 0], trigger: sphere(1.0) },
    ],
  }),
  spawn: () => ({ name: 'Player start', roots: ['Spawn'], nodes: [{ name: 'Spawn' }] }),
  cart: () => ({
    name: 'Hand cart', roots: ['Cart'],
    nodes: [
      { name: 'Cart', children: ['Chassis'] },
      { name: 'Chassis', t: [0, 0.5, 0], motion: { mass: 120 }, children: ['Bed', 'Bench', 'Wheel FL', 'Wheel FR', 'Wheel BL', 'Wheel BR', 'Driver', 'Passenger', 'Driver exit', 'Passenger exit', 'Reach'] },
      { name: 'Bed', box: { size: [1.0, 0.2, 1.8], color: '#8a6238' }, collider: box3([1.0, 0.2, 1.8]) },
      { name: 'Bench', t: [0, 0.25, 0.2], box: { size: [1.0, 0.3, 0.4], color: '#7a5230' }, collider: box3([1.0, 0.3, 0.4]) },
      ...[['FL', 0.6, 0.65], ['FR', -0.6, 0.65], ['BL', 0.6, -0.65], ['BR', -0.6, -0.65]].map(([n, x, z]) => ({ name: `Wheel ${n}`, t: [x, -0.25, z], box: { size: [0.08, 0.5, 0.5], color: '#4a3020' } })),
      { name: 'Driver', t: [0.25, 0.42, 0.2] }, { name: 'Passenger', t: [-0.25, 0.42, 0.2] },
      { name: 'Driver exit', t: [1.1, -0.5, 0.2] }, { name: 'Passenger exit', t: [-1.1, -0.5, 0.2] },
      { name: 'Reach', t: [0, 0.2, 0], trigger: box3([3.0, 1.6, 3.4]) },
    ],
  }),
};

// ---------------------------------------------------------------- the manifests
const META = { version: '1.0', authors: ['Xocialize LLC'], copyrightInformation: '© 2026 Xocialize LLC', licenseUrl: 'https://vrm.dev/licenses/1.0/', commercialUsage: 'corporation', creditNotation: 'unnecessary', allowRedistribution: true, modification: 'allowModificationRedistribution' };
const ORIGIN = { made: 'generated', source: 'tools/make-vrmxi-fixtures/make.mjs' };
const SWORD = new Uint8Array(readFileSync(join(REPO, 'fixtures/items/states-pinned.vrmxw')));
for (const [n, b] of [['states-pinned', SWORD]]) if (new TextDecoder().decode(b.subarray(0, 40)).startsWith('version https://git-lfs')) { console.error(`fixtures/items/${n}.vrmxw is a Git LFS pointer: run git lfs pull`); process.exit(2); }
const itemManifestOf = (zipBytes) => {
  // the first entry is vrmxw.json, stored or deflated; these two fixtures store it deflated, so read it with unzip's rules
  const dv = new DataView(zipBytes.buffer, zipBytes.byteOffset, zipBytes.byteLength);
  const method = dv.getUint16(8, true), csize = dv.getUint32(18, true), nlen = dv.getUint16(26, true), xlen = dv.getUint16(28, true);
  const raw = zipBytes.subarray(30 + nlen + xlen, 30 + nlen + xlen + csize);
  return JSON.parse(new TextDecoder().decode(method === 0 ? raw : inflate(raw)));
};
const inflate = (raw) => new Uint8Array(inflateRawSync(raw));
// every entry of a ZIP, in order, unpacked (local headers; no data descriptors in these fixtures)
function unzipAll(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), out = [];
  for (let p = 0; p + 30 <= u8.length && dv.getUint32(p, true) === 0x04034b50;) {
    const method = dv.getUint16(p + 8, true), csize = dv.getUint32(p + 18, true), nlen = dv.getUint16(p + 26, true), xlen = dv.getUint16(p + 28, true);
    const name = new TextDecoder().decode(u8.subarray(p + 30, p + 30 + nlen));
    const raw = u8.subarray(p + 30 + nlen + xlen, p + 30 + nlen + xlen + csize);
    out.push({ name, data: method === 0 ? new Uint8Array(raw) : inflate(raw) });
    p += 30 + nlen + xlen + csize;
  }
  return out;
}
// a GLB with its JSON chunk edited (the binary chunk kept)
function editGlb(u8, edit) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const jlen = dv.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + jlen)));
  edit(json);
  let text = enc(JSON.stringify(json));
  const jpad = (4 - (text.byteLength % 4)) % 4;
  if (jpad) { const t = new Uint8Array(text.byteLength + jpad).fill(0x20); t.set(text); text = t; }
  const rest = u8.subarray(20 + jlen);
  const out = new Uint8Array(20 + text.byteLength + rest.length), ov = new DataView(out.buffer);
  ov.setUint32(0, 0x46546c67, true); ov.setUint32(4, 2, true); ov.setUint32(8, out.length, true);
  ov.setUint32(12, text.byteLength, true); ov.setUint32(16, 0x4e4f534a, true); out.set(text, 20); out.set(rest, 20 + text.byteLength);
  return out;
}

const base = (id, name, type, more) => ({
  format: 'vrmxi', version: 1, id, revision: 1, name, created: CREATED, generator: GEN, type, tags: [], model: { file: 'model.glb' },
  ...more, extensions: {}, meta: clone(META), listing: null, origin: clone(ORIGIN), madeWith: null, thumbnail: null,
});
const ITEMS = {
  door: () => ({
    model: MODELS.door(),
    manifest: base('7c1e2f40-5b6a-4d2e-9f31-0a8b7c6d5e41', 'Storeroom door', 'door', {
      tags: ['door:wood'],
      joints: [{ name: 'hinge', type: 'hinge', body: 'Leaf', to: null, anchor: [-0.45, 1.0, 0], axis: [0, 1, 0], limits: { min: 0, max: 1.75 }, motor: { target: 0, stiffness: 40, damping: 8, maxForce: 80 } }],
      states: [
        { name: 'closed', tags: ['door:closed'], joints: { hinge: 0 } },
        { name: 'open', tags: ['door:open'], joints: { hinge: 1.6 } },
        { name: 'locked', tags: ['door:locked'], joints: { hinge: 0 } },
      ],
      verbs: [
        { verb: 'open', prompt: 'Open', states: ['closed'], to: 'open', reach: 'Reach' },
        { verb: 'open', prompt: 'Close', states: ['open'], to: 'closed', reach: 'Reach' },
      ],
    }),
  }),
  chest: () => ({
    model: MODELS.chest(),
    manifest: base('3f9b6a21-8c4d-4e7f-a102-5d6e7f8a9b03', 'Loot chest', 'container', {
      tags: ['container:chest'],
      states: [
        { name: 'closed', tags: ['chest:closed'], show: ['Glow'], play: 'LidClose' },
        { name: 'open', tags: ['chest:open'], play: 'LidOpen' },
      ],
      verbs: [{ verb: 'open', prompt: 'Open', states: ['closed'], to: 'open', reach: 'Reach', at: 'Chest' }],
    }),
  }),
  prop: () => ({
    model: MODELS.fern(),
    manifest: (() => { const m = base('e0a4c9d2-1f3a-4b5c-8d6e-7f8a9b0c1d29', 'Potted fern', undefined, { tags: ['plant:fern'] }); delete m.type; return m; })(),
  }),
  sword02: () => {
    const im = itemManifestOf(SWORD);
    return {
      model: MODELS.sword(),
      wearable: SWORD,
      manifest: base('2b9d5a10-6e7f-4a8b-9c0d-1e2f3a4b5c62', 'Short sword (on the counter)', 'pickup', {
        tags: ['weapon:sword'],
        verbs: [{ verb: 'take', prompt: 'Take', reach: 'Reach' }],
        takeable: true,
        wearable: { file: 'wearable.vrmxw', id: im.id, sha256: sha256(SWORD), state: 'held' },
      }),
    };
  },
  key: () => ({
    model: MODELS.key(),
    manifest: base('9a0b1c2d-3e4f-4a5b-8c6d-7e8f9a0b1c24', 'Storeroom key', 'pickup', {
      tags: ['key:storeroom'],
      verbs: [{ verb: 'take', prompt: 'Pick up', reach: 'Reach' }],
      takeable: false,
    }),
  }),
  switch: () => ({
    model: MODELS.switch(),
    manifest: base('5e6f7a8b-9c0d-4e1f-a2b3-c4d5e6f7a805', 'Light switch', 'switch', {
      tags: ['switch:light'],
      states: [
        { name: 'off', tags: ['light:off'], show: ['Lamp dark'], play: 'FlipOff' },
        { name: 'on', tags: ['light:on'], show: ['Lamp lit'], play: 'FlipOn' },
      ],
      verbs: [
        { verb: 'use', prompt: 'Switch on', states: ['off'], to: 'on', reach: 'Reach' },
        { verb: 'use', prompt: 'Switch off', states: ['on'], to: 'off', reach: 'Reach' },
      ],
    }),
  }),
  stool: () => ({
    model: MODELS.stool(),
    manifest: base('6a7b8c9d-0e1f-4a2b-b3c4-d5e6f7a8b906', 'Stool', 'seat', {
      tags: ['seat:stool'],
      verbs: [{ verb: 'sit', prompt: 'Sit', reach: 'Reach', at: 'Stand' }],
      seat: { points: [{ node: 'Sit', exit: 'Stand' }] },
    }),
  }),
  spawn: () => ({
    model: MODELS.spawn(),
    manifest: base('8c9d0e1f-2a3b-4c4d-9e5f-a6b7c8d9e007', 'Player start', 'spawnPoint', {
      tags: ['spawn:player'],
      spawn: { node: 'Spawn' },
    }),
  }),
  cart: () => ({
    model: MODELS.cart(),
    manifest: base('9d0e1f2a-3b4c-4d5e-8f60-b7c8d9eaf008', 'Hand cart', 'vehicle', {
      tags: ['vehicle:cart'],
      verbs: [{ verb: 'sit', prompt: 'Get in', reach: 'Reach' }],
      seat: { points: [{ node: 'Driver', exit: 'Driver exit' }, { node: 'Passenger', exit: 'Passenger exit' }] },
      vehicle: {
        body: 'Chassis',
        wheels: [['FL', true], ['FR', true], ['BL', false], ['BR', false]].map(([n, front]) => ({ node: `Wheel ${n}`, radius: 0.25, steer: front, drive: !front })),
        suspension: { rest: 0.2, travel: 0.12, stiffness: 40, compression: 2.6, relaxation: 3.4 },
        grip: { friction: 2.5, side: 1 },
        engine: { force: 300, reverse: 120, brake: 9, maxSpeed: 4, maxSteer: 0.5, steerSpeed: 2 },
        driver: 0,
      },
    }),
  }),
};

/** An item → its .vrmxi bytes; opts.first puts that entry before the manifest (a fault). */
function pack({ model, manifest, wearable, extra = [] }, { first = null } = {}) {
  const m = clone(manifest);
  const modelBytes = model instanceof Uint8Array ? model : glb(model);
  const files = [{ name: 'model.glb', data: modelBytes }];
  if (wearable) files.push({ name: 'wearable.vrmxw', data: wearable });
  files.push(...extra);
  m.files = files.map((f) => ({ path: f.name, size: f.data.length, sha256: sha256(f.data) }));
  const mj = { name: 'vrmxi.json', data: enc(`${JSON.stringify(m, null, 2)}\n`) };
  const entries = first ? [files.find((f) => f.name === first), mj, ...files.filter((f) => f.name !== first)] : [mj, ...files];
  return zip(entries);
}

// ---------------------------------------------------------------- a wearable with a world form (VRMX-W §5.6)
// fixtures/items/states-pinned.vrmxw (the short sword, pinned, held or stowed) as its next revision: its entries kept
// byte for byte, every entry stored, world.glb after its clips and before its extensions (VRMX-W §3).
const SWORD_ENTRIES = unzipAll(SWORD);
const worldModel = () => ({ ...MODELS.sword(), name: 'Short sword (lying down)' });
function wearable({ edit = () => {}, world = true, worldGlb = null, modelEdit = null } = {}) {
  const m = JSON.parse(new TextDecoder().decode(SWORD_ENTRIES[0].data));
  m.revision += 1;
  if (world) {
    m.world = { file: 'world.glb', type: 'pickup' };
    m.verbs = [{ verb: 'take', prompt: 'Take', reach: 'Reach', to: 'held' }];
  }
  edit(m);
  const files = SWORD_ENTRIES.slice(1).map((e) => ({ name: e.name, data: e.name === m.model?.file && modelEdit ? editGlb(e.data, modelEdit) : e.data }));
  const wb = worldGlb === false ? null : (worldGlb || (world ? glb(worldModel()) : null));
  if (wb) { const i = files.findIndex((f) => f.name.startsWith('extensions/')); files.splice(i < 0 ? files.length : i, 0, { name: 'world.glb', data: wb }); }
  m.files = files.map((f) => ({ path: f.name, size: f.data.length, sha256: sha256(f.data) }));
  return zip([{ name: 'vrmxw.json', data: enc(`${JSON.stringify(m, null, 2)}\n`) }, ...files]);
}

// ---------------------------------------------------------------- valid
const VALID = {
  'items/door.vrmxi': [() => pack(ITEMS.door()), 'a door: a fixed frame of three box colliders, a dynamic leaf held by a hinge with limits and a position motor, closed, open and locked states that set the motor\'s target, open and close verbs offered by state, a reach sensor with a collision filter', 'VRMX-I §2, §5.1, §6, §7, §8'],
  'items/chest.vrmxi': [() => pack(ITEMS.chest()), 'a loot chest (container): a kinematic lid moved by the model\'s own LidOpen and LidClose animations, a glow mesh shown only while closed, an open verb that moves to open and makes the character face the chest', 'VRMX-I §2, §5.1, §7, §7.1, §8'],
  'items/prop.vrmxi': [() => pack(ITEMS.prop()), 'a plain prop (a potted fern): no type, no physics, no states or verbs, only the item core; two nodes share a name, which a model the manifest names nothing in may do', 'VRMX-I §2, I20, I23; item core §5, IC5'],
  'items/key-pickup.vrmxi': [() => pack(ITEMS.key()), 'a key (pickup): take puts it in the game\'s own inventory. It still carries draft 0.2\'s takeable: false, which a reader keeps as an unknown key', 'VRMX-I §9, I24, I25'],
  'items/switch.vrmxi': [() => pack(ITEMS.switch()), 'a light switch: a kinematic lever with a capsule collider, FlipOn and FlipOff animations played by the off and on states, lamp meshes shown by state, use verbs offered by state', 'VRMX-I §2, §7, §7.1, §8'],
  'items/stool.vrmxi': [() => pack(ITEMS.stool()), 'a stool (seat): a dynamic body of cylinder colliders, one seat point with its exit, a sit verb that brings the character to the exit point first', 'VRMX-I §2, §8, §8.2'],
  'items/spawn.vrmxi': [() => pack(ITEMS.spawn()), 'a player start (spawnPoint): one node, no mesh, no collider, no verbs', 'VRMX-I §2, §8.3'],
  'items/cart.vrmxi': [() => pack(ITEMS.cart()), 'a hand cart (vehicle): a dynamic chassis with two box colliders, four wheels without any, the front pair steering and the rear pair driving, a driver\'s and a passenger\'s seat whose exits ride along, a sit verb', 'VRMX-I §2, §8, §8.2, §8.4'],
  'items/sword-world.vrmxw': [() => wearable(), 'the short sword (fixtures/items/states-pinned.vrmxw) with a world form, as its next revision: world.glb lying down with a dynamic body, a box and a capsule collider and a reach sensor; world.type pickup; take puts it on held. Its other entries are the wearable\'s, byte for byte', 'VRMX-W §5.6, §12.2, W32, W34; VRMX-I §9, I24'],
};

// ---------------------------------------------------------------- invalid: each breaks one rule
const withModel = (key, edit) => { const m = MODELS[key](); edit(m); return m; };
const nodeOf = (m, name) => m.nodes.find((n) => n.name === name);
const INVALID = [
  { file: 'invalid/without-licence.vrmxi', rule: 'meta is present with authors and licenseUrl', section: 'item core §8, §10 Licence; VRMX-I §11', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.door(); delete it.manifest.meta; return pack(it); } },
  { file: 'invalid/embedded-wearable.vrmxi', rule: 'no item embeds another (here: a draft 0.2 pickup with its wearable inside)', section: 'VRMX-I §3, I21, I25, §13 Nothing embedded', spec: ['vrmxi.embedded'],
    make: () => pack(ITEMS.sword02()) },
  { file: 'invalid/equip-key.vrmxi', rule: 'a .vrmxi has none of VRMX-W\'s equip keys (here: base)', section: 'VRMX-I §4, I22, §13 Manifest', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.chest(); it.manifest.base = { name: 'Spec', species: 'human', sha256: itemManifestOf(SWORD).base.sha256 }; return pack(it); } },
  { file: 'invalid/plane-collider.vrmxi', rule: 'colliders and sensors use a box, sphere, capsule or cylinder: no plane', section: 'VRMX-I §5.2, I6, §13 Shapes', spec: ['vrmxi.shape'],
    make: () => pack({ ...ITEMS.door(), model: withModel('door', (m) => { nodeOf(m, 'Door').children.push('Floor'); m.nodes.push({ name: 'Floor', collider: { type: 'plane', plane: { sizeX: 2, sizeZ: 2, doubleSided: false } } }); }) }) },
  { file: 'invalid/tapered-capsule.vrmxi', rule: 'a capsule\'s two radii are equal (no tapered shapes in version 1)', section: 'VRMX-I §5.2, I6, §13 Shapes', spec: ['vrmxi.shape'],
    make: () => pack({ ...ITEMS.switch(), model: withModel('switch', (m) => { nodeOf(m, 'Lever').collider = { type: 'capsule', capsule: { height: 0.025, radiusTop: 0.004, radiusBottom: 0.0075 } }; }) }) },
  { file: 'invalid/joint-body-kinematic.vrmxi', rule: 'a joint\'s body is a node with a dynamic body', section: 'VRMX-I §6, §13 Joints', spec: ['vrmxi.joint'],
    make: () => pack({ ...ITEMS.door(), model: withModel('door', (m) => { nodeOf(m, 'Leaf').motion = { isKinematic: true, mass: 20 }; }) }) },
  { file: 'invalid/state-target-outside-limits.vrmxi', rule: 'a state\'s joint target is within the joint\'s limits', section: 'VRMX-I §7, §13 States', spec: ['vrmxi.state'],
    make: () => { const it = ITEMS.door(); it.manifest.states[1].joints.hinge = 2.5; return pack(it); } },
  { file: 'invalid/verb-unknown-state.vrmxi', rule: 'a verb\'s to is a state of the item', section: 'VRMX-I §8, §13 Verbs', spec: ['vrmxi.verb'],
    make: () => { const it = ITEMS.door(); it.manifest.verbs[0].to = 'ajar'; return pack(it); } },
  { file: 'invalid/animated-collider-fixed.vrmxi', rule: 'every animated node with a collider under it is in a kinematic body', section: 'VRMX-I §5.1, §13 Bodies', spec: ['vrmxi.body'],
    make: () => pack({ ...ITEMS.chest(), model: withModel('chest', (m) => { delete nodeOf(m, 'Lid pivot').motion; }) }) },
  { file: 'invalid/node-name-twice.vrmxi', rule: 'node names are unique in a model the manifest names nodes in', section: 'item core §5, IC5; VRMX-I §5, I8, §13 Model', spec: ['vrmxi.nodes'],
    make: () => pack({ ...ITEMS.door(), model: { ...MODELS.door(), mutate: (j) => { j.nodes.find((n) => n.name === 'Handle').name = 'Panel'; } } }) },
  { file: 'invalid/door-without-open.vrmxi', rule: 'a door offers open', section: 'VRMX-I §2, §13 Type', spec: ['vrmxi.type'],
    make: () => { const it = ITEMS.door(); it.manifest.verbs = []; return pack(it); } },
  { file: 'invalid/seat-without-seat.vrmxi', rule: 'a seat says where a character sits (seat)', section: 'VRMX-I §2, §8.2', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.stool(); delete it.manifest.seat; return pack(it); } },
  { file: 'invalid/vehicle-without-vehicle.vrmxi', rule: 'a vehicle says what it drives on (vehicle)', section: 'VRMX-I §2, §8.4', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.cart(); delete it.manifest.vehicle; return pack(it); } },
  { file: 'invalid/vehicle-body-kinematic.vrmxi', rule: 'a vehicle\'s body is a node with a dynamic body', section: 'VRMX-I §8.4, §13 Vehicle', spec: ['vrmxi.vehicle'],
    make: () => pack({ ...ITEMS.cart(), model: withModel('cart', (m) => { nodeOf(m, 'Chassis').motion = { isKinematic: true, mass: 120 }; }) }) },
  { file: 'invalid/vehicle-wheel-left-behind.vrmxi', rule: 'a vehicle\'s wheels are under its chassis', section: 'VRMX-I §8.4, §13 Vehicle', spec: ['vrmxi.vehicle'],
    make: () => pack({ ...ITEMS.cart(), model: withModel('cart', (m) => { const c = nodeOf(m, 'Chassis'); c.children = c.children.filter((n) => n !== 'Wheel BR'); nodeOf(m, 'Cart').children.push('Wheel BR'); }) }) },
  { file: 'invalid/vehicle-nothing-drives.vrmxi', rule: 'at least one wheel of a vehicle drives', section: 'VRMX-I §8.4, §13 Vehicle', spec: ['vrmxi.vehicle'],
    make: () => { const it = ITEMS.cart(); for (const w of it.manifest.vehicle.wheels) w.drive = false; return pack(it); } },
  { file: 'invalid/vehicle-driver-without-seat.vrmxi', rule: 'a vehicle\'s driver is one of its seat points', section: 'VRMX-I §8.4, §13 Vehicle', spec: ['vrmxi.vehicle'],
    make: () => { const it = ITEMS.cart(); it.manifest.vehicle.driver = 2; return pack(it); } },
  { file: 'invalid/unknown-type.vrmxi', rule: 'type is one of §2\'s or an x-<vendor>.<name>', section: 'VRMX-I §2, §13 Type', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.chest(); it.manifest.type = 'lootbox'; return pack(it); } },
  { file: 'invalid/placement-unknown.vrmxi', rule: 'placement is floor, wall or ceiling (here: shelf)', section: 'VRMX-I §4.1, I34, §13 Placement', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.switch(); it.manifest.placement = 'shelf'; return pack(it); } },
  { file: 'invalid/version-newer.vrmxi', rule: 'a game item format newer than the reader knows is refused', section: 'item core §10 Manifest', spec: ['schema.vrmxi'],
    make: () => { const it = ITEMS.switch(); it.manifest.version = 2; return pack(it); } },
  { file: 'invalid/manifest-not-first.vrmxi', rule: 'vrmxi.json is the first entry', section: 'item core §2, §10 Container', spec: ['container.manifest-first'],
    make: () => pack(ITEMS.stool(), { first: 'model.glb' }) },
  { file: 'invalid/model-is-a-vrm.vrmxi', rule: 'the model is a glTF 2.0 GLB with no VRMC_vrm', section: 'VRMX-I §5, §13 Model', spec: ['vrmxi.model'],
    make: () => pack({ ...ITEMS.spawn(), model: { ...MODELS.spawn(), mutate: (j) => { j.extensionsUsed = ['VRMC_vrm']; j.extensions = { VRMC_vrm: { specVersion: '1.0' } }; } } }) },
  { file: 'invalid/world-entry-missing.vrmxw', rule: 'world.file is an entry of the item', section: 'VRMX-W §5.6, §13 World form', spec: ['vrmxw.world'],
    make: () => wearable({ worldGlb: false }) },
  { file: 'invalid/world-keys-without-world.vrmxw', rule: 'an item without world has no world section (here: a take verb)', section: 'VRMX-W §5.6, §13 World form', spec: ['vrmxw.world'],
    make: () => wearable({ world: false, edit: (m) => { m.verbs = [{ verb: 'take', prompt: 'Take', to: 'held' }]; } }) },
  { file: 'invalid/world-plane-collider.vrmxw', rule: 'the world form\'s colliders use VRMX-I\'s shapes: no plane', section: 'VRMX-W §5.6, §13 World form; VRMX-I §5.2', spec: ['vrmxi.shape'],
    make: () => wearable({ worldGlb: glb({ ...worldModel(), nodes: [...worldModel().nodes.map((n) => (n.name === 'Sword' ? { ...n, children: [...n.children, 'Floor'] } : n)), { name: 'Floor', collider: { type: 'plane', plane: { sizeX: 1, sizeZ: 1, doubleSided: false } } }] }) }) },
  { file: 'invalid/take-to-unknown-state.vrmxw', rule: 'take\'s to is a state of the item (the state it is put on in)', section: 'VRMX-W §5.6, W34; VRMX-I §8, §9, §13 Verbs', spec: ['vrmxi.verb'],
    make: () => wearable({ edit: (m) => { m.verbs[0].to = 'drawn'; } }) },
  { file: 'invalid/physics-in-model.vrmxw', rule: 'model.glb carries no physics extension: colliders are the world form\'s', section: 'VRMX-W §5, W33, §13 Model', spec: ['vrmxw.model'],
    make: () => wearable({ modelEdit: (j) => { j.extensionsUsed = [...(j.extensionsUsed || []), 'KHR_physics_rigid_bodies']; } }) },
];

// ---------------------------------------------------------------- write, with expected.json
const out = {};
for (const [file, [make, what, covers]] of Object.entries(VALID)) out[file] = { bytes: make(), what, covers };
for (const f of INVALID) out[f.file] = { bytes: f.make(), ...f };
const expected = {
  format: 'vrmxa-fixtures', version: 1,
  note: 'Items for VRMX-I 0.9 (vrmx-i/VRMX-I.md) on the item core (shared/ITEM.md), and VRMX-W 0.18 items with a world form (vrmx-w/VRMX-W.md §5.6). A valid file passes with nothing to report. An invalid file breaks one rule: `rule` and `section` name it, and `spec` lists the codes tools/check reports for it. The reference library reads neither VRMX-I nor world forms yet, so there is no `library`. Sizes are bytes; Git LFS keeps the files.',
  generator: GEN,
  valid: Object.fromEntries(Object.entries(VALID).map(([file]) => [file, { what: out[file].what, covers: out[file].covers, size: out[file].bytes.length, sha256: sha256(out[file].bytes) }])),
  invalid: Object.fromEntries(INVALID.map((f) => [f.file, { rule: f.rule, section: f.section, spec: f.spec, size: out[f.file].bytes.length, sha256: sha256(out[f.file].bytes) }])),
};
const files = { ...Object.fromEntries(Object.entries(out).map(([f, v]) => [f, v.bytes])), 'expected.json': enc(`${JSON.stringify(expected, null, 2)}\n`) };
let stale = 0;
for (const [f, bytes] of Object.entries(files)) {
  const p = join(OUT, f);
  if (CHECK) { if (!existsSync(p) || !Buffer.from(readFileSync(p)).equals(Buffer.from(bytes))) { stale++; console.error(`differs: ${f}`); } continue; }
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, bytes);
}
if (CHECK) { if (stale) { console.error(`${stale} file(s) differ from what the generator makes`); process.exit(1); } console.log(`fixtures-vrmxi matches the generator (${Object.keys(files).length} files)`); }
else console.log(`${Object.keys(VALID).length} valid and ${INVALID.length} invalid items written to ${OUT}`);
