# VRMX-I — working base

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in [VRMX.md](../VRMX.md); rules shared by every item are in the [item core](../shared/ITEM.md). Brought over from the VRMXA specification at commit `bde6964` on 2026-12-02 with the formats renamed in prose, then rewritten on the item core the same day.

**Status:** draft 0.10 (2026-12-25), a proposal for review as a whole; how it carries out I20–I22 was accepted by the operator on 2026-12-02 (I23–I25). 0.10 says where
a seat's point is and how bodies of every size sit on it (§8.2, I35, proposed for review). It changes no file. 0.9 adds the
optional key `placement`: whether an item belongs on a floor, on a wall or under a ceiling (§4.1, I34, proposed for review). It changes no file. 0.8 gives the `take` verb the key `carry`: how a
character carries what it took, a tray for instance (§8, §9, I33, proposed for review). It changes no file. 0.7 says how a part moves between
two states when it already is where it should end (§7.1, I31), and how an item offers several things to do in one state (§8, I32), both proposed for review: with them two doors of one coach open one by one. It changes no file. 0.6 brought in the
`vehicle` type and its section (§8.4), which the VRMX Engine drives and VRMX Studio's 3D Builder writes (I30, proposed for review). It changes no file: the vehicles that both have written so far pass as they are. 0.5 gives a
`.vrmxi` its MIME type and type identifier (§3), which VRMX Studio needed to open one from the Finder (I29, proposed for review). 0.4 filled three
gaps in taking (§9) that the VRMX Engine met when it moved to 0.3: a character without a closet, a state her own copy of the item lacks, and what a saved game keeps
(I26–I28, proposed for review). Neither changes any file: every 0.3 file is a 0.10 file. 0.3 rewrote the draft on the item core: VRMX-I is the
general item, and a VRMX-W is a VRMX-I with an equip section (I20–I22, decided by the operator). What the item core
now says is cited, not repeated; `takeable` and the embedded wearable are withdrawn, and taking is rewritten (§9).
0.2 added the KHR form of each joint (§6.1). Proposed as **game item format version 1**, which has not been released.
Details are expected to change as VRMXG, the three.js game engine for these formats, is built (its items
follow this draft, and its tests read these fixtures, since 2026-12-22: §13).
**Builds on:** [`shared/ITEM.md`](../shared/ITEM.md) (the item core), [`vrmx-w/VRMX-W.md`](../vrmx-w/VRMX-W.md)
(the equip profile, which may carry this draft's world sections), [`vrmx-a/VRMX-A.md`](../vrmx-a/VRMX-A.md) (the
character: its closet, §7, and its animation slots, §8), [`CLOSET.md`](../vrmx-a/CLOSET.md) (the closet protocol)
and the VRMXG PRD (§4, the format family; §5.13, items and interaction).

A `.vrmxi` file is one **item**: any glTF model with its metadata. A plain prop (a crate, a plant, a painting) is a
valid VRMX-I with nothing but the core. An item with behaviour adds the **world sections** this draft defines: what
it collides with, what it senses, how its parts move, the states it can be in and what a character can do with it.
A door, a loot chest, a light switch, a stool, the place a player starts.

**VRMX-I is the core; VRMX-W adds equipping.** Every item is written to the [item core](../shared/ITEM.md). A
`.vrmxi` is an item with no equip section. A `.vrmxw` is an item with one: something a character wears or holds,
fitted to the base model Spec. A `.vrmxw` may also carry a world form with this draft's sections, so one sword file
lies on a counter, is taken, and goes into the closet as it is (VRMX-W §5.6, §12.2; §9 here).

**Decided** (§15): VRMX-I is specified here (I1, 2026-11-17). On 2026-12-02 the operator decided that VRMX-I is the
general item, that a VRMX-W is a VRMX-I with an equip section, and that both are written on one core (I20–I22). That
supersedes the embedded wearable (I2, AB-D-0252) and withdraws I13–I15; the operator also accepted how this draft carries that out (I23–I25). I3–I19 and I26–I35 are proposed by this draft,
for review. The open questions are in §16.

---

## 1. Principles

1. **An item is data; the engine brings it to life.** The file says what the item is (its `type`),
   what it is made of (its model and colliders), how its parts move (joints and animations), the
   states it can be in and the verbs it offers. It holds no code. What the item means in one game
   (what a chest contains, what a switch is wired to, whether a door needs a key) is that game's own
   data or the scene's, linked by the item's `id` (item core §1, §9).
2. **Physics travels in the model, behaviour in the manifest.** Colliders, sensors and bodies are
   glTF's own physics extensions, so an item made in Blender keeps them. Joints, states and verbs are
   in the manifest, named by node `name`, so a tool that rewrites the glTF can't break them.
3. **Every section is optional.** A plain prop has none; a door uses the ones it needs (I20).
4. **The core is shared, the world sections travel.** What every item has is the item core. The
   world sections are this draft's, and a `.vrmxw` that carries a world form reads them the same way
   (VRMX-W §5.6). A reader that knows one profile already knows most of the other.
5. **Taking into the closet is the closet protocol.** Only a `.vrmxw` enters a closet, and it enters
   as it is, by the steps of `CLOSET.md` §5.1 (§9).

## 2. Types and later types

`type` says what the item is, and sets its defaults: the verbs a writer starts it with, the states
it expects and what the engine does with it. It is optional; absent, the item is a `prop` (I23).

| `type` | What | Verbs | States | Needs |
|---|---|---|---|---|
| `prop` | a plain item: a crate, a plant, a painting, a rock. It may still have colliders, states and verbs | none | none needed | nothing beyond the item core |
| `door` | a door, gate or hatch that swings or slides | `open` | `closed` (first), `open`; optionally `locked` | a hinge or slider joint (§6), or a part moved by animation (§7) |
| `container` | a chest, cupboard or loot box that opens | `open` | `closed` (first), `open` | a lid or door: a joint or an animation |
| `pickup` | a thing that lies in the world and can be taken | `take` | none needed | taken into the game's own inventory; a `.vrmxw` with a world form is taken into the closet (§9) |
| `switch` | a switch, lever or button | `use` | two or more, the first the default (`off`, `on`) | a part moved by animation, or a joint |
| `seat` | a stool, chair, bench or throne | `sit` | none needed | `seat` (§8.2): where a character sits and stands up |
| `spawnPoint` | where a character appears | none | none | `spawn` (§8.3) |
| `vehicle` | something a character drives or rides: a cart, a coach, a car | `sit` | none needed | `vehicle` (§8.4) and `seat` (§8.2): a dynamic chassis, its wheels, where the driver and the passengers sit |

**Later types**, named here so that nobody takes the names for something else. Each needs more than
this draft defines, and is to be specified when the engine reaches it (VRMXG M2 and later):

| `type` | What | Why it waits |
|---|---|---|
| `ladder` | something a character climbs | climbing motions and a path to climb along |
| `screen` | a display that shows a picture, a video or a page | media sources and what a screen may load, under VRMX-A §3.5 |

**Other types.** A vendor may add a type as `x-<vendor>.<name>`, as VRMX-W §6 allows (W15). It lists
its verbs and states explicitly. A reader that doesn't know the type treats the item as a plain item
with those verbs and states. Types that stick are promoted into the table.

## 3. Container

A `.vrmxi` is the item core's container ([item core §2](../shared/ITEM.md#2-container)): a ZIP under
VRMX-A §3.2, the manifest first, identity by `id`, one variant per item, repeatable bytes, untrusted
input. It adds nothing to it:

```
StoreroomDoor.vrmxi
├── vrmxi.json                      manifest (first entry)
├── model.glb                       the item in the world, with its colliders and sensors (§5)
├── thumbnail.png                   optional, for asset lists
└── extensions/
    └── <name>/…                    optional: files an extension needs (§12)
```

- **No item embeds another.** A `.vrmxi` holds no `.vrmxw` and no `.vrmxi` (I21). Draft 0.2's
  `wearable.vrmxw` entry is withdrawn; a file that has one is brought in by §10.
- **File identity** (I29), as for a `.vrmxw` (VRMX-W §3):

  | File | MIME type | Uniform Type Identifier | Conforms to | Extension |
  |---|---|---|---|---|
  | `.vrmxi` | `application/vnd.xocialize.vrmxi+zip` | `com.xocialize.vrmxi` | `public.zip-archive` | `vrmxi` |

  The MIME type is to be registered with IANA once the format leaves draft, and is used as if registered until then
  (VRMX-A §3.6).

## 4. Manifest (`vrmxi.json`)

All item metadata is here and nowhere else. `model.glb` needs none of its own beyond its physics
(§5). The keys every item has are the item core's ([item core §3](../shared/ITEM.md#3-manifest));
this section adds the world sections.

A door:

```json
{
  "format": "vrmxi",
  "version": 1,
  "id": "7c1e2f40-…",
  "revision": 1,
  "name": "Storeroom door",
  "created": "2026-11-17T12:00:00.000Z",
  "generator": "VRMXG editor 0.1",
  "type": "door",
  "tags": ["door:wood"],
  "model": { "file": "model.glb" },
  "joints": [
    { "name": "hinge", "type": "hinge", "body": "Leaf", "to": null,
      "anchor": [-0.45, 1.0, 0], "axis": [0, 1, 0],
      "limits": { "min": 0, "max": 1.75 },
      "motor": { "target": 0, "stiffness": 40, "damping": 8, "maxForce": 80 } }
  ],
  "states": [
    { "name": "closed", "tags": ["door:closed"], "joints": { "hinge": 0 } },
    { "name": "open",   "tags": ["door:open"],   "joints": { "hinge": 1.6 } },
    { "name": "locked", "tags": ["door:locked"], "joints": { "hinge": 0 } }
  ],
  "verbs": [
    { "verb": "open", "prompt": "Open",  "states": ["closed"], "to": "open",   "reach": "Reach" },
    { "verb": "open", "prompt": "Close", "states": ["open"],   "to": "closed", "reach": "Reach" }
  ],
  "extensions": {},
  "meta": { "version": "1.0", "authors": ["Xocialize"], "licenseUrl": "https://vrm.dev/licenses/1.0/",
            "commercialUsage": "corporation", "creditNotation": "unnecessary",
            "allowRedistribution": true, "modification": "allowModificationRedistribution" },
  "listing": null,
  "origin": { "made": "authored", "source": "VRMXG editor" },
  "madeWith": null,
  "thumbnail": null,
  "files": [
    { "path": "model.glb", "size": 18204, "sha256": "…" }
  ]
}
```

A plain prop, with nothing but the core:

```json
{
  "format": "vrmxi",
  "version": 1,
  "id": "e0a4c9d2-…",
  "revision": 1,
  "name": "Potted fern",
  "model": { "file": "model.glb" },
  "meta": { "version": "1.0", "authors": ["Xocialize LLC"], "licenseUrl": "https://vrm.dev/licenses/1.0/" },
  "files": [
    { "path": "model.glb", "size": 2048, "sha256": "…" }
  ]
}
```

A sword a character may take into the closet is a `.vrmxw` with a world form, not a `.vrmxi`
(VRMX-W §5.6; §9 here).

The core's keys (`format`, `version`, `id`, `revision`, `name`, `created`, `generator`, `tags`,
`model`, `states`, `extensions`, `meta`, `listing`, `origin`, `madeWith`, `thumbnail`, `files`) are
as the item core gives them; `format` is `"vrmxi"` and `version` the game item format version, 1.
A `.vrmxi` adds:

| Field | Required | Meaning |
|---|---|---|
| `type` | no (`prop`) | what it is (§2): one of the table's types, a later type, or an `x-<vendor>.<name>` |
| `placement` | no (`floor`) | where it belongs in a room: `floor`, `wall` or `ceiling` (§4.1) |
| `joints` | no | how the item's bodies are joined, with limits and motors (§6) |
| `states` | no | the core's state keys, plus this draft's world keys (§7) |
| `verbs` | no | what a character can do with the item (§8) |
| `seat` | `seat` only | where a character sits and where it stands up (§8.2) |
| `spawn` | `spawnPoint` only | where a character appears (§8.3) |
| `vehicle` | `vehicle` only | its chassis, wheels, suspension, grip, engine and which seat drives (§8.4) |

It has none of VRMX-W's equip keys (`base`, `slot`, `kind`, `layer`, `rig`, `fit`, `attach`,
`animations`): an item with them is a `.vrmxw` (I22). `takeable` and `wearable`, required by draft
0.2, are withdrawn (I21); a reader that meets them keeps them as unknown keys and reads the item by
§10.

A reader ignores keys it doesn't know and keeps them when it writes the item again.

### 4.1 Where it belongs (`placement`)

A picture hangs on a wall and a lamp under a ceiling. An app in which somebody furnishes a room has to know that to put the
item in the right place at once (I34):

| `placement` | How it is put there |
|---|---|
| `floor` | it stands on what is under it, a floor or a table, with the lowest point of its model. The default |
| `wall` | its back, the side towards -Z, lies against the wall, and its front, +Z, looks into the room |
| `ceiling` | the highest point of its model touches the ceiling |

It is a word for whoever places the item, not a rule for the world: a scene may put any item anywhere, and an item that is
placed already doesn't move because of it. A reader that doesn't know the key, or a value it doesn't know, takes `floor`.

**Not in the manifest**, by design: what a container holds, what a switch is wired to, which key
opens a door, who spawns where. Those are the scene's connections and the game's own data, linked by
the item's `id` (§12).

## 5. The model (`model.glb`)

The item core's model rules apply ([item core §4](../shared/ITEM.md#4-the-model-modelglb), §5): a
self-contained glTF 2.0 binary with no `VRMC_vrm`, embedded PNG or JPEG textures, morph targets named
in `mesh.extras.targetNames`, the manifest naming nodes by `name`. A `.vrmxi` adds:

- **Frame:** VRM 1.0's. Metres, +Y up, right-handed, the item's front facing +Z. The origin is the
  point a scene places: on the floor, under the item's footprint (for a door, the middle of the
  threshold; for a wall switch, the floor below it; for a pickup, the surface it rests on).
- **Node names are unique** in any model the manifest names nodes in (item core §5): every item with
  a world section. A plain prop may repeat names.
- Extensions it may use, the core's and the physics extensions:

  | Extension | For |
  |---|---|
  | `KHR_physics_rigid_bodies` | bodies (`motion`), colliders and sensors (`trigger`) on nodes (§5.1) |
  | `KHR_implicit_shapes` | the shapes colliders and sensors use (§5.2). A reader also accepts its earlier name, `KHR_collision_shapes`; writers use the current one |
  | `VRMC_materials_mtoon`, `KHR_materials_unlit` | the toon look, as in a VRM |
  | `KHR_texture_transform`, `KHR_materials_emissive_strength` | as in a VRM |

  `extensionsRequired` lists only these. A model that requires another is refused.
- **Animations** are glTF animations, each with a unique `name` (§7.1).
- A mesh may be skinned to the item's own bones (a flag, a curtain). An item has no humanoid bones.

**In a `.vrmxw`.** §5.1 to §8 are the world sections. A `.vrmxw` that carries them applies them to
its world form, `world.glb`, which follows this section's rules exactly; its `model.glb` stays in
Spec's bind space and carries no physics (VRMX-W §5.6).

The Khronos physics extensions are review drafts, not ratified. This draft follows the drafts as
VRMXG reads them today and will follow them as they change (§16, Q1).

### 5.1 Bodies, colliders and sensors

Physics is on nodes, under `KHR_physics_rigid_bodies`:

| On a node | Means |
|---|---|
| `motion` | the node and everything under it is one **rigid body**. `isKinematic: true`: moved by the item's animations or joints' targets, not by forces. Otherwise **dynamic**: moved by forces, gravity and its joints. `mass` in kilograms; `centerOfMass`, `inertia…`, `gravityFactor` as the extension defines them |
| `collider` | a solid shape: `geometry.shape` is an index into `KHR_implicit_shapes.shapes`. It belongs to the nearest body above it, or, with none, is **fixed**: it stays where the scene placed the item |
| `trigger` | a **sensor**: a shape that reports what enters and leaves it and stops nothing. Its node's `name` is the sensor's name |

- **Fixed, kinematic, dynamic.** A door's frame is fixed; its leaf is dynamic, held by a hinge
  (§6). A chest's lid moved by an animation is kinematic. A sword lying on a counter may be dynamic,
  so it can be knocked off, or fixed.
- **Every part an animation moves that has a collider is kinematic.** A dynamic body is moved by
  physics, so an animation never moves it; a fixed collider never moves.
- **A body's colliders are under its node.** A collider is never under a body it doesn't belong to.
- **Sensors** report to the engine, which raises `entered` and `exited` with the sensor's name. A
  verb's `reach` names one (§8). A sensor may move with a body.
- **Collision filters** (`collisionFilter`, with `collisionSystems` and `collideWithSystems` or
  `notCollideWithSystems`) name systems by the project's physics layer names. A reader that doesn't
  know a name ignores that filter, and the shape collides with everything. A sensor with no filter
  senses characters.
- **Physics materials** (`physicsMaterials`, friction and restitution) are read as the extension
  defines them.
- **No joints in the model.** Joints are in the manifest (§6). A reader ignores a `joint` on a node
  and warns. A writer doesn't write one. A model brought in with KHR joints has them turned into
  manifest joints when it is packed (§6.1).

### 5.2 Shapes

| Shape | Keys | Rule |
|---|---|---|
| `box` | `size`: full extents, x, y, z | every size above 0 |
| `sphere` | `radius` | above 0 |
| `capsule` | `height` (between the cap centres, as the extension defines it), `radiusTop`, `radiusBottom` | the two radii equal and above 0; height 0 or more |
| `cylinder` | `height`, `radiusTop`, `radiusBottom` | the two radii equal and above 0; height above 0 |

- These four are all version 1 allows. A **plane** (it is infinite: a scene's floor is the scene's,
  not an item's), a **tapered** capsule or cylinder, and **mesh colliders** (`geometry.node`,
  `geometry.convexHull`) are refused. Mesh colliders need the model's vertices and wait for the
  engine's model loader (§16, Q2). A complex item is built from several simple shapes.
- A shape takes its node's transform. A scale on a node with a shape is uniform, except on a box.

## 6. Joints

A joint holds a dynamic body to the item's fixed frame or to another body, and limits how it moves.
A motor drives it to a target, which each state sets (§7).

```json
"joints": [
  { "name": "hinge", "type": "hinge", "body": "Leaf", "to": null,
    "anchor": [-0.45, 1.0, 0], "axis": [0, 1, 0],
    "limits": { "min": 0, "max": 1.75 },
    "motor": { "target": 0, "stiffness": 40, "damping": 8, "maxForce": 80 } }
]
```

| Key | Meaning |
|---|---|
| `name` | the joint's name, unique in the item; states set its target by this name |
| `type` | `hinge` (turns about an axis), `slider` (moves along an axis) or `fixed` (holds the body in place until the game releases it) |
| `body` | the `name` of the node that has the dynamic body (a `motion` without `isKinematic`) |
| `to` | the `name` of the node of the body it is joined to, or `null` for the item's fixed frame |
| `anchor` | the point the joint turns about or slides from, in the item's frame at rest (metres) |
| `axis` | for `hinge` and `slider`: the axis, in the item's frame at rest; need not be unit length, not zero |
| `limits` | for `hinge` and `slider`: `min` and `max`, in radians or metres, from the rest pose; `min` ≤ `max`. Absent: free |
| `motor` | optional, a position motor: `target` (radians or metres, within the limits), `stiffness`, `damping`, `mode` and `maxForce` (newton-metres or newtons; absent: no cap) |
| `motor.mode` | how `stiffness` and `damping` are read. `acceleration` (the default): per unit of the joint's effective mass or inertia, so the same values move a light door and a heavy one alike; this is Rapier's default motor model, which VRMXG's motors use. `force`: as forces and torques, in N/m or N·m/rad and N·s/m or N·m·s/rad |

- **The rest pose** is the pose in `model.glb`: a hinge at 0 is the door as modelled.
- **A body is held by one joint** in version 1. A chain of bodies (a drawbridge's two halves) is
  joints from body to body, each body held once.
- A **door that is locked** stays in its locked state's target; the engine holds it there with the
  motor. Whether a push can force it is the motor's `maxForce`.
- **The two sides of a joint don't collide with each other**, as in `KHR_physics_rigid_bodies`
  (`enableCollision` is `false` by default). For a joint to the fixed frame, the other side is the
  item's fixed colliders: a door's leaf never catches on its own frame.
- **Why not in the model.** `KHR_physics_rigid_bodies` has joints of its own: generic six-axis
  limits and drives on node frames. They are a draft, and a hinge or a slider with one motor is what
  items need and what VRMXG's physics adapter builds (a revolute joint with limits and a position
  motor). The manifest says it plainly and names nodes, not indices. Each manifest joint has an
  exact KHR form (§6.1), so the move is mechanical if it is made (§16, Q1).

### 6.1 The same joints in `KHR_physics_rigid_bodies`

As of 2026-11-27 the extension's joints are a draft: the pull request that proposes them
(KhronosGroup/glTF#2424) is open, and its README and schemas, read at that pull request's commit
`13ffdd2`, are what this section follows. A KHR joint is two parts:

- at the root, `physicsJoints[]`: each entry a list of `limits` and a list of `drives`. There are no
  joint types; every joint is a six-axis constraint;
- on a node, `joint`: `{ "joint": <index into physicsJoints>, "connectedNode": <node>, "enableCollision": false }`.
  The two **attachment frames** are the node carrying `joint` and `connectedNode`, each measured
  from its nearest ancestor with `motion`, or from the fixed world frame when it has none.

A limit lists `linearAxes` or `angularAxes` (axis indices 0, 1, 2: the attachment frame's X, Y, Z)
with an optional `min` and `max` (metres or radians; absent: unbounded on that side), and optional
`stiffness` (absent: a hard limit) and `damping`. An axis no limit names is free; an axis is locked
by a limit with `min` and `max` both 0. A limit over two angular axes is a cone, and the draft
defines no measure for one over three, so one limit per axis is the plain form; it is what the
Blender exporter writes in the extension's own samples. A drive has `type` (`linear` or `angular`), `mode`
(`force` or `acceleration`), `axis`, and optionally `maxForce` (absent: no cap), `positionTarget`
with `stiffness`, and `velocityTarget` with `damping` (the schema requires each pair together).

**Each manifest joint, in KHR terms.** The attachment frames sit at the joint's `anchor`, turned so
that their **X axis is the joint's `axis`**, which is how Rapier builds its revolute and prismatic
joints:

| Manifest | Frame A | Frame B (`connectedNode`) | `limits` | `drives` |
|---|---|---|---|---|
| `hinge` | a node under `body`, at the anchor | a node under `to`'s body at the same place; for `to: null`, a node under no body | one limit per axis: `linearAxes [0]`, `[1]`, `[2]` 0 to 0; `angularAxes [0]` `min` to `max` (left out when the joint has no limits); `angularAxes [1]`, `[2]` 0 to 0 | with a `motor`: one, `angular` |
| `slider` | as for a hinge | as for a hinge | one limit per axis: `linearAxes [0]` `min` to `max` (left out when it has none); `linearAxes [1]`, `[2]` 0 to 0; `angularAxes [0]`, `[1]`, `[2]` 0 to 0 | with a `motor`: one, `linear` |
| `fixed` | as for a hinge | as for a hinge | one limit per axis, all six 0 to 0 | none |

A `motor` becomes one drive on axis 0: `mode` its own (`acceleration` unless it says `force`), `positionTarget` its `target`, `stiffness`
and `damping` its own, `velocityTarget` 0 (the schema pairs `damping` with a velocity target), and
`maxForce` when it has one. `enableCollision` is `false`. A state's motor target (§7) is the drive's
`positionTarget`; KHR has no states, so a state still names the joint by its manifest `name`.

The door of §6, written this way:

```json
"physicsJoints": [ {
  "limits": [ { "linearAxes": [0], "min": 0, "max": 0 }, { "linearAxes": [1], "min": 0, "max": 0 },
              { "linearAxes": [2], "min": 0, "max": 0 }, { "angularAxes": [0], "min": 0, "max": 1.75 },
              { "angularAxes": [1], "min": 0, "max": 0 }, { "angularAxes": [2], "min": 0, "max": 0 } ],
  "drives": [ { "type": "angular", "mode": "acceleration", "axis": 0, "positionTarget": 0, "stiffness": 40,
                "velocityTarget": 0, "damping": 8, "maxForce": 80 } ] } ]
```

with `"joint": { "joint": 0, "connectedNode": <Hinge B> }` on a node `Hinge A` under `Leaf`, and
`Hinge B` under no body, both at `[-0.45, 1.0, 0]`, turned so their X axis points up (+Y).

**Where it is used.**

- **Not in a `.vrmxi`.** A packed item's model carries no `joint` (§5.1); the manifest's joints are
  the only ones.
- **Bringing a model in** (§10). A tool that packs a GLB whose nodes carry KHR joints turns each
  into a manifest joint when it is one of the three forms above, and refuses it otherwise:
  - The joint's free axes decide its type. One free angular axis, all others locked, makes a
    `hinge`; one free linear axis makes a `slider`; none free makes `fixed`. The free axis may be
    any of 0, 1, 2, and its limit names it alone. Locked axes may be grouped (a 0-to-0 limit over
    two or three axes still locks them; the schema says `[0, 1, 2]` constrains all three), as long
    as no axis is named by two limits: the draft doesn't say how two limits on one axis combine.
  - `anchor` is frame A's origin in the item's frame at rest. `axis` is frame A's free axis in that
    frame. Frame B's origin and axes match frame A's at rest; a joint whose frames don't is refused.
  - `body` is frame A's nearest ancestor with `motion`, and it must be dynamic. `to` is frame B's
    nearest ancestor with `motion`, or `null` when it has none. If only frame B has a body, the two
    are swapped.
  - A free axis's limit gives `limits`; one that is unbounded on either side is refused, since a
    manifest limit has both ends. With no limit on the free axis, the joint has none.
  - At most one drive, on the free axis, with `velocityTarget` 0 or absent, becomes the `motor`,
    keeping its `mode`.
  - Refused, with the reason: ball, cone and universal joints (more than one free axis); soft
    limits (`stiffness` on a limit); velocity drives (a `velocityTarget` other than 0) and more
    than one drive; `enableCollision: true`. The person simplifies the joint, or packs the item without it.

  The joint is then removed from the node. The attachment nodes stay, with their names.
- **Exporting to glTF** for other tools (VRMXG's one-way scene export) writes each manifest joint
  in this form, so Blender, Babylon and Godot readers of the extension see working doors.

## 7. States

States let one item be in more than one condition: a door shut, open or locked; a switch off or on;
a chest closed or opened. They are the item core's states
([item core §7](../shared/ITEM.md#7-states)): `name`, `tags`, `show` and `morphs`, one list, the
first the default, steps not blends. This draft adds the world keys.

```json
"states": [
  { "name": "off", "tags": ["light:off"], "show": ["Lamp dark"], "play": "FlipOff" },
  { "name": "on",  "tags": ["light:on"],  "show": ["Lamp lit"],  "play": "FlipOn" }
]
```

| Key | Meaning |
|---|---|
| `name`, `tags`, `show`, `morphs` | as the item core (§7) |
| `joints` | joint `name` → motor target in this state, within the joint's limits |
| `play` | the `name` of a glTF animation played once on entering the state; the item rests in its last frame |
| `loop` | the `name` of a glTF animation looped while in the state (a fan turning, a screen flickering) |
| `sensors` | the names of the sensors that are on in this state; absent: all are on |

- **Loaded at rest.** An item is loaded in its default state as at the end of its `play`, its joints
  at their targets. An item with no `states` has one condition.
- **The motion between two states** is the `play` animation, or the joints moving to their new
  targets.
- **The current state is the scene's and the game's** (item core §7): a scene records the state each
  item instance starts in, and a saved game the state it is in.
- **What changes a state.** A verb (§8), a scene connection (a switch's `on` opening a door) or the
  game. The engine raises `stateChanged` with the old and new names.
- **Tags.** The item's tags plus its current state's tags are what the item means at that moment: a
  game reads `door:locked`; an animation set may require `seat:throne` (§8.1).

### 7.1 The item's own animations

The item's animations are glTF animations inside `model.glb`, played by its states. They move the
item's own nodes: a lid, a lever, a fan. They are not character clips: what a character does when it
uses an item comes from the character's animation sets (§8.1).

- Each animation has a unique `name`; states name animations by it.
- An animation that moves a node with a collider under it moves a kinematic body (§5.1).
- **A node that already is where `play` leaves it stays there.** When a state is entered, each node that its `play` moves
  is compared with where that animation leaves it. If it is there already, it doesn't move; the others play from the
  start. So the `play` of a state brings every moving part to its place in that state, from whichever state the item
  comes: with one door open and one shut, "both shut" moves only the open one. And a chest that goes from `closed` to
  `locked`, which both play `Close`, keeps its lid shut. An animation that ends where it began (a bell's swing, a button's
  press) always plays.
- **Two doors that open one by one** are four states, one for each way they can stand: `closed`, `left-open`,
  `right-open`, `open`. Each has a `play` that moves both doors.
- An animation may also drive morph target weights. A state's `morphs` holds after its `play` ends.

## 8. Verbs

A verb is something a character can do with the item: open a door, take a sword, flip a switch, sit
on a stool, speak to an intercom.

```json
"verbs": [
  { "verb": "open", "prompt": "Open",  "states": ["closed"], "to": "open",   "reach": "Reach" },
  { "verb": "open", "prompt": "Close", "states": ["open"],   "to": "closed", "reach": "Reach" }
]
```

| Key | Meaning |
|---|---|
| `verb` | `open`, `take`, `use`, `sit` or `talk`, or an `x-<vendor>.<name>` |
| `slot` | the character's animation slot played while it does this (VRMX-A §8.2); absent: the verb's default slot (below); `null`: none |
| `prompt` | the text a game shows for it ("Open", "Close", "Take"). Absent: the game's own word for the verb. Shown as text, escaped, never as markup (VRMX-A §3.5) |
| `states` | the states the verb is offered in; absent: all |
| `to` | the state the item moves into when the verb is done; absent: the state doesn't change. For `take` on a `.vrmxw`, the state it is put on in (§9) |
| `reach` | the `name` of the sensor the character must be inside for the verb to be offered; absent: within `range` of the item's origin, facing it |
| `range` | metres, when there is no `reach`; default 1.5 |
| `at` | the `name` of a node the character moves to and faces (its +Z) before doing it; absent: where it stands |
| `carry` | for `take`: the animation the character plays while it has the item, over whatever else it does (§9); absent: none |

| `verb` | Does | Default `slot` |
|---|---|---|
| `open` | opens or closes: moves the item to `to` | `use` |
| `take` | takes the item out of the world (§9) | `take` (proposed for VRMX-A §8.2; §16, Q3) |
| `use` | operates the item: moves it to `to` | `use` |
| `sit` | sits in one of the item's seats (§8.2) | `sit`, then `sitIdle` while seated, `stand` on leaving |
| `talk` | speaks to or through the item; what is said is the game's | `talk` |

- A **verb may appear more than once**, in different states: the door's `open` in `closed` reads
  "Open", in `open` "Close". In any one state, a verb appears at most once.
- **Several things to do in one state** are several verbs, each with a `reach` of its own: beside a coach's shut door
  "Open door", anywhere else round it "Get in". A game that offers one at a time takes the first in the list whose sensor
  the character is in, so a file lists the verb of a small sensor before that of a large one round it. Of two doors, one
  is `open` and the other `use`, since a verb appears once in a state.
- A **verb not offered in the current state isn't shown**. A locked door offers nothing; the game
  unlocks it by setting its state.
- **Focus and prompt are the engine's.** Which item a character faces (by a ray or by nearness),
  how a prompt looks and which key does it belong to the game, not to the item.
- **Results are signals.** Doing a verb raises `verb` with the verb and the character, then
  `stateChanged` if `to` is set. A scene connects them to anything else.

### 8.1 The character's side

A verb names a **slot**, not a clip. The clip comes from the character's own animation sets
(VRMX-A §8.3): a knight and a child open the same door with their own `use` clip. A character whose
sets don't fill the slot does the verb without a motion.

**While a character is using an item** (seated in it, or in the middle of a verb), the item's tags
and its current state's tags count toward that character's equipped state (VRMX-A §8.3), so an
animation set may require them: `seat:throne` picks a regal `sitIdle`. When the character leaves the
item, they stop counting.

### 8.2 Seats (`seat`)

```json
"seat": { "points": [ { "node": "Sit", "exit": "Stand" } ] }
```

| Key | Meaning |
|---|---|
| `points` | one entry per place to sit. A bench has several. Each holds one character |
| `points[].node` | the middle of the place where somebody sits, 2 to 3 cm above the seat, facing the node's +Z: the hips go over it, and the body on the seat |
| `points[].exit` | the node where the character stands up to, facing its +Z; absent: where it came from |

The engine takes the character to the nearest free point (its `exit`, or the verb's `at`), plays
`sit`, holds `sitIdle`, and on leaving plays `stand` and returns it to `exit`. A seat that moves (a
rocking chair, a stool knocked over) carries its points with it.

**Bodies of every size sit on it (I35).** The point belongs to the seat and not to a body, so a maker measures it from the
seat alone. The engine seats whoever comes by that body's own measures:

- The hip joint goes straight over the point, whatever the character's `sit` clips do with the hips. In many clips the
  feet stay put and the hips go back by 25 cm or more, so a character whose origin were put under the point would sit
  behind it, in the chair's back.
- The underside of the body, thighs level, goes about 2.5 cm under the point, which is on the seat. How much of a body is
  under its hip joint follows from its size: on seven figures 1.2 to 1.9 m tall it was 5.6 cm and 8 % of the height of
  the standing hips, within 6 mm.
- Feet that would go through what is under them stand on it, and the knees come up. Feet that end just above it come down
  to it, and those farther up hang.

### 8.3 Spawn points (`spawn`)

```json
"spawn": { "node": "Spawn" }
```

`spawn.node` is the node where a character appears, standing, its feet on the node's origin and
facing its +Z. Which character spawns there is the scene's: a scene's tags (`spawn:player`,
`spawn:npc`) or connections pick it. A spawn point needs no mesh and no collider; an editor draws a
marker for it.

### 8.4 Vehicles (`vehicle`)

```json
"vehicle": {
  "body": "Chassis",
  "wheels": [
    { "node": "Wheel FL", "radius": 0.26, "steer": true,  "drive": false },
    { "node": "Wheel FR", "radius": 0.26, "steer": true,  "drive": false },
    { "node": "Wheel BL", "radius": 0.26, "steer": false, "drive": true },
    { "node": "Wheel BR", "radius": 0.26, "steer": false, "drive": true }
  ],
  "suspension": { "rest": 0.2, "travel": 0.12, "stiffness": 40, "compression": 2.6, "relaxation": 3.4 },
  "grip": { "friction": 2.5, "side": 1 },
  "engine": { "force": 500, "reverse": 250, "brake": 20, "maxSpeed": 6, "maxSteer": 0.5, "steerSpeed": 2 },
  "driver": 0
},
"seat": { "points": [ { "node": "Driver", "exit": "Driver exit" }, { "node": "Passenger", "exit": "Passenger exit" } ] },
"verbs": [ { "verb": "sit", "prompt": "Get in", "reach": "Reach" } ]
```

| Key | Meaning |
|---|---|
| `body` | the `name` of the node with the chassis' **dynamic** body (`motion` without `isKinematic`, §5.1). The colliders of the chassis, its wheels, the seat points with their exits, and the `reach` sensor of `sit` are under it, so they move with it |
| `wheels[]` | one per wheel. `node`: a node under the chassis at the wheel's centre at rest; `radius` in metres; `steer`: it turns with the steering; `drive`: the engine drives it (at least one does); `brake` (default true): it brakes |
| `suspension` | for every wheel: `rest`, the spring's rest length (m): the wheel hangs that far below its mounting point; `travel`, how far it gives (m); `stiffness`; `compression` and `relaxation`, its damping each way. Absent, or a key absent: the reader's defaults |
| `grip` | `friction`, the tyres' slip friction; `side`, their sideways grip, a factor |
| `engine` | `force` forwards and `reverse` backwards (newtons, shared among the wheels that drive); `brake` (per wheel that brakes); `maxSpeed` (m/s; backwards a third of it); `maxSteer` (rad, the wheels' angle at full lock); `steerSpeed` (rad/s, how fast the steering turns) |
| `driver` | the index of the seat point (§8.2) whose occupant drives; default 0. The others are passengers |

- **Frame.** The item's: +Y up, the front +Z. Steering by a positive angle turns towards +X, the vehicle's left.
- **The wheels are rays.** The engine finds the ground with a ray down from each wheel, as a raycast vehicle does. A
  wheel needs no collider and no body of its own, and has none: a collider there would belong to the chassis and hold
  it off its springs. The wheel's node is drawn: the engine moves it with its suspension, and turns it as it steers
  and rolls. Its axle is the node's X axis.
- **The stiffness goes by the chassis' mass.** A spring pushes with `stiffness` × how far it gives × the chassis' mass, so
  one value suits a light cart and a heavy coach, and the vehicle sinks by about 9.81 / (wheels × `stiffness`) metres
  under its own weight.
- **Getting in and out** is the `sit` verb (§8.2): the character goes to the nearest free seat point and sits, and the
  `driver` point's occupant drives. It gets out to that point's `exit`, when it interacts again with the vehicle nearly
  stopped. While it drives, the movement keys drive the vehicle and don't stand it up.
- **Driving is the game's.** Which keys or stick steer, and how anybody else drives (a script, a brain), belong to the
  engine, as focus and prompts do (§8). The manifest gives the vehicle's limits, not its controls.
- **Parked**, with no driver, a vehicle holds its brakes.
- **A vehicle may have states and other verbs** (§7, §8), such as a door that opens. In any one state it offers `sit` once.
- **Its doors** are nodes under the chassis that its states' animations turn, with no body and no collider of their own: a
  kinematic body there would push the chassis it hangs on. The shape of the shut door may be a collider of the chassis,
  which stays where it is; the open door is only drawn. The sensors to open and to shut it are under the chassis as well.
- **Not in version 1:** gears and an engine's torque curve, differentials, tyre models beyond slip friction, damage,
  trailers, tracks (a tank), boats and aircraft. A vendor adds them under `extensions` meanwhile (§12).

## 9. Taking an item

Rewritten in 0.3 (I21, I24). Draft 0.2's `takeable` flag and embedded `wearable.vrmxw` are withdrawn,
with its rules 1 to 7 and I13 to I15: no item embeds another. A character takes an item with the
`take` verb (§8), and where it goes depends on what the file is.

| The item is | `take` puts it | |
|---|---|---|
| a `.vrmxi` | in the **game's own inventory**: a key, a coin, a note | the game's data, keyed by the item's `id` (PRD §5.13; `CLOSET.md` §6). The item never enters a closet. With `carry` it is seen to be carried (below) |
| a `.vrmxw` with a world form | in the **character's closet**, as it is | the rules below |

**Carrying what is in the inventory.** A tray, a box or a stack of plates should look carried while the character walks
about with it. The `take` verb's `carry` names the animation for that:

- It is a **slot** of the character's sets (VRMX-A §8.2) if one has that name, else a **clip** the character has by that
  name.
- It is played **looped, on the upper body**, over walking, standing and the rest, from the moment the item is taken until
  the item leaves the inventory: put down, handed over, used up.
- Which bones count as the upper body and how long it fades are the engine's. So is what it does for a character that has
  no such slot or clip: carry without a motion, or refuse to take the item. An item that must work with any character
  has no `carry`, or a game brings the clip.
- What goes into the closet is worn or held as its equip section says, and `carry` has no meaning there.

**Taking a `.vrmxw` into the closet:**

1. **The file goes in as it is.** The engine adds the item file, byte for byte, to the taking
   character's closet: `CLOSET.md` §5.1, which any app may do. Its world form and world sections go
   with it and are ignored while it is worn (VRMX-W §5.6, §12).
2. **Then it is put on**, in the state the `take` verb's `to` names (absent: the item's default
   state), by `CLOSET.md` §5.2, which takes a closet-compliant app. A game that can't fit adds it as
   a spare (`CLOSET.md` §6). Either way its clips and sets come with it (VRMX-W §9, §12) and its tags
   count once it is worn.
3. **The instance leaves the world.** The scene removes it, and a saved game records that. What the
   item was in that game stays the game's. A game that doesn't write the character's file back also
   records what was taken, worn or not, so that loading the save gives her closet back (I28).
4. **An item already in the closet.** If the closet already holds an item with the same `id`, taking
   follows `CLOSET.md` §5.11: a newer `revision` updates it, the same or an older one leaves the
   closet as it is. The closet holds one copy of an item (C3). Either way that copy is then put on
   (rule 2) and the instance leaves the world (rule 3); if the copy doesn't have the state `to`
   names, it is put on in its default state (I27).
5. **Base.** The item names its base, Spec, as every `.vrmxw` does. If the taking character's base is
   another, the item is moved onto it first (`CLOSET.md` §5.1 step 3), or taking is refused.
6. **Terms.** One file carries one `meta`, the item's own, into the closet. There is no second
   wrapper whose terms could differ, so draft 0.2's rule 7 has nothing left to say.
7. **No closet.** A character may have none: a plain `.vrm`, or a game that has no closets. `take`
   then puts the item in the game's own inventory, as it does a `.vrmxi` (I26).

**Putting it back.** A `.vrmxw` copied out of a closet (`CLOSET.md`) and placed in a scene is placed
by its world form, as it was before it was taken. One without a world form isn't placed by this
specification; an app may place it in its own way, or give it a world form (§10).

**What a game allows to be taken** is the game's and the scene's. An item that offers no `take` verb
can't be taken; a scene's instance may remove a verb (§12). Whether a `.vrmxw` should also be able to
say it may lie in a scene but never enter a closet is open (§16, Q10).

## 10. Bringing things in

| What arrives | Path |
|---|---|
| A version 1 `.vrmxi` (starts with `PK`, `vrmxi.json` first) | use as is |
| A GLB with `KHR_physics_rigid_bodies` and `KHR_implicit_shapes` (Blender, Godot) | read its bodies, colliders and sensors as they are; turn its KHR joints into manifest joints, or refuse the ones that aren't a hinge, slider or fixed joint (§6.1); give nodes unique names; choose a `type`; add states, the remaining joints and verbs; pack as version 1 |
| A GLB with `OMI_physics_body` and `OMI_physics_shape` (the extensions before KHR's) | convert to the KHR extensions, then as above |
| A GLB with no physics | add colliders from simple shapes fitted to its meshes, then as above |
| A `.vrmxw` to be placed in the world | give it a world form, as the next revision of the same item: `world.glb` (a writer may start from the item's own nodes, lying at rest), a collider, a `reach` sensor and `take` (VRMX-W §5.6). It stays a `.vrmxw`; no `.vrmxi` wraps it. Editing it takes the maker's `modification` permission |
| A draft 0.2 item with `takeable: false` | use as is; `takeable` is kept as an unknown key |
| A draft 0.2 item with `takeable: true` and an embedded `wearable.vrmxw` | the wearable is the item that matters: give it a world form made from the 0.2 item's `model.glb`, colliders, sensors and verbs, its `take` verb's `to` set to the old `wearable.state`, as the wearable's next revision under its own `id`, when its `modification` permission allows. Its `meta` takes the stricter value of each permission of the wearable's and the wrapper's, and both makers as `authors` (W23), since the world form comes from the wrapper. The 0.2 wrapper is not kept. A reader that can't do this places the 0.2 item as a `.vrmxi`, ignoring its `wearable` key and entry and offering `take` into the game's inventory only; it never writes the item back with them (a saved copy drops both, as the next revision) (I25) |

## 11. Licence and origin

As the item core ([item core §8](../shared/ITEM.md#8-licence-and-origin)): `meta` in VRM 1.0's terms,
`authors` and `licenseUrl` required, VRM's defaults when absent; `listing` without a price; `origin`
with `made`, `source` and `sha256`; `madeWith` for the models that generated the item; the stricter
of two terms; stated and carried, not enforced. VRMX-W's `origin.fit`, `lift`, `headScale` and
`converted` are about fitting to Spec and don't apply to a `.vrmxi`.

`madeWith` was this draft's (I16) and is now the core's, so wearables have it too (item core IC4;
§16, Q6).

## 12. What apps and scenes add

As the item core ([item core §9](../shared/ITEM.md#9-extensions-and-app-data)): what the item means
in a game stays in the game, keyed by `id`; a copy keeps the `id`; `extensions` carry the rare data
that has to travel inside the file. A world item adds two things that are a scene's:

- **What the item is connected to is the scene's.** A switch that lights a lamp and opens a door is
  scene connections from the switch's `stateChanged` to the lamp and the door (VRMXG PRD §4.1). An
  item names no other item.
- **Per-instance settings are the scene's.** A scene's instance of an item may set its starting
  state, override a joint's motor or a verb's prompt by name, or remove a verb, as it overrides any
  node.

## 13. Checks

A file is a valid VRMX-I when it passes the item core's checks
([item core §10](../shared/ITEM.md#10-checks)): container, manifest, model, node names, tags, the
core's state keys, licence. A `.vrmxi` adds:

| Check | Pass when |
|---|---|
| Manifest | `format` is `vrmxi`; there is no equip key (`base`, `slot`, `kind`, `layer`, `rig`, `fit`, `attach`, `animations`) |
| Type | `type`, when present, is one of §2's (a later type included), or an `x-<vendor>.<name>`; a type has what §2 says it needs: a door or container its `open` verb, a pickup `take`, a switch `use`, a seat `sit` and `seat`, a spawn point `spawn`, a vehicle `sit`, `seat` and `vehicle` |
| Placement | `placement`, when present, is `floor`, `wall` or `ceiling` |
| Model | `extensionsRequired` lists only §5's |
| Shapes | every collider and sensor uses an implicit shape of §5.2, with its rules: no plane, no tapered capsule or cylinder, no mesh collider |
| Bodies | every animated node with a collider under it is in a kinematic body; no node carries a `joint` (a warning) |
| Joints | names are unique; `type` is `hinge`, `slider` or `fixed`; `body` names a node with a dynamic body; `to` is `null` or a node with a body; a hinge or slider has a non-zero `axis`; `min` ≤ `max`; a motor's target is within the limits |
| States | each `joints` key is a joint and its target within its limits; `play` and `loop` name the model's animations; `sensors` name sensors |
| Verbs | each verb is one of §8's or an `x-` name; each `states` and `to` is a state of the item; `reach` names a sensor and `at` a node; a verb appears at most once in any state; `slot` is a VRMX-A slot, `take`, or an `x-` name; `carry` is for `take` (else a warning) |
| Seat, spawn | each seat point's `node` and `exit`, and `spawn.node`, are nodes of the model |
| Vehicle | `vehicle.body` names a node with a dynamic body; each wheel's `node` is under it, once, with a `radius` above 0, and so are each seat point's `node` and `exit` and the `reach` of `sit`; at least one wheel drives; `driver` is an index into `seat.points`. A collider under a wheel is a warning, as is a `vehicle` section on another type |
| Nothing embedded | no entry is a `.vrmxw` or a `.vrmxi`. A draft 0.2 file with an embedded wearable fails this row: it is read only by §10, never passed as valid |

A `.vrmxw` with a world form runs the Shapes, Bodies, Joints, States, Verbs and Seat, spawn rows
against its `world.glb` (VRMX-W §13).

The specification's checker (`tools/check`) runs every row. Its codes are `schema.vrmxi` for what
the schema (`schemas/vrmxi.schema.json`) sees, and `vrmxi.<check>` for the rest (`vrmxi.embedded` for
Nothing embedded). `fixtures-vrmxi/` holds a valid item of each type in §2's table, a pickup that
still carries 0.2's `takeable: false`, a `.vrmxw` with a world form, and 27 invalid files, each
breaking one rule (its README lists them).

## 14. What this means for the code

1. **A reader** for the ZIP form, one item-core reader shared with VRMX-W: vrmxa-core's zip and checks where
   they fit (VRMXG M1 W2).
2. **Item nodes in the engine**: one node type per `type`, built from the model's bodies, colliders and
   sensors, the manifest's joints (a revolute or prismatic joint with limits and a position motor),
   states (motor targets, shown meshes, morphs, animations) and verbs. Item state is part of the
   world snapshot.
3. **Interaction**: focus, prompts from `verbs`, the character's slot for each verb, results as
   signals (M1 W3).
4. **Taking**: a `.vrmxi` goes into the game's inventory; a `.vrmxw` with a world form is added to
   the closet as it is (`CLOSET.md` §5.1), put on in the `take` verb's `to` state (§5.2), and the
   instance removed from the world (§9; M1 W4). Draft 0.2 items with an embedded wearable are brought
   in by §10.
5. **A writer** in the editor: name nodes uniquely, keep the physics extensions as authored, turn
   KHR joints into manifest joints or refuse them (§6.1), pack with zeroed timestamps. The scene's glTF export writes manifest joints back in their KHR form.
6. **A validator** for §13, run on every item saved, packed into a scene or loaded.

## 15. Decisions

**Decided 2026-11-17** (by the operator, VRMXG M1)

| | Decision | Outcome |
|---|---|---|
| **I1** | Where is VRMX-I specified? | In this repository, beside VRMX-W, sharing its conventions (AB-D-0251). |
| **I2** | Does a takeable item refer to its VRMX-W or embed it? *(Superseded by I21, 2026-12-02.)* | **It embeds it**, and an item that can't be taken carries none (AB-D-0252, §9). |

**Proposed by this draft, for review**

| | Question | Proposal |
|---|---|---|
| **I3** | One file format or a ZIP? *(Amended by I21, 2026-12-02: no wearable entry.)* | A ZIP under VRMX-A §3.2, as VRMX-W (W1): a manifest, the model, the wearable, a thumbnail, extensions (§3). |
| **I4** | Is a game item fitted to Spec? *(Amended by I21, 2026-12-02: an item that names a base is a `.vrmxw`.)* | No. It names no base. Only its wearable does (§9 rule 6). |
| **I5** | Where do colliders and sensors live? | In the model, as `KHR_physics_rigid_bodies` with `KHR_implicit_shapes`, which VRMXG and Blender already read and write (§5.1). |
| **I6** | Which collider shapes? | Box, sphere, capsule and cylinder, with equal radii. No plane, no tapered shape, no mesh collider in version 1 (§5.2; §16, Q2). |
| **I7** | Where do joints live? | In the manifest: `hinge`, `slider` and `fixed`, with limits and a position motor, naming nodes by `name`. Each has an exact `KHR_physics_rigid_bodies` form, used when a model is brought in and when a scene is exported to glTF; a packed item's model carries no `joint`, and a reader ignores one with a warning (§6, §6.1; §16, Q1). A motor's `stiffness` and `damping` are acceleration-based unless its `mode` says `force`. |
| **I8** | How does the manifest refer to parts of the model? | By node `name`, unique within the model, as VRMX-W W24 (§5). |
| **I9** | What may a state do? | VRMX-W §8's `name`, `tags`, `show` and `morphs`, plus joint targets, an animation played on entering, one looped while in it, and the sensors that are on (§7). The first state is the default; states are steps. |
| **I10** | Are an item's animations character clips? | No. They are glTF animations in the model, moving the item's own parts. A character's motion for a verb comes from its own sets, by slot (§7.1, §8.1). |
| **I11** | Which verbs, and how do they meet the character? | `open`, `take`, `use`, `sit`, `talk`, and `x-` names. Each names a VRMX-A animation slot, with a default per verb; a verb is offered in listed states and may move the item to another (§8). |
| **I12** | Do an item's tags reach the character? | Yes, while the character is using it (seated, or mid-verb): they count toward its equipped state, so a set can require `seat:throne` (§8.1). |
| **I13** | *(Withdrawn by I21, 2026-12-02.)* What does `takeable` mean? | That the item may be taken into a character's closet. A pickup that isn't takeable can still be taken into the game's own inventory (§9). |
| **I14** | *(Withdrawn by I21, 2026-12-02.)* What does taking do? | Copies the wearable out byte for byte and adds it by `CLOSET.md` §5.1, then puts it on by §5.2 where the app can fit; the VRMX-I never enters the closet (§9). |
| **I15** | *(Withdrawn by I21, 2026-12-02.)* Whose terms does a takeable item carry? | Its own, no looser than its wearable's, each permission the stricter of the two; the closet gets the wearable's own `meta` (§9 rule 7). |
| **I16** | Does an item record the models that made it? | Yes, `madeWith`, in a voice's shape (VRMX-A §9.2, D35). Settles G21 for game items (§11). |
| **I17** | What stays out of the format? | What an item contains, what it is wired to, who may use it, who spawns where: game data and scene connections, by `id` (§12), as VRMX-W W8. |
| **I18** | Later types? *(`vehicle` specified by I30, 2026-12-24.)* | `vehicle`, `ladder` and `screen` are reserved and specified when the engine reaches them; vendors add `x-` types meanwhile (§2). |
| **I19** | Do the two sides of a joint collide? | No, as in `KHR_physics_rigid_bodies` (`enableCollision` false). For a joint to the fixed frame, the other side is the item's fixed colliders, so a door's leaf never catches on its frame (§6). VRMXG's `createRevolute` collides them by default (Rapier's default), so its item loader turns contacts off. |

**Decided 2026-12-02, by the operator** (OPEN-ISSUES §6). Written into this draft in 0.3; the schema, the checker
and the fixtures follow 0.3 (§13).

| | Decision | Outcome |
|---|---|---|
| **I20** | What is a VRMX-I? | **A general item**: any glTF item with its metadata. Bodies, colliders and sensors, joints, states and verbs are optional sections; a plain prop is a valid VRMX-I (V1). |
| **I21** | How does a VRMX-I meet a VRMX-W? | **A VRMX-W is a VRMX-I with an equip section** (VRMX-W W30). A pickup a character may take is itself a `.vrmxw`, so no item embeds another. **Supersedes I2 and AB-D-0252**, and with them §9's `takeable`/`wearable` embedding and I13–I15 (V2). |
| **I22** | How are the two written? | **One item core** shared by both, written once; this draft keeps world behaviour, VRMX-W keeps equip and fit, and one file may carry both. `.vrmxi` is an item without an equip section, `.vrmxw` one with (V3). |

**Decided 2026-12-02, by the operator**, accepting how 0.3 carries out I20–I22 (I23–I25). Each row keeps the alternative that was weighed.

| | Question | Outcome | Alternative weighed |
|---|---|---|---|
| **I23** | Is `type` required, now that a plain prop is a VRMX-I? | Optional; absent means `prop`, a new type with no verbs and no required sections (§2). Files written to 0.2 all have a `type` and read the same. | Required, with `prop` written out. |
| **I24** | What does taking do, now that no item embeds a wearable? | A `.vrmxi` is taken into the game's inventory only. A `.vrmxw` with a world form is added to the closet as it is, world form included, and put on in the state its `take` verb's `to` names, which replaces 0.2's `wearable.state` (§9). | A separate `takeState` key; or let a `.vrmxi` name a `.vrmxw` by `id` and hash. |
| **I25** | What happens to items written to 0.2? | `takeable: false` is kept as an unknown key. An item with an embedded wearable is brought in as that wearable with a world form, where its terms allow editing, carrying the stricter of the two `meta`s (W23); otherwise it is placed as a `.vrmxi` with the wearable ignored, and never saved with it (§10). Version 1 was never released, so the version stays 1. | Refuse 0.2 items with a wearable; or raise the version to 2. |

**Proposed 2026-12-22, for review**, from the VRMX Engine's move to 0.3. The engine works this way today
(`vrmx-engine`, `engine/packages/closet` and `interact`).

| | Question | Proposed | Alternative |
|---|---|---|---|
| **I26** | Where does a `.vrmxw` go when the character taking it has no closet? | In the game's own inventory, as a `.vrmxi` does (§9 rule 7). A sword on a counter can be picked up by any character. | Taking is refused, and the item stays where it lies. |
| **I27** | In which state is an item put on when the closet keeps its own copy, and that copy has no state of the name `to` gives? | In that copy's default state, as `CLOSET.md` §5.11 falls back when a revision drops a state (§9 rule 4). | It is added or kept, and not put on. |
| **I28** | What does a saved game keep of a taken item? | That it was taken, worn or not, when the game doesn't write the character's file back (§9 rule 3). Recording only what is worn loses an item taken and put away. | Leave it to the game: say nothing. |
| **I29** | How is a `.vrmxi` identified to an operating system and on the web? | As its siblings are: the MIME type `application/vnd.xocialize.vrmxi+zip` and the type identifier `com.xocialize.vrmxi`, a kind of ZIP archive (§3; OPEN-ISSUES V4). An app that shows items declares it and is offered for them. | Leave it a plain ZIP: a double click then unpacks an item instead of opening it. |

**Proposed 2026-12-24, for review**, from the VRMX Engine's vehicles (its proposal of 2026-11-19, brought onto the item
core) and VRMX Studio's 3D Builder, which writes them (I30), from the 3D Builder's coach with doors (I31, I32), from the engine's sample games, whose
trays are carried (I33), and from VRMX Studio's Scenes, where rooms are furnished by hand (I34) and where everybody's own character is to sit down (I35, 2026-12-25). I30 to I34 work this way today, and I35 does in the next version of the VRMX Engine.

| | Question | Proposed | Alternative |
|---|---|---|---|
| **I30** | What is a vehicle? | **A seat that moves and that one occupant steers**: a dynamic chassis on wheels that are rays, with its suspension, grip and engine as limits in the file, and `sit` to get in and out (§8.4). Every physics engine at hand can build one from that (Rapier's raycast vehicle, Jolt's `VehicleConstraint`, Godot's `VehicleBody3D`), and nothing hangs on one engine's joints. A checker holds it to that (§13 Vehicle). | Wheels as bodies of their own on hinges and sliders (§6): exact contact, but each engine's joint solver drives it differently, and it needs soft joints, which version 1 has none of. |
| **I31** | How does a part move into a state from another one than the author thought of? | **A node that already is where the state's `play` leaves it stays there** (§7.1). One animation for each state is enough, whatever the state before, and entering a state with the same `play` moves nothing. No key is added, and a file that is written today plays as its author meant. | An animation for each pair of states (`play` by the state it comes from): two doors need eight. A state for each way to get there: `closed` twice, which a game would have to tell apart. |
| **I32** | How does an item offer several things to do in one state? | **Several verbs, each with its own sensor, the smallest first** (§8). A game that shows one prompt at a time offers what belongs to where the character stands. | A menu of all verbs from anywhere: a game may do that too, but a file can't count on it. |
| **I33** | How is something carried that isn't worn? | **The `take` verb names an animation, `carry`**, that plays on the upper body while the item is in the inventory (§8, §9). A tray looks carried in every game without a rule in each. | An equip section for every tray: it would then be a `.vrmxw`, fitted to one base model, and go into a closet. Or the game's own business: each game would have to know each tray. |
| **I34** | How does an app know that a lamp goes under the ceiling? | **An optional key, `placement`**: `floor`, `wall` or `ceiling` (§4.1). It is a word for whoever furnishes a room, and a scene may still put the item anywhere. | A guess from the shape: a picture whose origin is at its middle is found that way, and a lamp or a flat clock isn't. Or a tag: tags are free words, which no reader has to know. |
| **I35** | Where is a seat's point, and how do a tall and a small character sit on it? | **On the seat, 2 to 3 cm above it, and each by its own measures** (§8.2): the hips over the point, the body on the seat, the feet on the ground where they reach it. No key is added. Files written so far have the point 0 to 4 cm above the seat and stay as they are. | The point is where the hip joint goes: then it is right for one size of body only, 12 cm above the seat for Spec, and every seat ever made would have to move. Or the character's origin 50 cm under the point, as the engine had it: a petite character sat 7 cm deep in the chair, a tall one 4 cm above it, and with most clips everybody sat through its back. |

## 16. Open questions

| | Question | Where it stands |
|---|---|---|
| **Q1** | **Joints in the model.** Should joints move into `KHR_physics_rigid_bodies`'s own `physicsJoints` once the extension is ratified, so Blender authors them too? | Proposed (0.2): the manifest's joints stay for version 1 (I7). §6.1 gives the exact KHR form of each manifest joint and turns a KHR hinge, slider or fixed joint into a manifest one on the way in, so a model made in Blender keeps its doors and a later move is mechanical. Revisit when (a) the extension is ratified (KhronosGroup/glTF#2424 is open as of 2026-11-27, and how two limits on one axis combine is unsettled), (b) VRMXG reads KHR joints (its `khr.js` reads none, and Godot's built-in reader reads none), or (c) items need ball, cone or soft joints, which only the KHR form can express. |
| **Q2** | **Mesh colliders.** Convex hulls for dynamic props, triangle meshes for fixed ones. | VRMXG's physics adapter builds both; the reader of `geometry.node` and `convexHull` comes with its model loader. Allow them in a later version, with a vertex ceiling. |
| **Q3** | **A `take` slot in VRMX-A §8.2.** VRMX-A's slot vocabulary has `equip`, `unequip` and `use`, not `take`. | Proposed: add `take` to the Item use group. Until VRMX-A has it, a character set may fill `take` only as an `x-` name, and a player that finds no `take` clip plays `equip`. |
| **Q4** | **Sounds an item carries.** A door's creak, a switch's click. | M1 triggers sounds from scene connections. An item could carry clips under `sounds/` with states naming them (`sound` on entering). Decide once VRMXG's audio is built (M1 W5). |
| **Q5** | **Containers that hold items.** Should a chest embed the items inside it? | For now a container's contents are the game's data, or items the scene places inside it, shown when it opens. Nesting item files would need size and depth limits, and I21 says no item embeds another. |
| **Q6** | ~~**`madeWith` for wearables.**~~ | Settled 2026-12-02 by the item core: `madeWith` is a core key, so VRMX-W has it too (item core IC4, decided by the operator). G21 is closed. |
| **Q7** | **Where the fixtures live.** VRMX-I's fixtures are in `fixtures-vrmxi/`, with their own `expected.json` and generator, because the reference library regenerates `fixtures/` byte for byte and doesn't know VRMX-I yet. | Fold them into `fixtures/` once the library writes them (or leaves a `vrmxi/` folder alone). |
| **Q8** | **Item-brought character clips.** Should a seat or a lever bring its own `sit` or `use` clip for characters that have none, as a wearable brings sets (VRMX-W §9)? | Not in version 1: a `.vrmxi` never enters a closet, so there is nowhere to transfer them to. A game can fall back to its own default clips. A `.vrmxw` lying in the world already brings its sets when it is taken. |
| **Q9** | **Scale.** May a scene scale an item instance, and what happens to its joints' anchors, motors and the seat points? | Proposed: uniform scale only, everything in the item's frame scales with it, masses don't. Decide with the scene format (`.vrmxs`). VRMX-S 0.1 proposes the same (its §6, S2, 2026-12-24). |
| **Q10** | **A scene-only flag.** Should a `.vrmxw` be able to say it may lie in a scene but never enter a closet? | Open (OPEN-ISSUES §6). Without one, an item that offers no `take` can't be taken, and a scene's instance may remove `take` (§9, §12). A flag would let a maker, not a scene, say so. The VRMX Engine's view (2026-12-22): it needs none. A maker who leaves out `take` already gets it: the engine offers nothing to press, and no other way leads from a scene into a closet. |
| **Q11** | ~~**Vehicles.**~~ | Written into the draft 2026-12-24, from the engine's text of 2026-11-19 ([`VRMXI-vehicle-proposal.md`](https://github.com/xocialize-code/vrmx-engine/blob/main/VRMXI-vehicle-proposal.md)): §2, §4, §8.4, §13, a schema, the checker's rows and fixtures. I30 is proposed for review. |
