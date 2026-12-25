# Item fixtures (VRMX-I, and VRMX-W with a world form)

Test files for VRMX-I 0.9 ([`vrmx-i/VRMX-I.md`](../vrmx-i/VRMX-I.md)), on the [item core](../shared/ITEM.md): one
valid item of each type and a plain prop, a VRMX-W with a world form ([VRMX-W §5.6](../vrmx-w/VRMX-W.md#56-the-world-form-worldglb)),
and files a reader must refuse, each breaking one rule of [VRMX-I §13](../vrmx-i/VRMX-I.md#13-checks) or VRMX-W §13
World form.
[`expected.json`](expected.json) says, for every file, what it is, the sections it covers, and what a checker
reports. It has the same form as [`fixtures/expected.json`](../fixtures/expected.json).

**Brought in step with VRMX-I 0.3 and VRMX-W 0.18 on 2026-12-02.** Draft 0.2's takeable sword pickup and its five
invalid takeable and wearable files are gone with the rules they tested (I21). The sword a character takes into the
closet is now `items/sword-world.vrmxw`; a draft 0.2 pickup with its wearable inside is now an invalid file
(`invalid/embedded-wearable.vrmxi`, I25).

**Why a folder of their own.** The reference library regenerates `fixtures/` and compares it with this repository
byte for byte, and it reads neither VRMX-I nor world forms yet. These files are made here instead, by
[`tools/make-vrmxi-fixtures/make.mjs`](../tools/make-vrmxi-fixtures/make.mjs), and kept apart until the library
writes them too ([VRMX-I §16](../vrmx-i/VRMX-I.md#16-open-questions), Q7).

**Made here, from simple shapes.** The models are boxes made by the script, with colliders and sensors in
`KHR_physics_rigid_bodies` and `KHR_implicit_shapes` as VRMXG's physics reads them, and glTF animations for the parts
that move. The wearables with a world form are [`fixtures/items/states-pinned.vrmxw`](../fixtures/items/) (the short
sword) as its next revision: its entries byte for byte, stored, with `world.glb` and the world sections added. The
invalid draft 0.2 pickup embeds the same file. Nothing is third-party art.

**Repeatable.** Ids and times are fixed, ZIP timestamps are zeroed and every entry is stored, so running the script
again gives the same bytes. `--check` builds everything in memory and fails if a committed file differs.

**Loadable.** Every valid item's `model.glb` loads in three.js's `GLTFLoader`, animations included, and VRMXG's own
physics reader (`@vrmxg/physics`, `khr.js`) finds its colliders and sensors with nothing skipped. The bodies follow
`KHR_physics_rigid_bodies`: a collider on a node under a node with `motion` belongs to that body (the door's leaf,
the chest's lid, the switch's lever).

**Size.** About 280 KB in all, kept in Git LFS: the valid items 60 KB, the invalid ones 220 KB.

**Licence.** The models are under the VRM Public License 1.0, as the other fixtures are, and each file's `meta` says
what it allows; `expected.json` and this README are under CC-BY-4.0 ([`LICENSE.md`](../LICENSE.md)).

```
node tools/make-vrmxi-fixtures/make.mjs --check          # the files are what the script makes
node tools/check/vrmxa-spec.mjs fixtures --dir fixtures-vrmxi
node tools/check/vrmxa-spec.mjs validate fixtures-vrmxi/items/door.vrmxi
```

## Valid files

Each passes with nothing to report: no error and no warning.

| File | Bytes | What it is | Covers |
|---|---|---|---|
| `items/door.vrmxi` | 9,148 | a door: a fixed frame of three box colliders, a dynamic leaf held by a hinge with limits and a position motor, closed, open and locked states that set the motor's target, open and close verbs offered by state, a reach sensor with a collision filter | VRMX-I §2, §5.1, §6, §7, §8 |
| `items/chest.vrmxi` | 7,617 | a loot chest (container): a kinematic lid moved by the model's own LidOpen and LidClose animations, a glow mesh shown only while closed, an open verb that moves to open and makes the character face the chest | VRMX-I §2, §5.1, §7, §7.1, §8 |
| `items/prop.vrmxi` | 4,521 | a plain prop (a potted fern): no type, no physics, no states or verbs, only the item core; two nodes share a name, which a model the manifest names nothing in may do | VRMX-I §2, I20, I23; item core §5, IC5 |
| `items/key-pickup.vrmxi` | 4,801 | a key (pickup): take puts it in the game's own inventory. It still carries draft 0.2's takeable: false, which a reader keeps as an unknown key | VRMX-I §9, I24, I25 |
| `items/switch.vrmxi` | 8,218 | a light switch: a kinematic lever with a capsule collider, FlipOn and FlipOff animations played by the off and on states, lamp meshes shown by state, use verbs offered by state | VRMX-I §2, §7, §7.1, §8 |
| `items/stool.vrmxi` | 6,613 | a stool (seat): a dynamic body of cylinder colliders, one seat point with its exit, a sit verb that brings the character to the exit point first | VRMX-I §2, §8, §8.2 |
| `items/spawn.vrmxi` | 1,481 | a player start (spawnPoint): one node, no mesh, no collider, no verbs | VRMX-I §2, §8.3 |
| `items/cart.vrmxi` | 8,135 | a hand cart (vehicle): a dynamic chassis with two box colliders, four wheels without any, the front pair steering and the rear pair driving, a driver's and a passenger's seat whose exits ride along, a sit verb | VRMX-I §2, §8, §8.2, §8.4 |
| `items/sword-world.vrmxw` | 12,319 | the short sword (`fixtures/items/states-pinned.vrmxw`) with a world form, as its next revision: world.glb lying down with a dynamic body, a box and a capsule collider and a reach sensor; world.type pickup; take puts it on held. Its other entries are the wearable's, byte for byte | VRMX-W §5.6, §12.2, W32, W34; VRMX-I §9, I24 |

Not covered yet: a state's `morphs` (VRMX-W's `states-shown.vrmxw` covers `show`; no fixture here has morph targets),
`loop`, `sensors` per state, a slider or fixed joint, `madeWith`, and a state's `show` naming a mesh only the world
form has (item core §7).

## Invalid files

Each breaks one rule and must be refused, with one exception: `embedded-wearable.vrmxi` is never valid, but a reader may
place it without the wearable inside it, by [VRMX-I §10](../vrmx-i/VRMX-I.md#10-bringing-things-in) (I25). Each is made from one of the valid items above, with one change, so it
fails only for its own rule. The last column lists the codes `tools/check` reports.

| File | Bytes | Breaks | Section | `tools/check` reports |
|---|---|---|---|---|
| `invalid/without-licence.vrmxi` | 8,797 | meta is present with authors and licenseUrl | item core §8, §10 Licence; VRMX-I §11 | schema.vrmxi |
| `invalid/embedded-wearable.vrmxi` | 8,520 | no item embeds another (here: a draft 0.2 pickup with its wearable inside) | VRMX-I §3, I21, I25, §13 Nothing embedded | vrmxi.embedded |
| `invalid/equip-key.vrmxi` | 7,759 | a .vrmxi has none of VRMX-W's equip keys (here: base) | VRMX-I §4, I22, §13 Manifest | schema.vrmxi |
| `invalid/plane-collider.vrmxi` | 9,316 | colliders and sensors use a box, sphere, capsule or cylinder: no plane | VRMX-I §5.2, I6, §13 Shapes | vrmxi.shape |
| `invalid/tapered-capsule.vrmxi` | 8,218 | a capsule's two radii are equal (no tapered shapes in version 1) | VRMX-I §5.2, I6, §13 Shapes | vrmxi.shape |
| `invalid/joint-body-kinematic.vrmxi` | 9,168 | a joint's body is a node with a dynamic body | VRMX-I §6, §13 Joints | vrmxi.joint |
| `invalid/state-target-outside-limits.vrmxi` | 9,148 | a state's joint target is within the joint's limits | VRMX-I §7, §13 States | vrmxi.state |
| `invalid/verb-unknown-state.vrmxi` | 9,148 | a verb's to is a state of the item | VRMX-I §8, §13 Verbs | vrmxi.verb |
| `invalid/animated-collider-fixed.vrmxi` | 7,533 | every animated node with a collider under it is in a kinematic body | VRMX-I §5.1, §13 Bodies | vrmxi.body |
| `invalid/node-name-twice.vrmxi` | 9,148 | node names are unique in a model the manifest names nodes in | item core §5, IC5; VRMX-I §5, I8, §13 Model | vrmxi.nodes |
| `invalid/door-without-open.vrmxi` | 8,853 | a door offers open | VRMX-I §2, §13 Type | vrmxi.type |
| `invalid/seat-without-seat.vrmxi` | 6,511 | a seat says where a character sits (seat) | VRMX-I §2, §8.2 | schema.vrmxi |
| `invalid/vehicle-without-vehicle.vrmxi` | 7,244 | a vehicle says what it drives on (vehicle) | VRMX-I §2, §8.4 | schema.vrmxi |
| `invalid/vehicle-body-kinematic.vrmxi` | 8,155 | a vehicle's body is a node with a dynamic body | VRMX-I §8.4, §13 Vehicle | vrmxi.vehicle |
| `invalid/vehicle-wheel-left-behind.vrmxi` | 8,135 | a vehicle's wheels are under its chassis | VRMX-I §8.4, §13 Vehicle | vrmxi.vehicle |
| `invalid/vehicle-nothing-drives.vrmxi` | 8,137 | at least one wheel of a vehicle drives | VRMX-I §8.4, §13 Vehicle | vrmxi.vehicle |
| `invalid/vehicle-driver-without-seat.vrmxi` | 8,135 | a vehicle's driver is one of its seat points | VRMX-I §8.4, §13 Vehicle | vrmxi.vehicle |
| `invalid/unknown-type.vrmxi` | 7,615 | type is one of §2's or an x-<vendor>.<name> | VRMX-I §2, §13 Type | schema.vrmxi |
| `invalid/placement-unknown.vrmxi` | 8,242 | placement is floor, wall or ceiling (here: shelf) | VRMX-I §4.1, I34, §13 Placement | schema.vrmxi |
| `invalid/version-newer.vrmxi` | 8,218 | a game item format newer than the reader knows is refused | item core §10 Manifest | schema.vrmxi |
| `invalid/manifest-not-first.vrmxi` | 6,613 | vrmxi.json is the first entry | item core §2, §10 Container | container.manifest-first |
| `invalid/model-is-a-vrm.vrmxi` | 1,561 | the model is a glTF 2.0 GLB with no VRMC_vrm | VRMX-I §5, §13 Model | vrmxi.model |
| `invalid/world-entry-missing.vrmxw` | 8,402 | world.file is an entry of the item | VRMX-W §5.6, §13 World form | vrmxw.world |
| `invalid/world-keys-without-world.vrmxw` | 8,314 | an item without world has no world section (here: a take verb) | VRMX-W §5.6, §13 World form | vrmxw.world |
| `invalid/world-plane-collider.vrmxw` | 12,487 | the world form's colliders use VRMX-I's shapes: no plane | VRMX-W §5.6, §13 World form; VRMX-I §5.2 | vrmxi.shape |
| `invalid/take-to-unknown-state.vrmxw` | 12,320 | take's to is a state of the item (the state it is put on in) | VRMX-W §5.6, W34; VRMX-I §8, §9, §13 Verbs | vrmxi.verb |
| `invalid/physics-in-model.vrmxw` | 12,347 | model.glb carries no physics extension: colliders are the world form's | VRMX-W §5, W33, §13 Model | vrmxw.model |

A `.vrmxw` is checked by the VRMX-W checker (`tools/check/lib/check.js`, unchanged) and then for its world form
(`tools/check/lib/vrmxi.js`): `vrmxw.world` and `vrmxw.model` are the world form's own codes, and the world model's
content reports VRMX-I's codes, with `world.glb` in the place.
