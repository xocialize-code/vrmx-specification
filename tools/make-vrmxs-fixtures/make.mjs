#!/usr/bin/env node
// Writes fixtures-vrmxs/: scenes for VRMX-S (§2 to §10) in both forms, and invalid ones that each break one rule of §12, with
// expected.json. Node 22 or later, no dependencies.
//
//   node tools/make-vrmxs-fixtures/make.mjs [--out <folder>] [--check]
//
// --check writes nothing: it builds everything in memory and fails if any file differs from the committed copy.
//
// What stands in the scenes are the item fixtures (fixtures-vrmxi/), byte for byte, and the model out of one of them as the
// walls. Repeatable: ids and times are fixed, ZIP timestamps are zeroed and every entry is stored.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32 } from 'node:zlib';
import { readDirectory, readEntry } from '../check/lib/zip.js';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..'), args = process.argv.slice(2);
const OUT = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : join(REPO, 'fixtures-vrmxs'), CHECK = args.includes('--check');
const GEN = 'vrmx-specification tools/make-vrmxs-fixtures/make.mjs', CREATED = '2026-12-24T00:00:00.000Z';
const sha256 = (u8) => createHash('sha256').update(u8).digest('hex'), enc = (s) => new TextEncoder().encode(s), json = (o) => enc(JSON.stringify(o));
const file = (p) => { const b = new Uint8Array(readFileSync(join(REPO, p))); if (b.length < 1024 && new TextDecoder().decode(b).startsWith('version https://git-lfs')) throw new Error(`${p} is a Git LFS pointer: fetch it first`); return b; };

function zip(entries) {
  const parts = [], central = []; let offset = 0;
  for (const { name, data } of entries) {
    const n = enc(name), crc = crc32(data) >>> 0, local = new Uint8Array(30 + n.length), l = new DataView(local.buffer), head = new Uint8Array(46 + n.length), h = new DataView(head.buffer);
    l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint32(14, crc, true); l.setUint32(18, data.length, true); l.setUint32(22, data.length, true); l.setUint16(26, n.length, true); local.set(n, 30);
    h.setUint32(0, 0x02014b50, true); h.setUint16(4, 20, true); h.setUint16(6, 20, true); h.setUint16(8, 0x0800, true); h.setUint32(16, crc, true); h.setUint32(20, data.length, true); h.setUint32(24, data.length, true); h.setUint16(28, n.length, true); h.setUint32(42, offset, true); head.set(n, 46);
    parts.push(local, data); central.push(head); offset += local.length + data.length;
  }
  const size = central.reduce((a, c) => a + c.length, 0), end = new Uint8Array(22), e = new DataView(end.buffer);
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, entries.length, true); e.setUint16(10, entries.length, true); e.setUint32(12, size, true); e.setUint32(16, offset, true);
  return new Uint8Array(Buffer.concat([...parts, ...central, end]));
}

// ---------------------------------------------------------------- what stands in the scenes
const entryOf = (u8, name) => readEntry(u8, readDirectory(u8).entries.find((e) => e.name === name)).data;
const STOOL = file('fixtures-vrmxi/items/stool.vrmxi'), DOOR = file('fixtures-vrmxi/items/door.vrmxi'), SWITCH = file('fixtures-vrmxi/items/switch.vrmxi'), SWORD = file('fixtures-vrmxi/items/sword-world.vrmxw');
const WALLS = entryOf(file('fixtures-vrmxi/items/prop.vrmxi'), 'model.glb');
const META = { version: '1.0', authors: ['Xocialize LLC'], licenseUrl: 'https://vrm.dev/licenses/1.0/', commercialUsage: 'corporation', creditNotation: 'unnecessary', allowRedistribution: true, modification: 'allowModificationRedistribution' };

/** A scene being made: `put` takes a file in and gives its ref. */
function scene(id, name) {
  const files = new Map(), put = (data, ext) => { const ref = `assets/${sha256(data).slice(0, 12)}.${ext}`; files.set(ref, data); return ref; };
  return { files, put, doc: { format: 'vrmxs', version: 1, id, revision: 1, name, created: CREATED, generator: GEN, assets: [], nodes: [], connections: [], meta: structuredClone(META) } };
}
/** Its container. `change` may spoil the list of entries before it is written. */
function pack({ files, doc }, { change = (e) => e, edit = () => {} } = {}) {
  const names = [...files.keys()].sort(), d = { ...doc, files: names.map((path) => ({ path, size: files.get(path).length, sha256: sha256(files.get(path)) })) }; edit(d);
  return zip(change([{ name: 'vrmxs.json', data: json(d) }, ...names.map((name) => ({ name, data: files.get(name) }))]));
}

const room = () => {
  const s = scene('0b6a4c1e-52b1-4e0c-9d53-6f0c51a6a001', 'Small room');
  s.doc.assets = [{ id: 'walls', type: 'glb', ref: s.put(WALLS, 'glb') }, { id: 'stool', type: 'vrmxi', ref: s.put(STOOL, 'vrmxi') }, { id: 'door', type: 'vrmxi', ref: s.put(DOOR, 'vrmxi') }, { id: 'switch', type: 'vrmxi', ref: s.put(SWITCH, 'vrmxi') }, { id: 'sword', type: 'vrmxw', ref: s.put(SWORD, 'vrmxw') }];
  s.doc.nodes = [
    { id: 'root', type: 'Node3D', name: 'Small room' },
    { id: 'sky', type: 'Environment', parent: 'root', props: { background: 'color', backgroundColor: '#bcd6ea' } },
    { id: 'sun', type: 'DirectionalLight', parent: 'root', transform: { q: [-0.5, 0, 0, 0.8660254] }, props: { intensity: 2.4 } },
    { id: 'entrance', type: 'Marker', parent: 'root', transform: { p: [0, 0, 3], q: [0, 1, 0, 0] }, props: { purpose: 'spawn' } },
    { id: 'walls', type: 'Model', parent: 'root', asset: 'walls', transform: { s: [4, 1, 4] } },
    { id: 'seats', type: 'Node3D', parent: 'root', transform: { p: [1, 0, 0] } },
    { id: 'stool-1', type: 'Item', parent: 'seats', asset: 'stool' },
    { id: 'stool-2', type: 'Item', parent: 'seats', asset: 'stool', transform: { p: [0, 0, 1], q: [0, 0.7071068, 0, 0.7071068], s: [1.1, 1.1, 1.1] } },
    { id: 'door', type: 'Item', parent: 'root', asset: 'door', transform: { p: [0, 0, -3] }, props: { state: 'locked' } },
    { id: 'switch', type: 'Item', parent: 'root', asset: 'switch', transform: { p: [-1, 0, -3] } },
    { id: 'sword', type: 'Item', parent: 'root', asset: 'sword', transform: { p: [-1, 0, 0] } },
  ];
  s.doc.connections = [{ from: 'switch', signal: 'verb', to: 'door', call: 'enterState', args: { state: 'open' } }];
  return s;
};
const table = (stool) => ({ format: 'vrmxs', version: 1, id: 'pair-of-stools', assets: [{ id: 'stool', type: 'vrmxi', ref: stool }], nodes: [
  { id: 'pair', type: 'Node3D' }, { id: 'left', type: 'Item', parent: 'pair', asset: 'stool', transform: { p: [-0.5, 0, 0] } }, { id: 'right', type: 'Item', parent: 'pair', asset: 'stool', transform: { p: [0.5, 0, 0] } }] });
const placed = (change = (d) => json(d)) => {
  const s = scene('0b6a4c1e-52b1-4e0c-9d53-6f0c51a6a002', 'Two pairs of stools'), stool = s.put(STOOL, 'vrmxi');
  s.doc.assets = [{ id: 'pair', type: 'vrmxs', ref: s.put(change(table(stool)), 'vrmxs') }];
  s.doc.nodes = [{ id: 'root', type: 'Node3D' }, { id: 'pair-1', type: 'Instance', parent: 'root', asset: 'pair' }, { id: 'pair-2', type: 'Instance', parent: 'root', asset: 'pair', transform: { p: [0, 0, 2] }, overrides: { left: { transform: { p: [-0.8, 0, 0] } } } }];
  s.doc.connections = [{ from: 'pair-1/left', signal: 'verb', to: 'pair-2', call: 'hide' }];
  return s;
};
const project = () => ({ format: 'vrmxs', version: 1, id: 'small-room', assets: [{ id: 'stool', type: 'vrmxi', ref: 'items/stool.vrmxi' }], nodes: [{ id: 'root', type: 'Node3D' }, { id: 'stool-1', type: 'Item', parent: 'root', asset: 'stool' }, { id: 'what-is-this', type: 'x-studio.Fountain', parent: 'root', props: { height: 2 } }, { id: 'ceiling', type: 'Node3D', parent: 'root', tags: ['overhead'], transform: { p: [0, 3, 0] } }] });

const VALID = {
  'scenes/small-room.vrmxs': [() => pack(room()), 'a container: walls, two stools from one file, a door, a switch that opens it, a sword to take, light, sky and an entrance', ['VRMX-S §3', '§4', '§5', '§6', '§8', '§9']],
  'scenes/two-pairs.vrmxs': [() => pack(placed()), 'a container with a scene placed twice in it, once with an override', ['VRMX-S §7']],
  'scenes/project.vrmxs': [() => json(project()), 'the project form: the document alone, with paths into the project, a node type nobody knows, and a place overhead', ['VRMX-S §2', '§6']],
};
const broken = (change) => () => { const s = room(); change(s.doc, s); return pack(s); }, node = (d, id) => d.nodes.find((n) => n.id === id);
const INVALID = [
  ['manifest-not-first', 'the scene document is the first entry', '§3, §12 Container', ['container.manifest-first'], () => pack(room(), { change: (e) => [...e.slice(1), e[0]] })],
  ['entry-not-listed', 'every entry is in files', '§3, §12 Container', ['container.inventory'], () => pack(room(), { change: (e) => [...e, { name: 'notes.txt', data: enc('left behind\n') }] })],
  ['wrong-hash', 'each entry has the SHA-256 that files gives', '§3, §12 Container', ['container.hash'], () => pack(room(), { edit: (d) => { d.files[0].sha256 = '0'.repeat(64); } })],
  ['version-newer', 'a scene format newer than the reader knows is refused', '§4, §12 Document', ['schema.vrmxs'], broken((d) => { d.version = 2; })],
  ['id-no-uuid', 'in a container, a scene\'s id is a UUID', '§4, §12 Document', ['schema.vrmxs'], broken((d) => { d.id = 'small-room'; })],
  ['without-licence', 'a scene that is passed on says who made it and what they allow', '§4, §10, §12 Document', ['schema.vrmxs'], broken((d) => { delete d.meta; })],
  ['film-sequence', 'a container holds a place, not a film sequence', '§4, §12 Document', ['schema.vrmxs'], broken((d) => { d.set = 'room.vrmxs'; })],
  ['asset-missing', 'each asset is an entry', '§5, §12 Assets', ['vrmxs.asset'], broken((d) => { d.assets[1].ref = 'assets/000000000000.vrmxi'; })],
  ['asset-by-name', 'an entry is named by its content', '§3, S8, §12 Assets', ['vrmxs.asset'], broken((d, s) => { const r = d.assets[1].ref; s.files.set('assets/stool.vrmxi', s.files.get(r)); s.files.delete(r); d.assets[1].ref = 'assets/stool.vrmxi'; })],
  ['asset-other-kind', 'an asset has the extension of its type', '§5, §12 Assets', ['vrmxs.asset'], broken((d) => { d.assets[0].type = 'vrmxi'; node(d, 'walls').type = 'Item'; node(d, 'walls').transform = {}; })],
  ['id-twice', 'a node\'s id is its own', '§6, §12 Nodes', ['vrmxs.node'], broken((d) => { node(d, 'stool-2').id = 'stool-1'; })],
  ['parent-unknown', 'a parent is a node of the scene', '§6, §12 Nodes', ['vrmxs.node'], broken((d) => { node(d, 'switch').parent = 'wall'; })],
  ['own-ancestor', 'no node is its own ancestor', '§6, §12 Nodes', ['vrmxs.node'], broken((d) => { node(d, 'root').parent = 'seats'; })],
  ['item-as-model', 'a node takes an asset of its kind', '§5, §12 Nodes', ['vrmxs.node'], broken((d) => { node(d, 'switch').type = 'Model'; })],
  ['turned-too-long', 'a rotation has the length 1', '§6, §12 Nodes', ['vrmxs.node'], broken((d) => { node(d, 'door').transform.q = [0, 1, 0, 1]; })],
  ['uneven-above-item', 'what is above an item is scaled evenly', '§6, S2, §12 Nodes', ['vrmxs.scale'], broken((d) => { node(d, 'seats').transform.s = [1, 2, 1]; })],
  ['connection-to-nobody', 'a connection joins two nodes', '§8, §12 Connections', ['vrmxs.connection'], broken((d) => { d.connections[0].to = 'gate'; })],
  ['damaged-item', 'a file inside passes its own format\'s checks', '§3, §12 What is inside; VRMX-I §5.2', ['vrmxi.shape'], broken((d, s) => { d.assets[3].ref = s.put(file('fixtures-vrmxi/invalid/plane-collider.vrmxi'), 'vrmxi'); s.files.delete(`assets/${sha256(SWITCH).slice(0, 12)}.vrmxi`); })],
  ['worn-without-world', 'a worn item lies in a scene by its world form', '§3; VRMX-W §5.6', ['vrmxs.world'], broken((d, s) => { d.assets[4].ref = s.put(file('fixtures/items/states-pinned.vrmxw'), 'vrmxw'); s.files.delete(`assets/${sha256(SWORD).slice(0, 12)}.vrmxw`); })],
  ['container-in-container', 'a scene in a scene is a document', '§7, S9, §12 Placed scenes', ['vrmxs.placed'], () => pack(placed(() => pack(room())))],
  ['placed-scene-incomplete', 'a placed scene\'s files are entries of the same container', '§7, §12 Placed scenes', ['vrmxs.placed'], () => pack(placed((d) => json({ ...d, assets: [{ ...d.assets[0], ref: 'items/stool.vrmxi' }] })))],
  ['script-inside', 'a scene holds no code', '§1, §12 No code', ['vrmxs.code'], () => { const s = room(); s.put(enc('export default () => {};\n'), 'js'); return pack(s); }],
  ['tags-no-list', 'tags is a list of words', '§6, S10, §12 Nodes', ['schema.vrmxs'], () => { const d = project(); d.nodes.at(-1).tags = 'overhead'; return json(d); }],
  ['node-extensions-no-object', 'a node\'s extensions are named, as the document\'s are', '§11, S11, §12 Extensions', ['schema.vrmxs'], () => { const d = project(); d.nodes.at(-1).extensions = ['x-example.note']; return json(d); }],
  ['project-parent-unknown', 'a parent is a node of the scene, in the project form too', '§6, §12 Nodes', ['vrmxs.node'], () => { const d = project(); d.nodes[1].parent = 'floor'; return json(d); }],
].map(([name, rule, section, spec, make]) => ({ file: `invalid/${name}.vrmxs`, rule, section: `VRMX-S ${section}`, spec, make }));

const out = Object.fromEntries([...Object.entries(VALID).map(([f, [make]]) => [f, make()]), ...INVALID.map((f) => [f.file, f.make()])]);
const facts = (f) => ({ size: out[f].length, sha256: sha256(out[f]) });
const expected = {
  format: 'vrmxa-fixtures', version: 1,
  note: 'Scenes for VRMX-S 0.3 (vrmx-s/VRMX-S.md). A valid file passes with nothing to report. An invalid file breaks one rule: `rule` in plain words, `section` where the draft states it, `spec` the codes this repository\'s checker reports.',
  generator: GEN,
  valid: Object.fromEntries(Object.entries(VALID).map(([f, [, what, covers]]) => [f, { what, covers, ...facts(f) }])),
  invalid: Object.fromEntries(INVALID.map((f) => [f.file, { rule: f.rule, section: f.section, spec: f.spec, ...facts(f.file) }])),
};
const files = { ...out, 'expected.json': enc(`${JSON.stringify(expected, null, 2)}\n`) }; let stale = 0;
for (const [f, bytes] of Object.entries(files)) {
  const p = join(OUT, f);
  if (CHECK) { if (!existsSync(p) || !Buffer.from(readFileSync(p)).equals(Buffer.from(bytes))) { stale++; console.error(`differs: ${f}`); } continue; }
  mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, bytes);
}
if (CHECK) { if (stale) { console.error(`${stale} file(s) differ from what the generator makes`); process.exit(1); } console.log(`fixtures-vrmxs matches the generator (${Object.keys(files).length} files)`); }
else console.log(`${Object.keys(VALID).length} valid and ${INVALID.length} invalid scenes written to ${OUT}`);
