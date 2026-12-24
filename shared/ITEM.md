# The item core

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in
[VRMX.md](../VRMX.md).

**Status:** draft 0.1 (2026-12-02). Written when the operator decided that VRMX-I is the general item, that a
VRMX-W is a VRMX-I with an equip section, and that both are written on one core (OPEN-ISSUES §6, V1–V3; VRMX-I
I20–I22, VRMX-W W30–W31). The core is what a version 1 `.vrmxw` and a version 1 `.vrmxi` already had in common. It
adds no requirement that a `.vrmxw` written to VRMX-W 0.17 didn't meet, so items already written keep reading. Where
this draft settles something the two drafts left apart, the operator accepted it the same day (§11, IC1–IC5).

## 0. One item, two extensions

An **item** is one thing that isn't a character: a door, a stool, a sword, a shirt, a hairstyle. Every item file is
written to this core. What else it carries decides its extension:

| File | `format` | Carries | Specified in |
|---|---|---|---|
| `.vrmxi` | `vrmxi` | the core, and optionally the **world sections**: bodies, colliders and sensors, joints, world keys of states, verbs, seats, spawn points | [VRMX-I](../vrmx-i/VRMX-I.md) |
| `.vrmxw` | `vrmxw` | the core and the **equip section**: base, slot, kind, rig, fit, attachment, the equip keys of states, the sets it brings. Optionally a **world form** that carries the world sections, so the same file can lie in a scene and go into a closet | [VRMX-W](../vrmx-w/VRMX-W.md) |

A section is a set of manifest keys, not a nested object: the equip section is `vrmxw.json`'s `base`, `slot`, `kind`,
`rig`, `fit` and the rest, at the top level, as VRMX-W 0.17 wrote them. A `.vrmxi` has none of those keys; a
`.vrmxw` has the required ones. `format` says which a reader has in hand.

## 1. Principles

1. **An item is data.** The file says what the item is, what it looks like and how it may behave. It holds no code.
   What it means in one app or game (a sword's damage, what a chest holds, a price) is that app's own data, linked by
   the item's `id` (§9).
2. **One item, one variant.** An item is a single look. It holds no alternative colours or styles, and nothing it
   is used by tints it. A red door and a blue door, a red bag and a black bag, are two items, each with its own
   `id` (VRMX-W W12).
3. **The manifest says, the model shows.** All item metadata is in the manifest. The model is a plain glTF that any
   viewer can open; the manifest refers to its parts by node name (§5).
4. **Keep what you don't know.** A reader ignores keys, sections, extensions and entries it doesn't know, and a
   writer keeps them, byte for byte, when it writes the item again or passes it on. What a draft has withdrawn is
   not unknown: the draft that withdraws it says what happens to it (VRMX-I §10).

## 2. Container

An item is a **ZIP archive** under VRMX-A §3.2: entries deflated or stored, UTF-8 names, no encryption, no zip64,
the manifest first, a SHA-256 for every entry.

```
<Name>.vrmxi | <Name>.vrmxw
├── vrmxi.json | vrmxw.json         the manifest (first entry, §3)
├── model.glb                       the item's model (§4)
├── thumbnail.png                   optional, for asset lists and closets
├── …                               what the item's profile adds, in its own order: a .vrmxw's clips
│                                   under animations/, then its world form, world.glb (VRMX-W §3)
└── extensions/
    └── <name>/…                    optional: files an extension needs (§9)
```

- **Identity.** An item is identified by its **`id`**, a UUID made when it is first saved and kept through every
  edit and every copy. Scenes, closets, outfits, animation sets, games and apps refer to an item by `id`.
- **Its shape** is identified by the SHA-256 of `model.glb`.
- **The file's own SHA-256** checks that a copy is intact. It changes only when the item is edited and saved again,
  never by being used, worn or placed: a closet and a scene hold the file exactly as it arrived.
- **Changing an item changes that item**: the same `id`, the next `revision`, a new model hash. To keep both
  versions, duplicate the item first, giving the copy a new `id`.
- **Repeatable.** Writers put entries in the order above with zeroed timestamps (VRMX-A §3.2) and no folder
  entries, so saving the same content twice gives the same bytes.
- **Untrusted input.** An item may come from a stranger. A reader applies VRMX-A §3.5 to it: entry names, sizes, a
  self-contained model, nothing run, links not followed, text shown as text.
- **File identity.** Each extension has its own MIME type and type identifier. A `.vrmxw` has them (VRMX-W §3,
  W29); a `.vrmxi` has none yet (OPEN-ISSUES §6, V4).

## 3. Manifest

These keys mean the same in `vrmxi.json` and `vrmxw.json`. Each profile adds its own (VRMX-I §4, VRMX-W §4).

| Field | Required | Meaning |
|---|---|---|
| `format`, `version` | yes | `"vrmxi"` or `"vrmxw"`, and that format's version, 1 |
| `id`, `revision`, `name` | yes | stable id (§2), save count from 1, display name |
| `created`, `generator` | no | when it was first saved, and what saved it |
| `type` | per profile | what the item is, from the profile's own list: VRMX-I §2 for a `.vrmxi`, VRMX-W §6 for a `.vrmxw`. Both lists accept `x-<vendor>.<name>` |
| `tags` | no | what the item means to games, scenes and animation sets (§6) |
| `model.file` | yes | the model entry, `model.glb` (§4) |
| `states` | no | the states the item can be in; the first is the default (§7) |
| `extensions` | no | data that must travel with the item (§9) |
| `meta` | yes | who made the item and what they allow, in VRM's own terms, and the maker's `version` of it (§8) |
| `listing` | no | where the item was obtained (§8) |
| `origin` | no | how the item was made and from what (§8) |
| `madeWith` | no | the models that generated the item and on what terms (§8) |
| `thumbnail` | no | the thumbnail entry |
| `files` | yes | every entry except the manifest: path, size, SHA-256 |

`type` is the one key whose values differ: the two profiles name different things. A `.vrmxw` that also has a world
form says what it is in the world with its own key (VRMX-W §5.6), so `type` never carries two vocabularies.

**Not in the manifest**, by design: what an item means in one game, what it is connected to in a scene, which
character wears or uses it. Those are the app's, the scene's and the character's, linked by `id` (§9).

## 4. The model (`model.glb`)

- A **glTF 2.0 binary** with no `VRMC_vrm` extension, so a VRM runtime treats it as a plain model and any glTF
  viewer can preview it.
- **Self-contained** (VRMX-A §3.5 Models): textures are PNG or JPEG, embedded; no outside URIs.
- **Extensions every item may use**, the ones a VRM 1.0 uses for its look:

  | Extension | For |
  |---|---|
  | `VRMC_materials_mtoon` | the toon look, kept exactly as authored |
  | `KHR_materials_unlit` | MToon's fallback, as in a VRM |
  | `KHR_texture_transform`, `KHR_materials_emissive_strength` | as in a VRM |

  A profile adds the ones it needs: `VRMC_springBone` for a worn item's swinging parts (VRMX-W §5),
  `KHR_physics_rigid_bodies` and `KHR_implicit_shapes` for the world sections (VRMX-I §5).
- **Morph targets** are named in `mesh.extras.targetNames`, as VRM names them, so states can set them by name.
- **The frame** is the profile's. A `.vrmxi`'s model is in its world frame: the origin on the floor under the item,
  front to +Z (VRMX-I §5). A `.vrmxw`'s model is in Spec's bind space, exactly where it sits on Spec (VRMX-W §5.1);
  its world form is a second model in the world frame (VRMX-W §5.6). Both are VRM 1.0's: metres, +Y up,
  right-handed.

Whether `extensionsRequired` may list anything outside these is the profile's rule: VRMX-I refuses a model that
requires another extension (VRMX-I §5); VRMX-W 0.17 said nothing, and doesn't yet.

## 5. Node names

- **The manifest names nodes by `name`**, never by index, wherever a section points at part of the model: a state's
  `show`, a joint's `body`, a verb's `reach`, a seat's point. Tools that rewrite a glTF renumber nodes but keep names
  (VRMX-W W24, VRMX-I I8).
- **Names are unique** within a model that any manifest key names nodes in. A model nothing names (a plain prop, a
  shirt without states) may repeat names, as VRMX-W 0.17 allowed.
- A writer that splits a mesh in two gives the new part a name of its own.
- **One exception, kept for the files already written:** a `.vrmxw`'s `rig.humanBones` maps humanoid bones to node
  indices (VRMX-W §4, §5.3). A writer that renumbers nodes rewrites that map.

## 6. Tags

`tags` is a list of `namespace:value` strings, each part matching `[a-z0-9][a-z0-9._-]*` (VRMX-A §8.3):
`weapon:sword`, `door:wood`, `hood:up`. They say what the item means to games, scenes and animation sets. An item's
tags plus its current state's tags are what the item means at that moment.

## 7. States

States let one item be in more than one condition: a door shut, open or locked; a hood up or down; a sword held or
stowed; a lamp off or on.

```json
"states": [
  { "name": "down", "tags": ["hood:down"], "show": ["Hood down"] },
  { "name": "up",   "tags": ["hood:up"],   "show": ["Hood up"] }
]
```

| Key | Meaning |
|---|---|
| `name` | the state's name, unique in the item |
| `tags` | added to the item's own `tags` while in this state |
| `show` | the node `name`s of the meshes shown in this state. A mesh listed in any state's `show` is visible only in the states that list it; a mesh listed in none is always visible |
| `morphs` | morph target name → weight, 0 to 1, set on the item's meshes in this state; a target a state doesn't name is at 0 |

A profile adds keys of its own:

| Keys | Profile | For |
|---|---|---|
| `bone`, `matrix` | equip (VRMX-W §8) | where a pinned item sits in this state |
| `joints`, `play`, `loop`, `sensors` | world (VRMX-I §7) | joint targets, the item's own animations, the sensors that are on |

- **One list.** An item has one `states` list. A state may carry both profiles' keys; each reader reads the keys of
  the profile it is using and keeps the rest. There are no world-only or wear-only states: every state of a
  `.vrmxw` is a way to wear it and a way it can lie in the world, and a closet lists them all (IC3).
- **The first state is the default**, for every reader: the state a scene loads the item in and the state a
  character first puts it on in. A `[held, stowed]` sword lying in a scene is in `held`: what that state shows and
  sets applies to its world form too, and its `bone` and `matrix` mean nothing there. A writer that wants an item to
  lie in the world differently from how it is first worn gives the world form its own look (VRMX-W §5.6).
- **States are steps.** There is no half-way state. A transition is a motion: the item's own animation, its joints
  moving, or the character's `equip`, `unequip` or `use` clip.
- **The current state is never the file's.** A scene records the state each instance starts in, a saved game the
  state it is in, a character the state each worn item is in. The item file is not changed by being used.
- **`show` and `morphs` name what is in the model being shown.** In a `.vrmxw` with a world form, a name that one of
  its two models lacks is ignored in that model (VRMX-W §5.6).

## 8. Licence and origin

An item states who made it and what they allow, as a VRM does (VRMX-W W11).

**`meta`** uses the field names and values of VRM 1.0's own metadata (VRMC_vrm `meta.md`):

| Field | Required | Meaning |
|---|---|---|
| `authors` | yes | who made the item |
| `licenseUrl` | yes | the licence it is under, such as the VRM Public License 1.0 |
| `version` | no | the maker's version of the item. Not `revision`, which counts saves |
| `copyrightInformation`, `contactInformation`, `references` | no | as in VRM |
| `commercialUsage`, `creditNotation`, `allowRedistribution`, `modification` | no | as in VRM, with VRM's defaults when absent: non-commercial, credit required, no redistribution, no modification |
| the four usage flags | no | as in VRM, default `false` |
| `otherLicenseUrl`, `thirdPartyLicenses` | no | as in VRM |

VRM's `name` is the manifest's own `name`. `avatarPermission` and `thumbnailImage` don't apply to an item.

**`listing`**: `url`, `marketplace` (its name) and `id` (the id that marketplace gave the listing). No price.

**`origin`**: how the item was made and from what. An item taken from another model carries that model's metadata as
its own `meta`.

| Key | Meaning |
|---|---|
| `made` | `authored`, `extracted`, `generated` or `imported` |
| `source` | what it was made from: a file name, a tool, a model |
| `sha256` | the source file's own SHA-256, as the person chose it (before any conversion) |

All are optional. A profile adds keys (VRMX-W §11: `fit`, `lift`, `headScale`, `converted`, `withHair`, `wardrobe`, `library`); writers may add keys of
their own, which readers keep.

**`madeWith`** records the models that generated the item and on what terms, as a voice's does (VRMX-A §9.2, D35):
one entry per model, with `model`, `version`, `license` (`spdx`, `commercialUse`, `termsUrl`, `notice`,
`attribution`), `seed`, `prompt` and `input` (the SHA-256 of an input picture, or `null`). Optional; written when a
generating model states its terms; kept when the item is edited; never a local path. A required `notice` or
`attribution` is shown wherever the item is credited (for every item, IC4).

- **Terms from two places** (VRMX-W W23). When a source states terms in two places, such as a VRM 0.x file and the
  listing it came from, the item carries the stricter value of each permission. A listing never widens the file's
  terms. A file that names no author takes the listing's publisher as `authors`.
- **Stated and carried, not enforced.** A writer never drops or weakens them. Whether to refuse an item on its terms
  is each app's responsibility, as it is with any VRM.

## 9. Extensions and app data

The format gives the item's shape, look, states and what its profile adds. Each app brings it to life (VRMX-W W8,
VRMX-I I17).

- **App data stays in the app, keyed by `id`**: damage, weight, rarity, price, what a chest holds, which key opens a
  door.
- **A copy keeps the `id`.** Two copies of one item file are the same item. An app that needs two swords or two
  doors with different histories keeps that in its own data, or in the scene per instance.

`extensions` is for the rare data that has to travel inside the item file:

- It is an object. Each key is an extension's name and each value is that extension's own data, with its own
  `version`.
- Names without a prefix are reserved for this specification. Anyone else uses `x-<vendor>.<name>`.
- Files an extension needs go under `extensions/<name>/` and are listed in `files`.
- A reader ignores extensions it doesn't know and keeps them, with their files, when it writes the item again or
  passes it on.
- Extension data is data, never code.

## 10. Checks

Every item passes these. Each profile adds its own rows (VRMX-I §13, VRMX-W §13).

| Check | Pass when |
|---|---|
| Container | it is a ZIP; the manifest is first; every entry is in `files` and its SHA-256 matches; it passes the rules for untrusted input (VRMX-A §3.5) |
| Manifest | every required key is present; `format` matches the extension; `version` is one the reader knows |
| Model | a GLB, glTF 2.0, self-contained, with no `VRMC_vrm` |
| Node names | every name the manifest gives is a node's; in a model the manifest names nodes in, node names are unique |
| Tags | each tag is `namespace:value`, each part matching `[a-z0-9][a-z0-9._-]*` |
| States | names are unique; each `show` name is a mesh node's; each `morphs` name is a morph target of the item |
| Licence | `meta` is present with `authors` and `licenseUrl`; every permission it gives is one of VRM's values |

## 11. Decisions

**Decided 2026-12-02, by the operator** (OPEN-ISSUES §6): VRMX-I is the general item (V1, I20); a VRMX-W is a VRMX-I
with an equip section (V2, I21, W30); both are written on one core, this document (V3, I22, W31).

**Decided 2026-12-02, by the operator**, accepting this draft's proposals (IC1–IC5). Each row keeps the alternative that was weighed.

| | Question | Outcome | Alternative weighed |
|---|---|---|---|
| **IC1** | What is in the core? | What both drafts already shared: container, identity, manifest basics, model basics, node names, tags, the four state keys, licence and origin, extensions and app data, and their checks (§2–§10). Nothing a version 1 `.vrmxw` lacked becomes required. | Lift more (the `extensionsRequired` rule, unconditional unique names) and raise the VRMX-W version. |
| **IC2** | Are sections nested objects? | No. A section is a set of top-level manifest keys, picked by `format`, as VRMX-W 0.17 and VRMX-I 0.2 wrote them (§0). | An `equip` object and a `world` object: cleaner, but every file already written would change. |
| **IC3** | One `states` list or one per profile? | One list; a state carries the keys of either profile or both; the first is the default for every reader (§7). The cost: no state can be world-only, so a closet lists a "lying open" state as a way to wear the item; a writer avoids world-only states and gives the world form its own look instead. | Separate `equipStates` and `worldStates`. |
| **IC4** | Does `madeWith` reach wearables? | Yes: it is a core key, so VRMX-W has it too. This settles VRMX-I Q6 and open issue G21 for every item (§8). | Keep it VRMX-I's until G21 is settled for wearables separately. |
| **IC5** | Unique node names: always, or only where named? | Only in a model the manifest names nodes in (§5), as VRMX-W W24 had it. For VRMX-I this loosens only a plain prop, which names no node. | Always, raising the VRMX-W version. |

Open questions about the core are in [OPEN-ISSUES §6](../OPEN-ISSUES.md#6-the-vrmx-family): its file identity (V4)
and the engine's name (V5).
