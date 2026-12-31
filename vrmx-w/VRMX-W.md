# VRMX-W — working base

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in [VRMX.md](../VRMX.md); rules shared by every item are in the [item core](../shared/ITEM.md). Brought over from the VRMXA specification at commit `bde6964` on 2026-12-02 with the formats renamed in prose, then rewritten on the item core the same day.

**Status:** draft 0.56 (2026-12-30). 0.56: a boot's shaft under trousers with no source is drawn close on the leg, so the trousers don't stand out over
it (§7; W57c; FITTING.md §5.8 rule 7). No file changes. 0.55 (2026-12-27): a garment may say how stiff its fabric is, `extras.vrmxaCloth` on its materials, for programs
that move cloth (§5; W61, accepted by the operator the same day). One optional entry; an item without it is as before. 0.54 (2026-12-25): an item may forbid pressing the hair under it, `fit.pressHair: false` (§7; W60; VRMX-A §5.2, D53).
One optional key; an item without it is as before. 0.53 (2026-12-24): what lies under a skirt or trousers with no source doesn't lie over the top that
hangs out over them, so boots over socks no longer come through (§7; W57b; FITTING.md §5.8 rule 7). No file changes. 0.52 (the same day): a corset, or a skirt sewn to one, is worn over a top by its `layer`, and is drawn
clear of it (§4, §7; W59, W59a; FITTING.md §5.8 rule 7). No new key and no file changes. 0.51 (the same day): what is pinned to the trunk and keeps no source, a backpack, lies against the
character's own body and over what is worn (§5.4, §7; W58; FITTING.md §5.7.1). No file changes. 0.50 (the same day): a garment with no source is drawn clear of the clothes under it that have one, and
a top hangs out over a skirt or trousers with no source (§7; W57, W57a; FITTING.md §5.8 rule 7). No file changes. 0.49 (the same day): an item may say which ready-made garment it is and which saved project it was
made from, `origin.wardrobe` and `origin.library` (§11; W56). Two optional keys, which a reader may leave alone. 0.48 (2026-12-23): a garment may say which figure it was made on, `fit.madeOn`, and a character with
that body wears it exactly as made; and in a character's model a garment that hangs between the legs no longer tears there
(§7, §15; W55, W55a to W55d; FITTING.md §5.6). One optional key; a reader that doesn't know it fits the item as before. 0.47 (2026-12-22): a robe or an apron made to swing keeps still over a dress or a skirt that does
not (W54, accepted by the operator and in force, the same day; FITTING.md §5.8 rule 8); no file changes. 0.46: W53 accepted by the operator and in force, the same day, with a top made to
go over a top added to what it covers; no file changes. 0.45 proposed that what is worn over a garment with no source is
built over that garment's mesh, in place of staying as it was made (§7; W53, W53a to W53e; FITTING.md §5.8 rule 7). 0.44 (2026-12-17): W52 accepted by the operator as written and in force, the same day; no file
changes (the values are a recipe's, FITTING.md §5.8). 0.43 proposed three optional outfit-recipe values for a robe, a front opening that
widens into a V, a skirt that starts lower, and a flare that goes behind (W52, for review, **not in force**); no file
changes. 0.42: W51 accepted by the operator as written and in force, the same day:
the types `innerTop`, `innerBottom` and `innerSuit` in the slot `inner` are in §6's table and in the schemas. 0.41 proposed three worn types for underwear and swimwear, `innerTop`,
`innerBottom` and `innerSuit`, in a slot of their own (§6; W51, for review, **not in force**; VRMX-A D51, the
operator's decision, and D51a to D51f); no file changes until it is read. 0.40: W49 and W50 accepted by the operator as written and in force; no file
changes. 0.39 proposed that a held item keeps how the hand closes on it: an optional
`fingers` in `attach` and in a state (W50); and that a staff is held at its middle (W49). Items made before are
unchanged. 0.38 proposed the pose and the direction a held item is made for (W49); no file
changes. 0.37: a band on both arms (a wristband, an arm cover) is placed as a pair, each
side on its own (W48a), the operator's choice the same day; a band on both legs with it, ours, the same rule. 0.36: W48 accepted by the operator as written and in force (FITTING.md §5.8
rule 10); no file changes beyond the recipe's optional `place`. 0.35 proposed a placement kept in an outfit recipe, so a garment placed on Spec
(moved, turned, sized or bent) is still built again for each body (W48, W48a to W48e). 0.34 (2026-12-14): two optional outfit-recipe values for knife pleats and a waistband
(W47), accepted by the operator 2026-12-14. 0.33 (2026-12-14). Proposed as **item format version 1**. 0.33: W46 accepted by the operator as
written and in force (VRMX-A D49, 0.51); no file changes. 0.32 proposed that a top made to be
worn over another top writes `layer: 1`, and that two tops are worn together when their layers differ (W46). 0.31 puts footwear, socks and the trousers
or leggings worn with them in an order, and builds footwear worn with such a leg garment, and the socks under it,
again on a reshaped body in place of following its bones (§7, W45, accepted 2026-12-14; FITTING.md §5.8 rule 9); no file
changes. 0.30 brings the worn type
`legwear`
into force (§6; W44, accepted by the operator as written; VRMX-A §7.2, D48a to D48e): an item may name the type and
its slot, and items made before are unchanged. 0.29 proposed it. 0.28 records that the operator accepted,
as written, the decisions W36 and W38 to W43, which the versions below proposed for review (§15); nothing in them
changes, and no file changes. 0.27 has a skirt, and a top whose
source says it is worn out, built over the worn items under them too (§7, W43, for review; FITTING.md §5.8 rule
7); no file changes. 0.26 notes that a tail that bends
along its length may be written as a `bodyAccessory` instead of a `tail` pin with a part that dangles (§6, W42,
for review); no file changes. 0.25 lets a worn item's own nodes
follow humanoid bones by `VRMC_node_constraint`, so a skirt's chains hang from both legs, and keeps the weight of a
bone under such a node (§5, §5.3, §5.5, §13, W41, for review; FITTING.md §5.8 rule 8): **a model may now carry that
extension**. 0.24 has an outer garment built over
the worn items under it too, and keeps an item as it was made while a worn garment with no source could lie under
it (§7, W40, for review; FITTING.md §5.8 rule 7); no file changes. 0.23 has what lies over other clothes
(such an accessory, and a pinned tail) built over the worn items under it where they are not the ones it was made
over (§7, W39, for review; FITTING.md §5.8 rule 7); no file changes. 0.22 has a body accessory worn over
other clothes built again from its source too, in place of following its bones (§7, W38, for review; FITTING.md §5.8
rule 6); no file changes. 0.21 lets an app that holds the tool an
item was made with build the item again on the character's body instead of Spec-fitting it (§7, W37; FITTING.md
§5.8); no file changes. 0.20 proposes `origin.withHair`, which
links a head accessory item to the hair it was made with (§11, W36, for review); no file changes. 0.19 has hair follow
the head's shape as well as its size (§7, W35); no file changes. 0.18 rewrites the draft on the item
core: a VRMX-W is a VRMX-I with an equip section (W30, W31, decided by the operator). What the core says is cited, not
repeated, and a VRMX-W may now carry a world form so it can lie in a scene and be taken (§5.6, §12.2; W32). A
`.vrmxw` written to 0.17 is still a valid version 1 item. Details are expected to change as VRMX Studio and VRMXA
Avatar Studio are developed.
**Builds on:** [`shared/ITEM.md`](../shared/ITEM.md) (the item core), [`vrmx-i/VRMX-I.md`](../vrmx-i/VRMX-I.md)
(the world sections a world form carries), `vrmx-w/OUTLINE.md` (the outline), `shared/FITTING.md` (Spec-fit), the
two tools that already write item files (VRM Developer's `extractItems.js` and item-studio's `edits.js`), and
`vrmx-a/VRMX-A.md` §7, which this fills in. The `reference/` folder is working material and is not part of this
repository.

A `.vrmxw` file is one wearable: a top, a pair of shoes, a hairstyle, a sword. An app has fitted it
to the base model **Spec**, and the file records that relationship so the item can be adjusted to
any character varied from Spec.

A `.vrmxw` is **not a VRM** and is not attached to one directly. A VRMX-A-compliant app adds it to a
character's `.vrmxa`, fits it to the character's body and writes it into the character's
`avatar.vrm`.

**A VRMX-W is a VRMX-I with an equip section** (W30). Every item is written to the [item
core](../shared/ITEM.md); a `.vrmxw` adds how a character equips it: its base, slot, kind, rig, fit,
attachment, the equip keys of its states and the motions it brings. It may also carry a world form, a
second model with VRMX-I's world sections, so the same sword lies on a counter, is taken, and goes into
the closet as it is (§5.6).

**Every item in a character's closet is a `.vrmxw`**, never a bare model (W10, decided 2026-11-14).
A `.vrmxw` is always based on Spec, and everything about that relationship is inside it. The
optional fine-tuning of an item on one particular body is not: it belongs to that character and is
stored in the character's `.vrmxa` (§7.2).

**Decided 2026-11-13** (§15): a ZIP container (W1), one metadata document (W2), item states for
pinned and skinned items (W3, W9), items may carry animations that transfer to the character, fit
coordinates computed not stored (W4), no covered-region map in version 1 (W5), no pruning
requirement (W6), shoe lift (W7), and no game profile in the format: apps keep their own data,
linked by id (W8). Closet items are always `.vrmxw`; what an item holds is its relationship to Spec,
and its fine-tuning on a body is the character's (W10). Every item carries a VRM-style licence
block and may say where it was obtained (W11). An item is one variant; another colour is another
item (W12). An item names the humanoid type of its base, `species` (W13). On 2026-12-02 the
operator decided that a VRMX-W is a VRMX-I with an equip section, on one item core (W30, W31). How
this draft carries that out was accepted the same day (W32–W34). Open: a scene-only flag (§15).

---

## 1. Principles

1. **The app fits; the item remembers.** VRMXA Avatar Studio fits an item to `spec.vrm`. The item records
   which Spec, how it is attached and which fit rule applies. That is enough to adjust it to any
   body made from Spec.
2. **An item carries only what it transfers, and its world form.** Everything in a `.vrmxw` has a
   defined place it goes to in a `.vrmxa` (§12), except its world form, which stays in the item
   file and is ignored while it is worn (§5.6). An item is always based on Spec, and what it holds is
   internal to that relationship. Nothing about a particular character is stored in the item.
3. **An item knows how it is equipped**: its slot, the bone it follows, and the states it can be in.
4. **The format gives the basics; apps bring them to life.** An item is a shape, how it is worn and
   the motions that go with it. What it means in one app or game (damage, weight, rarity, price) is
   that app's own data, linked by the item's `id` (§10). An item found in a game can add itself to
   the character that picks it up (`CLOSET.md` §5.1; §12.2).
5. **Built on the item core.** The container, identity, manifest basics, model basics, node names,
   tags, states, licence and origin are the [item core](../shared/ITEM.md)'s, shared with VRMX-I.
   This draft adds what is about equipping and fitting.

## 2. What exists today

Two tools write item files, and they don't agree. I extracted Elena's items with VRM Developer's
code and read item-studio's export code to compare:

| | VRM Developer (`extractItems.js`) | item-studio (`reference/web/src/edits.js`) |
|---|---|---|
| File | a bare GLB named `.vrmxw` | a bare GLB |
| How it writes | edits the glTF JSON and binary directly | three.js `GLTFExporter` |
| Toon materials (MToon) | **kept** as they were | **lost**: written as plain unlit materials |
| Spring bones (skirts, hair) | **kept** (`VRMC_springBone`) | not found in the written file or in `vrmMerge.js` |
| Metadata | `asset.extras.rig` and `asset.extras.provenance` | `asset.extras.itemStudio` (`source`, `licence`) |
| Slot, type, fit rule | not in the file | not in the file |

## 3. Container

A `.vrmxw` is the item core's container ([item core §2](../shared/ITEM.md#2-container)): a ZIP under
VRMX-A §3.2, the manifest first, a SHA-256 for every entry, identity by `id`, one variant per item
(W12), changing an item changes that item, repeatable bytes, untrusted input. It adds clips and a world
form:

```
ShortSword.vrmxw
├── vrmxw.json                      manifest (first entry)
├── model.glb                       the item, fitted to Spec (§5); never changed by wearing
├── thumbnail.png                   optional, for closet lists
├── animations/
│   └── <sha12>.vrma                optional: clips the item brings (§9)
├── world.glb                       optional: the item lying in the world, with its colliders (§5.6)
└── extensions/
    └── <name>/…                    optional: files an extension needs (§10)
```

- **Never changed by being worn.** The file's own SHA-256 changes only when the item itself is
  edited and saved again: a closet holds the item file exactly as it arrived, world form included
  (item core §2).
- **A red bag and a black bag** are two items (W12). Recolouring the red bag black is an edit: the
  same `id`, the next `revision`, a new model hash. To keep both, duplicate the item first.
- **Repeatable.** Writers put entries in the order above, with zeroed timestamps and no folder
  entries (item core §2). An item without a world form is ordered exactly as 0.17 ordered it.
- **Telling old from new.** A version 1 item starts with the ZIP signature `PK`. The bare GLB
  items written today start with `glTF`; readers still accept them (§14).

**File identity** (W29). As for a `.vrmxa` (VRMX-A §3.6):

| File | MIME type | Uniform Type Identifier | Conforms to | Extension |
|---|---|---|---|---|
| `.vrmxw` | `application/vnd.xocialize.vrmxw+zip` | `com.xocialize.vrmxw` | `public.zip-archive` | `vrmxw` |
| `.vrm` (an item brought in from one) | `model/gltf-binary` | `org.vrm-consortium.vrm`, declared as an imported type | `org.khronos.glb`, `public.data` | `vrm` |

The MIME type is in the `vnd.` tree with the `+zip` suffix (RFC 6838 §4.2.8), to be registered with IANA
once the format leaves draft and used as if registered until then.

## 4. Manifest (`vrmxw.json`)

All item metadata is here and nowhere else. `model.glb` needs no metadata of its own. One thing about a
material is kept with it: how stiff its fabric is (§5). The keys every
item has are the item core's ([item core §3](../shared/ITEM.md#3-manifest)); this section adds the
equip section and the world form.

A skinned item:

```json
{
  "format": "vrmxw",
  "version": 1,
  "id": "5d0c9a1e-…",
  "revision": 1,
  "name": "Linen shirt",
  "created": "2026-11-13T15:38:00.000Z",
  "generator": "VRMXA Avatar Studio 0.1",
  "slot": "tops",
  "type": "top",
  "kind": "worn",
  "layer": 0,
  "tags": [],
  "base": { "name": "Spec", "species": "human", "sha256": "81dadc422ad70bd4cd72f724258afad70f35685ca5c3c7162c7d432bc424c253" },
  "model": { "file": "model.glb" },
  "rig": { "humanBones": { "hips": 1, "spine": 2, "chest": 3, "leftUpperArm": 21 } },
  "fit": { "method": "spec-fit", "class": "top", "ease": "fitted", "hemAnchor": "body" },
  "attach": null,
  "states": [],
  "animations": null,
  "extensions": {},
  "meta": { "version": "1.0", "authors": ["Xocialize"], "copyrightInformation": "© 2026 Xocialize LLC",
            "licenseUrl": "https://vrm.dev/licenses/1.0/", "commercialUsage": "corporation",
            "creditNotation": "required", "allowRedistribution": true,
            "modification": "allowModificationRedistribution" },
  "listing": { "url": "https://example.com/items/linen-shirt", "marketplace": "Example Market", "id": "LS-00417" },
  "origin": { "made": "extracted", "source": "Elena.vrm" },
  "thumbnail": null,
  "files": [
    { "path": "model.glb", "size": 7821756, "sha256": "…" }
  ]
}
```

A pinned item with two states and its own animations:

```json
{
  "format": "vrmxw",
  "version": 1,
  "id": "c41f77b2-…",
  "revision": 3,
  "name": "Short sword",
  "created": "2026-11-13T15:38:00.000Z",
  "generator": "VRMXA Avatar Studio 0.1",
  "slot": "accessory",
  "type": "handR",
  "kind": "pin",
  "layer": 0,
  "tags": ["weapon:sword"],
  "base": { "name": "Spec", "species": "human", "sha256": "81dadc422ad70bd4cd72f724258afad70f35685ca5c3c7162c7d432bc424c253" },
  "model": { "file": "model.glb" },
  "rig": { "humanBones": { "rightHand": 42, "upperChest": 4 } },
  "fit": { "method": "pin" },
  "attach": { "bone": "rightHand" },
  "states": [
    { "name": "held", "bone": "rightHand", "tags": ["held:sword"] },
    { "name": "stowed", "bone": "upperChest", "tags": ["stowed:sword"],
      "matrix": [1, 0, 0, 0,  0, 1, 0, 0,  0, 0, 1, 0,  0, 0.12, -0.14, 1] }
  ],
  "animations": {
    "clips": [
      { "sha256": "c2d9…", "file": "animations/c2d93a6610fe.vrma", "name": "Idle, sword ready",
        "duration": 4.0, "loops": true, "rootMotion": "inPlace", "speed": null,
        "tracks": ["humanoid"], "source": "made in VRMXA Avatar Studio", "licence": null },
      { "sha256": "a81b…", "file": "animations/a81b22c0f4e9.vrma", "name": "Slash",
        "duration": 0.9, "loops": false, "rootMotion": "inPlace", "speed": null,
        "tracks": ["humanoid"], "source": "made in VRMXA Avatar Studio", "licence": null }
    ],
    "sets": [
      { "name": "Sword", "priority": 10, "requires": ["held:sword"],
        "slots": { "idle": [ { "clip": "c2d9…" } ], "use": [ { "clip": "a81b…" } ] } }
    ]
  },
  "extensions": {},
  "meta": { "version": "2.1", "authors": ["Xocialize"], "licenseUrl": "https://vrm.dev/licenses/1.0/" },
  "listing": null,
  "origin": { "made": "generated", "source": "TRELLIS" },
  "thumbnail": "thumbnail.png",
  "files": [
    { "path": "model.glb", "size": 412388, "sha256": "…" },
    { "path": "thumbnail.png", "size": 18204, "sha256": "…" },
    { "path": "animations/c2d93a6610fe.vrma", "size": 40112, "sha256": "c2d9…" },
    { "path": "animations/a81b22c0f4e9.vrma", "size": 22930, "sha256": "a81b…" }
  ]
}
```

The core's keys (`format`, `version`, `id`, `revision`, `name`, `created`, `generator`, `tags`,
`model`, `states`, `extensions`, `meta`, `listing`, `origin`, `madeWith`, `thumbnail`, `files`) are as
the item core gives them; `format` is `"vrmxw"` and `version` the item format version, 1. `tags`
here are mostly what the item means to animation sets (§9). `madeWith` is new to this draft with the
core (W33). The **equip section**:

| Field | Required | Meaning |
|---|---|---|
| `slot` | yes | where it is worn (§6) |
| `type` | yes | what it is (§6); decides the defaults for everything below |
| `kind` | yes | `worn` or `pin` (§5.2) |
| `layer` | no (0) | inner items are fitted first; an outer item clears the inner one; equal layers are fitted in slot order (FITTING.md §5.5). 1 or more in `tops` or `bottoms`: made to be worn over a top, as a cardigan is, a corset, or a skirt sewn to a corset (W46, W59) |
| `base` | yes | the base it is fitted to, by name and SHA-256, and that base's humanoid type, `species` (absent: `human`). An item is for characters of that species (VRMX-A §5.1) |
| `rig.humanBones` | yes | humanoid bone name → node index in `model.glb` |
| `fit` | yes | the item's fit rule: how it is to be adjusted to a body (§7); shoes add `lift` (§7.1); any item may add `hideSkin: false` or `pressHair: false` (§7) |
| `attach` | `pin` only | `bone`, the bone it follows; optionally `fingers`, how the hand closes on it (§8, §8.2) |
| `states` | no | the core's state keys, plus `bone` and `matrix` (§8), and VRMX-I's world keys when the item has a world form (§5.6) |
| `animations` | no | clips and sets the item brings to a character (§9) |
| `origin` | no | the core's keys, plus how an item brought in was brought onto Spec (§11) |

The **world form**, all optional (§5.6):

| Field | Required | Meaning |
|---|---|---|
| `world` | no | `file`: the world model entry, `world.glb`; `type`: what the item is in a world, from VRMX-I §2 (absent: `pickup`) |
| `joints`, `verbs`, `seat`, `spawn` | no, and only with `world` | VRMX-I's world sections (VRMX-I §6, §8), naming nodes of `world.glb` |

A reader ignores keys it doesn't know and keeps them when it writes the item again.

## 5. The model (`model.glb`)

The item core's model rules apply ([item core §4](../shared/ITEM.md#4-the-model-modelglb), §5): a
self-contained glTF 2.0 binary with no `VRMC_vrm`, so a VRM runtime treats it as a plain model and any
glTF viewer can preview it; embedded PNG or JPEG textures; morph targets named in
`mesh.extras.targetNames`. A `.vrmxw` adds:

- Extensions it may use, the same ones a VRM 1.0 may use: the core's, `VRMC_springBone` and
  `VRMC_node_constraint`:

  | Extension | For |
  |---|---|
  | `VRMC_materials_mtoon` | the toon look, kept exactly as authored |
  | `KHR_materials_unlit` | MToon's fallback, as in a VRM |
  | `VRMC_springBone` (and its `extended_collider` and `limit` extensions) | parts that swing |
  | `VRMC_node_constraint` | the item's own nodes that follow humanoid bones (§5.5, W41) |
  | `KHR_texture_transform`, `KHR_materials_emissive_strength` | as in a VRM |

- **How stiff a garment's fabric is** (W61). A material of a worn item may carry `extras.vrmxaCloth`:
  `stiffness`, from 0, which falls like the lightest silk, to 1, which stands like leather. It is for programs
  that move cloth; the look doesn't depend on it. It is copied into the character with the material. Absent, a
  program takes 0.47, a middling cotton.

  ```json
  "extras": { "vrmxaCloth": { "stiffness": 0.79 } }
  ```

  The scale is set by these fabrics, not by a measurement on real cloth:

  | Stiffness | Fabric |
  |---|---|
  | 0.05 | light silk |
  | 0.17 | cotton jersey |
  | 0.30 | light cotton |
  | 0.48 | linen |
  | 0.64 | woven wool |
  | 0.79 | denim |
  | 0.98 | leather |

- No physics extensions. Colliders and sensors are the world form's (§5.6).
- Textures: Elena's top is 7.8 MB, of which 7.1 MB is 35 textures.

### 5.1 Frame

Spec's bind space: the VRM 1.0 T-pose, +Y up, facing +Z, metres, feet on Y = 0 (FITTING.md, A3 and
A4). An item sits in the file exactly where it sits on Spec, at Spec's own height: a donor's shoe
lift is taken out when the item is brought in (§7.1).

### 5.2 Two kinds of item

| `kind` | What | Follows the body by |
|---|---|---|
| `worn` | clothes and hair, skinned | its skin weights |
| `pin` | rigid accessories: hats, glasses, held props | being a child of one humanoid bone |

### 5.3 Rules for `worn` items

1. Every mesh has a skin. Its joints are either **humanoid bones** or the item's **own bones**
   (spring chains, and bones under a node that follows humanoid bones, §5.5), which descend from a
   humanoid bone.
2. `rig.humanBones` maps each humanoid bone name the item uses to its node index in `model.glb`.
   Readers match bones through this map, never through node names.
3. Weights on any other bone (a donor's helper bones) are moved to the nearest humanoid ancestor
   by the writer. `extractItems.js` already does this. That includes VRoid's bust bones
   (`J_Sec_*_Bust`): fitted by bones, a top then doesn't follow Bust Size, and a fuller bust shows
   through it. Spec-fit reshapes the garment to the body at rest, and in the character's model a fitted
   garment takes the body's weights under it, bust bones included (FITTING.md §5.6, §9).
   A body bone stays a helper bone even when the donor makes it a spring joint, as VRoid does with
   the bust: it is folded in like any other, never carried as the item's own chain, since a chain
   of the garment's own would sway apart from the body under it (W21). A garment's own chains
   (a skirt, ribbons, sleeves) are kept. So is the weight of a bone that hangs from a node with a
   constraint to a humanoid bone (§5.5): it moves otherwise than its humanoid ancestor does, so
   folding it in would move the cloth (W41).
4. For humanoid joints, the inverse bind matrices are **Spec's**. This is what "fitted to Spec"
   means, and it makes wearing the item on Spec a no-op (§13, "No change on Spec").
5. At most 4 influences per vertex (`JOINTS_0` / `WEIGHTS_0`).
6. The model carries the skeleton nodes it needs. It may carry more (today's files carry the whole
   tree: 347 nodes for Elena's top); writers should prune, readers ignore what the skins don't use.

### 5.4 Rules for `pin` items

1. The item's nodes are children of the node that `rig.humanBones[attach.bone]` names, with the
   local transform that places them on Spec. This is what item-studio's `pinToBone` does.
2. No skin to humanoid bones. The item follows the bone, including the bone's size when the Body or
   Face page changes it. One pinned to the trunk is first laid against the character's own body (§7, W58).
3. A dangling part (earring, tail, charm) is one spring chain under the pinned node. Its meshes may
   be skinned to that chain's own bones only, since a chain moves only geometry skinned to it (W16).

### 5.5 Parts that swing

- Springs are `VRMC_springBone` 1.0 at the model's root. Joints are the item's own bones.
- The item carries the colliders its springs need, on humanoid bones. At wear time each collider
  moves to the character's matching bone and each chain's root is re-seated under its humanoid
  ancestor (`wearAnchor.js`).
- A node is a joint of one spring only, and a spring's joints descend from one another in order
  (VRMC_springBone's own rules).
- A writer may add spring chains to an item that has none (the four steps' Movement step, §14):
  each is a chain of the item's own bones and descends from one humanoid bone (W25).
- **A node that follows humanoid bones** (W41). One of the item's own nodes may carry a
  `VRMC_node_constraint` (VRM 1.0) whose source is a humanoid bone in `rig.humanBones`. It descends
  from a humanoid bone as a chain does, and it is never a humanoid bone itself: those constraints
  are the character's. What hangs from it (a chain's root, a bone that carries cloth) then moves
  with more than one bone of the body.
  - *What it is for.* A skirt's cloth lies on both legs. A chain hung from the hips alone leaves
    them when the character sits: on the reference skirt, seated, 35.4 % of the covered skin came
    through the cloth (up to 162 mm), against 0.27 % for the same skirt carried by the legs' own
    weights. With each chain's root under two nodes, one turned by a rotation constraint to the left
    upper leg and one to the right, by shares that add to 1 round the body, it is 0.27 % again, and
    the chain still swings.
  - *At wear time* the node is re-seated with its chain, and its source becomes the character's
    matching bone. Where the source's joint is the place the node stands (a node that turns with a
    leg about the leg's joint), it goes on standing at that joint on a reshaped body
    (FITTING.md §5.8 rule 8).
  - *A reader runs them.* Constraints are resolved before the springs in each step, as VRM 1.0
    runtimes do. An app that carries the chains into a character's model without their constraints
    gets the chains hung from the hips: the failure above. What an app that cannot run constraints
    should do with such an item is not settled here (open with W41).

### 5.6 The world form (`world.glb`)

Decided 2026-12-02 (W32). A `.vrmxw` may carry a second model, **`world.glb`**, which is the item lying
in a world: a sword on a counter, a folded shirt on a shelf, a hat on a peg. With it, the item reads in
a scene as a VRMX-I does, and a character can take it into the closet as it is (§12.2; VRMX-I §9).

```json
"world": { "file": "world.glb", "type": "pickup" },
"verbs": [ { "verb": "take", "prompt": "Take", "reach": "Reach", "to": "held" } ]
```

- **`world.glb` follows VRMX-I §5 exactly**: the world frame (origin on the surface it rests on, front
  to +Z), `KHR_physics_rigid_bodies` and `KHR_implicit_shapes` for bodies, colliders and sensors,
  unique node names, the item's own glTF animations. It names no humanoid bone and has no skin to one.
- **`world.type`** is what the item is in a world, from VRMX-I §2; absent, `pickup`. The top-level
  `type` stays the equip type (§6), so neither key carries two vocabularies.
- **The world sections** (`joints`, `verbs`, `seat`, `spawn`, and the states' `joints`, `play`,
  `loop` and `sensors`) are VRMX-I's, at the top level of `vrmxw.json`, and name nodes of `world.glb`.
  An item without `world` has none of them.
- **`take`** on a `.vrmxw` adds the item to the taking character's closet; its `to` names the state
  the item is put on in (VRMX-I §8, §9).
- **States are one list** (item core §7). The default state is the one a scene shows the item in and
  the one it is first put on in. A state's `show` and `morphs` apply to whichever model is in use; a
  name one of the two models lacks is ignored in that model. `bone` and `matrix` mean nothing in the
  world.
- **Separate from wearing.** `model.glb` stays in Spec's bind space and carries no physics. When the
  item is worn, `world.glb` and the world sections are ignored: they are not merged into the
  character's `avatar.vrm` and not copied into the closet document (§12). They stay in the item file,
  so a sword copied back out of a closet lies in the world as it did before it was taken.
- **Both kinds.** A pinned item's world form is usually its own nodes at rest; a worn item's is a
  model of its own (a shirt folded, not in a T-pose). A writer may make either from `model.glb`.
- **Size.** A world form is a second model, so textures it shares with `model.glb` are stored twice.
  That is what draft 0.2 of VRMX-I paid too, when a pickup wrapped a whole `.vrmxw`.
- **Adding one is an edit** (item core §2): the same `id`, the next `revision`. Done by anyone but the
  maker, it takes the maker's `modification` permission.
- **Without a world form** a `.vrmxw` is not placed in a world by this specification; an app may
  place it in its own way.

## 6. Slots and types

`slot` says where an item is worn and what it replaces. `type` says what it is, which sets its
defaults. The types are item-studio's 19 (`wearable.js`, `WEAR_TYPES`), `bodyAccessory` (W18), `legwear` (W44), and
`innerTop`, `innerBottom` and `innerSuit` (W51):

| `type` | `slot` | `kind` | Bone | Swings | Default fit |
|---|---|---|---|---|---|
| `top` | `tops` | worn | | | spec-fit, class `top`, `fitted` |
| `pants` | `bottoms` | worn | | | spec-fit, class `bottom`, `fitted` |
| `skirt` | `bottoms` | worn | | skirt chains | spec-fit, class `skirt`, `relaxed` |
| `dress` | `onepiece` | worn | | skirt chains | spec-fit, class `dress`, `relaxed` below the waist |
| `coat` | `outer` | worn | | skirt chains | spec-fit, class `top`, `relaxed`, hem `absolute` below the hip |
| `legwear` | `legwear` | worn | | | spec-fit, class `bottom`, `fitted` |
| `innerTop` | `inner` | worn | | | spec-fit, class `top`, `fitted` |
| `innerBottom` | `inner` | worn | | | spec-fit, class `bottom`, `fitted` |
| `innerSuit` | `inner` | worn | | | spec-fit, class `dress`, `fitted` throughout |
| `socks` | `socks` | worn | | | bones |
| `shoes` | `shoes` | worn | | | bones, with `lift` |
| `gloves` | `gloves` | worn | | | bones |
| `hair` | `hair` | worn | | hair chains | head |
| `hat`, `glasses` | `accessory` | pin | `head` | | pin |
| `earrings` | `accessory` | pin | `head` | dangle | pin |
| `necklace`, `back` | `accessory` | pin | `upperChest` | | pin |
| `belt` | `accessory` | pin | `hips` | | pin |
| `tail`, `charm` | `accessory` | pin | `hips` | dangle | pin |
| `handR`, `handL` | `accessory` | pin | `rightHand`, `leftHand` | | pin |
| `bodyAccessory` | `accessory` | worn | | its own chains | bones |

`bodyAccessory` is an accessory that bends with the body: cat ears with spring chains, a ribbon
over several bones, a choker that bends with the neck. It is skinned like any worn item (§5.3).

**A tail that bends along its length** (W42, 2026-12-10). A `tail` is a pin on the hips, and a
pin may carry a part that dangles (§5.4 rule 3). A tail that bends all along may be written as a
`bodyAccessory` instead: worn, skinned to the hips at its root and to one chain of its own bones (§5.5). Both
are valid, and nothing in a file changes. vrmx-core writes the second for a tail made with swing, because a
worn item that keeps its source is built again on the character's own body and over what is worn, its bones
with it (§7, W39), and a rigid tail stays the pin. What is lost: the type no longer says `tail`.

**What is held (W49, accepted 2026-12-16).** A `handR` or `handL` item is made for Spec's rest pose, the arms straight
out to the sides. Its long axis points **forward (+Z), out of the fist**, lying against the palm; what was its front faces
up. A sword, a wand or a tool is held near its lower end. A **staff** is held at its middle, and is long enough that,
stood upright in the hand with the arm lowered, its lower end is at the ground: about 1.65 m on Spec. It is written
pointing forward like the rest; standing it up is for the motion that carries it (§9). Lowering an arm turns the item
about its long axis, so it points forward with the arm down as well. An item meant to be held another way (a lantern that hangs, a book) is written as it is held, in the same pose.
A reader changes nothing: it places the item as it is authored (§8).

Slot rules are VRMX-A's (§7.2): one item per slot except `accessory`; `onepiece` replaces `tops`
and `bottoms`; an item in `legwear` and an item of type `pants` take each other's place; in `inner` an
`innerTop` and an `innerBottom` are worn together, under everything else; `outer` goes over everything.

**Legwear (W44).** What is worn on the legs under a skirt or a dress (leggings, tights, shorts made to be worn
under) is written as the type `legwear`, in the slot of the same name, whatever its cut, and is fitted as `pants`
are. A character wears it under a skirt and under a `onepiece`, and not with trousers (VRMX-A §7.2, D48a to D48e).
Nothing else in an item changes. A garment written before as `pants` in `bottoms` stays valid and stays what it is
(D48e); made again from its source, it is `legwear`.

**Underwear and swimwear (W51, accepted 2026-12-17).** The operator decided on 2026-12-17 that underwear and
swimwear are one kind of clothing, made alike, with the look saying which (VRMX-A D51), and accepted how it is
written the same day: three worn types in a slot of their own, `inner` (the table above; VRMX-A §7.2, D51a to D51f).
A top and a bottom are worn together; a suit is worn alone in the slot. Everything else a character wears goes over
them. Nothing in the item says whether it is underwear or swimwear, and nothing else in an item changes.

**Other types** (W15). A vendor may add a type as `x-<vendor>.<name>`, as slots and species have
`x-` names. It names a `slot` from the table and a `kind`, and takes that slot's defaults: a
reader that doesn't know the type treats it as an item of its slot. Types that stick are promoted
into the table.

## 7. Fit

`fit.method` names the rule an app uses to move the item from Spec onto a character's body:

| `method` | Used by | Rule | State |
|---|---|---|---|
| `spec-fit` | tops, bottoms, one-pieces, coats, legwear, underwear and swimwear | FITTING.md §5: keep each point's place around the body and its distance from the skin | built (FITTING.md 0.3) |
| `bones` | socks, shoes, gloves, body accessories; until Spec-fit, any garment brought in (§14) | follow the bones' positions and size (`wearAnchor.js`) | built |
| `head` | hair | anchored to the head bone; follows its size **and its shape** (W35, below). Brought in from a head of another size, it is first scaled to Spec's head (below) | built |
| `pin` | accessories | child of one bone | built |

For `spec-fit`, four more keys (FITTING.md §6), the last optional:

| Key | Values | Meaning |
|---|---|---|
| `class` | `top`, `bottom`, `skirt`, `dress` | which stations the item spans |
| `ease` | `fitted`, `relaxed` | keep the same distance from the skin, or let it grow with the girth |
| `hemAnchor` | `body`, `absolute` | hems follow the body's own landmarks, or stay a fixed distance |
| `madeOn` | an object of body values (EDITS.md §4), `{}` for Spec herself | optional: the figure the garment was made on (W55) |

- **Worn on the figure it was made on** (W55). A garment may be cut and sewn on a body other than Spec's: on Spec-F,
  Spec-M, or any body the sliders reach. The item is still Spec's: each vertex is carried back to Spec by the inverse
  of its own blended skinning, and `madeOn` names the body values it was made on. Where a character's body has just
  those values (every other value 0, each within 0.000001), the item's own weights carry it out to exactly what was made, so
  Spec-fit moves nothing and the item keeps its own weights. On any other body it is fitted as before. A character that
  sets the item's rule by hand (`fitting.rule`, VRMX-A §7.5) has it fitted too. Measured on a shirt over a skirt, both
  sewn on Spec-F and worn on Spec-F: fitted from Spec they came out up to 34 mm from where they were sewn, and 4 % of the
  skirt under the shirt came through it; with `madeOn` they are where they were sewn, and none does.
- **Hair from a head of another size** (W26). What a donor's head carries is moved from the donor's
  head centre to Spec's and scaled by the ratio of the heads' sizes (mean radius over mean radius),
  so short hair doesn't sink into a larger head or float off a smaller one. The bones are not
  scaled and keep Spec's bind matrices. The item records the ratio as `origin.headScale` (§11).
- **Hair on a reshaped head** (W35). Where the character's head differs from Spec's (Face Shape, EDITS.md
  §3.5), the hair moves with the skin: every point of it, its own joints (the spring chains) and the colliders
  its springs use, along its direction from the head's centre by the same ratio of the new head to Spec's that
  moves the face and the head part of the body mesh. So it keeps the gap to the scalp it had on Spec. A joint
  keeps its rotation and scale; the skin's inverse bind matrices are written again so the moved points are where
  the skin puts them at rest; a collider's radius scales with the head around it. It is done in the character's
  `avatar.vrm` and in the app's live view alike, never in the item. Without it, measured on two hairstyles over 13
  head edits, up to 63 % of the hair within 10 mm of the scalp went under the skin, by up to 16 mm; with it, under
  1 %. (The same ratio can be measured from a head scan rather than read from the edits, for a head not made
  from Spec; that is not yet part of this draft.) The person's own fine-tuning (VRMX-A §7.5) applies after it.
- **Built again from its source** (W37; FITTING.md §5.8). An item that keeps the editable source it was made from
  (§10), when the app holds the same version of the tool that made it, may be built again from that source on the
  character's body, in place of its `fit.method`. The source must build the item's own model on Spec, vertex for
  vertex, and on another body it must build the same vertices, triangles and UVs, so the item's textures and the
  character's fine-tuning still apply. Anything else (another version, a model the source doesn't build, a reader
  without the tool) takes the item's `fit.method` as written. Garments from VRMX Studio's outfit builder are the
  first case: their recipe is kept under `extensions/x-xocialize.outfit-recipe/`. Measured on a T-shirt under a
  skirt at Slender +1 and Waist Size −1, Spec-fit put 14.6 % of the shirt under the skirt through it; built again,
  none. A body accessory worn over other clothes (an apron, a tie, a bow, a belt) is built again the same way in
  place of `bones` (W38; FITTING.md §5.8 rule 6): the cloth under it is fitted to the body, and carried by its bones
  it sinks into that cloth (a bow on a top: 74 of its 259 vertices at Bust Size +1, none built again). Where it
  cannot be built again it follows its bones as written. Such an accessory, and a pinned item whose source lies over
  clothes (a tail), clears only the clothes it was built over; worn with others it is built over the worn items
  under it, each as its own source builds it, on Spec's body too (W39; FITTING.md §5.8 rule 7): a tail made alone had 94 of the
  145 vertices past its root under another outfit's skirt, and none built over it. An outer garment (a jacket, a
  coat, a robe) is built over the worn items under it the same way (W40): a jacket made over a T-shirt had 212 of
  its 2006 vertices inside another outfit's sweatshirt, and built over it is the jacket made with that sweatshirt.
  Footwear lies over socks, and trousers or leggings that reach it lie over it or are tucked into it as loose as each
  is, or over it where the outfit recipe's optional `legTuck` says `out` (`in` is taken only where they fit inside);
  socks lie under trousers and leggings, over tights listed before them, and under a leg garment worn over the
  footwear (W45, accepted by the operator 2026-12-14; FITTING.md §5.8 rule 9). Each is built over what it lies over, on Spec's body too. On
  a reshaped body a shoe or a boot worn with such a leg garment is built again in place of `bones`, and so are the
  socks under it: carried by its bones a boot came through closer trousers at the calf on a taller body, and built in
  the order it lies as on Spec. Its `fit.lift` is unchanged.
  While a worn garment that keeps no source could lie under such an item, an outer garment, an accessory, a skirt or
  a top made to go over a top is built over that garment's mesh as fitted (W53), and a top over a skirt or trousers
  that keep no source is built out over them, and what is on the legs under such a skirt or trousers doesn't count as over
  that top (W57a, W57b); a tail stays as it was made (W40). The other way round, a garment
  that keeps no source is moved clear of the clothes under it that keep theirs (W57), and a boot's shaft that such
  trousers hide is drawn close on the leg first (W57c). One in `tops` or `bottoms` with a
  `layer` of 1 or more, a corset or a skirt sewn to one, lies over a top, a skirt, trousers and a dress as well, and a top
  does not hang out over it (W59).
- **What is pinned to the trunk** (W58; FITTING.md §5.7.1): an item of kind `pin` whose `attach.bone` is `hips`, `spine`,
  `chest`, `upperChest` or `neck`, and which keeps no source, is drawn against the character's own body and over the clothes
  worn, and follows its bone from there. Its bone alone would carry it as it lay on Spec: a backpack's straps went 19 mm into
  the shoulders of Spec-F and 23 mm into Spec-M's. Not where the character switched the automatic fit off (VRMX-A §7.5
  `auto`), and not an item with a part that hangs on bones of its own (§5.4 rule 3). The person's fine-tuning applies after it.
  A skirt is built over the top worn into it, and a top whose source says it is worn out over the skirt or the
  trousers under it, the same way (W43): a top and a skirt made apart are then the two made together.
- **The model is never changed.** `model.glb` always holds the Spec-fitted shape, and the item's
  fit rule is its own. Neither is altered by any character.
- **Fit coordinates are computed, not stored** (W4): on first wear, then cached by the app.
- **Hiding the skin under the item** (W29). An app that writes a character's `avatar.vrm` may hide the
  skin under worn items (VRMX-A §5.2). It computes what an item covers from the item as fitted, at each
  write; an item never carries a coverage mask, since what it covers depends on the body, its state and
  what is worn with it. An item may say **`fit.hideSkin: false`** to forbid hiding under it: a sheer
  fabric whose material isn't marked see-through, or a costume meant to show the body's shape. Absent,
  or `true`, the app decides.
- **Pressing the hair under a hat** (W60). An app that writes a character's `avatar.vrm` may press the hair down under what closes
  over the head (VRMX-A §5.2). An item may say **`fit.pressHair: false`** to forbid it: one that hair is meant to come through, or
  a thing worn high over the hair that only looks like a hat. Absent, or `true`, the app decides.
- Shoes and socks move to `spec-fit` when FITTING.md is extended to the feet (its §1 lists this as
  a later extension).

### 7.1 Shoes raise the body

VRoid lifts the whole figure by the height of the sole. The three sample avatars are built on the
VRoid figure the first Spec was. Measured against it, they have exactly its skeleton, moved
straight up:

| Avatar | Every bone is higher than the first Spec's by |
|---|---|
| Elena | 31.3 mm |
| Smoke | 20.4 mm |
| Twist | 14.7 mm |

So an item taken from a dressed avatar carries that lift, and the rule is:

- **Every item is stored without lift**, at Spec's height. On import the donor's lift is
  subtracted: the item's positions and its own bones move straight down by that amount, and its
  shape doesn't change.
- **Measuring a donor's lift** (W19), when the donor isn't simply the first Spec moved up: the lift
  is the height of the donor's foot bones above where a body of its leg length has them,
  `footY − SpecFootY × (donor leg ÷ Spec leg)`, averaged over the feet and toes. A donor without
  heels measures 0. Elena measures 31.3 mm, the amount in the table above.
- **Shoes record their lift**: `fit.lift`, in metres, the height the shoes raise the wearer; 0 when
  they add none. Other items never have it. A reader may refuse a lift over 0.3 m.
- **When shoes are worn, the app raises the character by `fit.lift`**, so the soles rest on Y = 0.
  It is written into `avatar.vrm`.

### 7.2 What is the item's, and what is the character's

| | Where | What |
|---|---|---|
| The item's relationship to Spec | **in the `.vrmxw`** | the Spec-fitted model, the base it names, its rig, its fit rule (method, class, ease, hem anchor, lift), its attachment and states |
| Fine-tuning on one body | **in the character's `.vrmxa`** | optional settings for how this item sits on this character: whether the automatic fit is on, overrides of the fit rule, and the hand adjustments of Outfit > Fit |

- The fine-tuning is specific to one character's body, so it travels with that character. It is
  the `fitting` block of the item's entry in the character's closet document (VRMX-A §7.5).
- The item file is the same in every closet. The same item can be tuned differently on different
  characters, and giving it away takes none of the tuning with it.

## 8. Attachment and states

`attach.bone` is the humanoid bone a pinned item follows, placed as authored in the node tree.

**States** let one item be worn in more than one way: a sword held or stowed on the back, a hood up
or down, a jacket open or closed, glasses on the nose or pushed up. Both kinds of item can have
them (W3, W9). They are the item core's states ([item core §7](../shared/ITEM.md#7-states)), with
`bone` and `matrix` added for pinned items; an item with a world form may add VRMX-I's world keys
(§5.6).

```json
"states": [
  { "name": "down", "tags": ["hood:down"], "show": ["Hood down"] },
  { "name": "up",   "tags": ["hood:up"],   "show": ["Hood up"] }
]
```

| Key | For | Meaning |
|---|---|---|
| `name`, `tags` | all | as the item core (§7): unique name; tags added while in this state |
| `bone` | pinned | the bone it follows in this state |
| `matrix` | pinned | the local transform, under that bone, of each of the item's nodes directly under its attach bone: 16 numbers, column-major as in glTF. Absent: they keep their authored local transforms under the state's bone |
| `fingers` | pinned | how the hand closes on it in this state (§8.2) |
| `show`, `morphs` | all | as the item core (§7): the meshes shown in this state; morph target weights |

- The first state is the default, for wearing and for the world form alike (item core §7). An item
  with no `states` has one way of being worn.
- **`show`.** A mesh listed in any state's `show` is visible only in the states that list it. A
  mesh listed in none is always visible. So a hooded jacket is one body mesh, always shown, plus a
  hood-up mesh and a hood-down mesh.
- **Meshes are named, not numbered** (W24; item core §5). In an item with states, every node's `name`
  is unique within the model, and `show` lists names. Tools that rewrite a glTF renumber its nodes without
  knowing about `show`, but they keep names. A writer that splits a mesh in two gives the new part
  a name of its own. A reader meeting an older item whose `show` holds node indices maps them to
  those nodes' names and says so; it doesn't refuse the item.
- **`morphs`.** For a change that is the same mesh reshaped (a zip opened, sleeves pushed up), the
  state sets morph targets by name (`mesh.extras.targetNames`, as VRM names them). A target a state
  doesn't name is at 0.
- The character records which state each worn item is in, and an outfit records the state it puts
  each of its items in (VRMX-A §7.3, §7.4).
- The equipped state that picks animation sets is the item's tags plus its current state's tags.
  So "sword drawn" and "hood up" can each play different motions.

### 8.1 What is feasible, and what it costs

| | |
|---|---|
| **Works now** | Placement states for pinned items, and `show` for both kinds. Each is a choice of what to attach or which meshes to include; every mesh is fitted by the item's one fit rule. |
| **Works with care** | `morphs`. glTF carries morph targets, and wearing an item by its bones leaves them intact. Spec-fit moves vertices, so it must move each morph target's offsets with them, as the body's own fitting already does (EDITS.md §4). That step isn't built for items. |
| **Parts must be separate meshes** | `show` works per mesh. Today's extractor writes a top as one mesh of seven parts, so a writer has to split out the parts that change. |
| **States are steps** | There is no half-way. A transition is a motion, played from the `equip`, `unequip` or `use` slots. |
| **Size** | A `show` state adds the geometry of its own meshes. A `morphs` state adds only offsets. |
| **Changing state needs an app that can fit** | `avatar.vrm` holds the current state only: the meshes shown, with their morphs applied. A plain VRM viewer would otherwise draw every state at once. So switching state, like applying an outfit, takes a closet-compliant app (`CLOSET.md`). |
| **Swinging parts** | A spring chain that belongs to a hidden mesh is left out with it. |

### 8.2 The hand on a held item

*Accepted 2026-12-16 (W50).* A held item may say how the hand closes on it, so the grip comes and goes with the item
and works under any animation. It is optional; without it the fingers are the animation's, as before.

```json
"attach": { "bone": "rightHand",
            "fingers": { "rightIndexProximal": [0, 0, 0.46175, 0.88701],
                         "rightIndexIntermediate": [0, 0, 0.53730, 0.84339] } }
```

- **`fingers`** maps VRM 1.0 finger and thumb bones, of either hand, to a rotation: a unit quaternion
  `[x, y, z, w]`, the bone's turn from the T-pose relative to its parent bone, in the model's own axes (+Y up, +Z the
  way the character faces). It is the rotation a VRM runtime's normalized bones take, so it does not depend on how a
  body's own bones are turned. For the right hand a positive turn about Z closes a finger.
- **In a state.** A state may carry its own `fingers`. A state without them uses `attach.fingers` while it keeps the
  item on `attach.bone`; a state that moves the item to another bone (a sword stowed on the back) has none.
- **A reader** that poses the character sets the named bones to these rotations after its animation has been applied,
  while the item is worn in that state. Bones not named stay the animation's. A clip from a set the item brings itself
  (§9) wins over them for the fingers it moves, so a trigger can be pulled. When two worn items name the same bone, the
  one later in `worn.items` wins. A reader that does not know `fingers` shows the item in an open hand.
- **`avatar.vrm` is not posed.** It stays in its rest pose; the grip is read from the item.
- **A writer** works the grip out on Spec, where the item is made. It is general: it is not worked out again for a
  body whose hands were reshaped, and a motion made for the item may refine it.

## 9. Animations an item brings

An item may carry the motions that go with it, so a character that picks up a sword also gets how
to hold and swing it.

- `animations.clips` and `animations.sets` have the same fields as a character's
  `animations.json` (VRMX-A §8.4). Clips are `.vrma` files under `animations/`.
- **Every set an item brings must require at least one of the item's own tags** (from `tags` or a
  state's `tags`). An item's motions play only while it is equipped, and an item can never replace
  a character's default set: a set an item brings has no `default`.
- Sets have no `id` in the item. The character gives each one an id when it is transferred (§12).
- Clips are retargeted like any `.vrma`, so they play on every character built from Spec.

## 10. What apps add

The format defines no game profile (W8, decided). It provides the basics: the item's shape, how
it is worn, its states and its motions. Each app brings items to life in its own way. App data and
`extensions` are as the item core ([item core §9](../shared/ITEM.md#9-extensions-and-app-data)):
what an item means in one app (damage, weight, rarity, price, durability) is kept in that app's own
data, keyed by the item's stable `id`; a copy keeps the id; extensions are named, kept by readers that
don't know them, and data, never code. The character is linked the same way, by the `id` in its
`vrmxa.json` (VRMX-A §10.2). A wearable adds:

- **Extension data stays in the item.** It is not copied into the character, and it is kept, with
  its files, when the item is transferred.
- **An item may keep the editable source it was made from** in an extension (W14). The model in
  the item is always the finished thing, so a reader that does not know the extension loses
  nothing. Hair made from locks is the first case: its lock document is kept under
  `extensions/x-xocialize.hair-locks/`, with every default written out and the version of the
  code that wrote it. A rebuild from the source matches the model to within rounding, not byte
  for byte, so an app whose code is of another version keeps the stored model until the person
  edits it.

## 11. Licence and origin

An item states who made it and what they allow, as a VRM does (W11). `meta`, `listing`, `origin`'s
`made`, `source` and `sha256`, `madeWith`, terms from two places (W23) and "stated and carried, not
enforced" are the item core's ([item core §8](../shared/ITEM.md#8-licence-and-origin)). An item taken
from another model carries that model's metadata as its own `meta`.

`origin` adds what is about bringing an item onto Spec:

| Key | Meaning |
|---|---|
| `fit` | how it was brought onto Spec: `spec-fit`, `bones` or `four-steps`. An item brought on by its `bones` is valid; a Spec-fit app may fit it again from its source (W20) |
| `lift` | the donor's shoe lift taken out, in metres (§7.1) |
| `headScale` | hair only: the ratio of Spec's head size to the donor's, applied when it was brought in (§7) |
| `converted` | `true` when the source was a VRM 0.x, converted to 1.0 on a copy first |
| `withHair` | an accessory pinned to the head that was made with a hairstyle: the `id` of that hair item (W36). An editor that changes the hair can then change this item with it, and a closet that changes hair can take it off with the old one |
| `wardrobe` | which of an app's ready-made garments the item is, by the name that app has for it: `"socks/knee"` (W56) |
| `library` | the saved project the item was made from: `{ "project", "made" }`, the project's `id` and a short print of what the garment was there (W56) |

`wardrobe` and `library` let an app show an item as the ready-made or saved garment it came from, and make it again
instead of keeping it. They say where it came from, not what it is now: an app that lets a person change the item says
so in the closet entry's `source` (VRMX-A §7.4), or drops the key. When only `made` differs from the project's print, the
project was changed since. Neither is a path or the name of a person's folder.

All are optional; writers may add keys of their own, which readers keep (§4) (W17).

- Clips carry their own `source` and `licence`.
- When items are merged, `avatar.vrm` keeps the character's own metadata and carries the pieces'
  makers and terms with it (VRMX-A §5.3).

## 12. Transfer into a character

What each part of an item becomes in a `.vrmxa`:

| In the item | In the character |
|---|---|
| the `.vrmxw` file | `closet/items/<slot>-<id>.vrmxw`, copied unchanged and stored uncompressed (hair: `appearance/hair/hair-<id>.vrmxw`). A closet item is always a `.vrmxw` |
| `id`, `name`, `slot`, `type`, `kind`, `layer`, `tags`, `base`, `states` (names, bones and tags only), `meta`, `listing`, `origin` | one entry in `closet.json` → `items`, copied so the closet can be listed without opening items |
| `attach` | the entry's `bone`: `attach.bone`, or `null` for a worn item (VRMX-A §7.4) |
| nothing | the entry's optional `fitting` block starts empty: the character's own fine-tuning (VRMX-A §7.5) |
| `thumbnail` | `closet/thumbs/<id>.png`, named in the entry's `thumbnail` |
| the file the person added it from | the entry's `source`, a file name, shown only (VRMX-A §7.4). The file's hash is the item's `origin.sha256`; an app's own record of an import stays outside the character (W22) |
| `animations.clips` | `animations/clips/<sha12>.vrma` and `animations.json` → `clips`, each marked `"from": "<item id>"` |
| `animations.sets` | `animations.json` → `sets`, each given an `id` and marked `"from": "<item id>"` |
| `extensions` | not copied; read from the item file |
| `model.glb`, `rig`, `fit` | not copied; read from the item file when the item is fitted |
| `world`, `world.glb` and the world sections (§5.6) | not copied, and never merged into `avatar.vrm`; they stay in the item file, which the closet keeps byte for byte |
| `madeWith` | not copied; read from the item file (the closet document is unchanged) |

### 12.1 The steps

Adding an item, putting it on, taking it off, changing its state, removing it and copying it out
are the **closet protocol**, in `CLOSET.md`. Its central rule: any app may add an item to a closet,
and changing what a character wears takes an app that implements the fitting code.

**This applies to game engines too, which is not typical of them.** An item a character finds and
equips in a game is fitted like any closet item. It becomes part of the character's closet and
travels with the character. What the item can do in that game (its damage, say) does not: that is
the game's own data (§10).

### 12.2 Taken from the world

Decided 2026-12-02 (W32; VRMX-I §9, I24). A `.vrmxw` with a world form that lies in a scene is taken
with its `take` verb. The engine adds the item file, byte for byte, to the taking character's closet
(`CLOSET.md` §5.1), then puts it on in the state the verb's `to` names (§5.2), or adds it as a spare
when it can't fit (`CLOSET.md` §6). An item with the same `id` already in the closet follows
`CLOSET.md` §5.11. The scene removes the instance. Nothing else is copied or unwrapped: the file in the
closet is the file that lay in the world.

## 13. Checks

A file is a valid VRMX-W when it passes the item core's checks
([item core §10](../shared/ITEM.md#10-checks)): container, manifest, model, node names, tags, the
core's state keys, licence. A `.vrmxw` adds:

| Check | Pass when |
|---|---|
| Manifest | `format` is `vrmxw`; every equip key marked required in §4 is present |
| Model | `model.glb` uses only §5's extensions and carries no physics extension |
| Fabric | a material's `extras.vrmxaCloth`, when present, has a `stiffness` from 0 to 1 (§5). A warning: the item can be worn all the same |
| Base | `base.sha256` is a published base, and `base.species` is that base's |
| Rig | every name in `rig.humanBones` is a VRM 1.0 humanoid bone and every index is a node in the model |
| Worn | every mesh has a skin; every weighted joint is a mapped humanoid bone or descends from one |
| Pin | the item's nodes are under the node of `attach.bone`; no mesh is skinned to a humanoid bone, and a skinned mesh's joints are all bones of one of the item's own spring chains (§5.4) |
| States | each `bone` is in `rig.humanBones` |
| Fingers | `fingers`, in `attach` or a state of a pinned item, names only finger and thumb bones, each with a unit quaternion (to within 1e-3); the bones are the character's, and need not be in `rig.humanBones` |
| **No change on Spec** | worn on unedited Spec, no vertex moves more than 1e-6 m (FITTING.md §8). A reader without the fitting code checks the file instead: every humanoid joint's inverse bind matrix is Spec's to within 1e-5, and it says which check it ran |
| Springs | VRMC_springBone's own rules hold (§5.5) |
| Constraints | each `VRMC_node_constraint` is on one of the item's own nodes, never on a humanoid bone; it has one of `rotation`, `roll` or `aim`, whose `source` is a humanoid bone in `rig.humanBones` and whose `weight`, when given, is from 0 to 1 (§5.5). A warning when the node does not descend from a humanoid bone |
| Type | `type` is one of §6's, or an `x-<vendor>.<name>` that names a slot of §6 |
| Animations | every clip file exists; every set requires at least one of the item's tags |
| World form | only with `world`: `world.file` is an entry; `world.glb` passes VRMX-I's Model, Shapes, Bodies and node-name checks; `world.type`, when present, is a VRMX-I type; the world sections pass VRMX-I's Joints, States, Verbs and Seat, spawn rows against `world.glb`; each `show` and `morphs` name is in `model.glb` or `world.glb`. Without `world`, no world section is present |

**The checker.** `tools/check` runs the rows above: the VRMX-W checker (`lib/check.js`, which the
reference library mirrors, unchanged) and then the World form and `model.glb` rows
(`lib/vrmxi.js`, codes `vrmxw.world`, `vrmxw.model`, and VRMX-I's codes for what is in `world.glb`).
`schemas/vrmxw.schema.json` describes `world`, `madeWith` and the world sections. The `.vrmxw` fixtures
in `fixtures/` are unchanged and pass both drafts; the world form's are in `fixtures-vrmxi/`, since the
reference library regenerates `fixtures/` and doesn't know world forms yet.

**Tried on real files.** I ran the model checks on Elena's top, shoes and hair (as extracted by
VRM Developer), except the vertex test:

| Check | Top | Shoes | Hair |
|---|---|---|---|
| Model, rig (54 bones mapped) | pass | pass | pass |
| Every mesh skinned, every weighted joint humanoid or its descendant | pass (22 humanoid, 56 own) | pass (6 humanoid) | pass (5 humanoid, 50 own) |
| Springs: one spring per node, joints are own bones, colliders on humanoid bones | pass (32 springs) | none | pass (21 springs) |
| Humanoid joints bound where the first Spec binds them | off by 31.3 mm | off by 31.3 mm | off by 31.3 mm |

Against the first Spec, the only failure is the shoe lift of §7.1, the same amount on every bone.
Against the gender-neutral Spec adopted since, 36 of Elena's 54 bones also differ once the lift is
removed, by up to 5.0 mm (the arms, carried outward by the broader shoulders). So items taken
from these avatars meet §5 after two steps: take out the lift, then move the item onto Spec
(FITTING.md §7).

## 14. Bringing things in

| What arrives | Path |
|---|---|
| A version 1 `.vrmxw` (starts with `PK`) | use as is |
| A bare GLB from VRM Developer (`asset.extras.rig` + `provenance`) | read `rig` as `rig`, `provenance.sourceMeta` as `meta` and `origin`; guess `slot` and `type` from material names; ask the person to confirm; take out the shoe lift; pack as version 1 |
| A bare GLB from item-studio (`asset.extras.itemStudio`) | read `licence` as `meta` and `source` as `origin`; take `type` from the closet record; pack as version 1 |
| A dressed avatar (`.vrm`) | split into items (`extractItems.js`); take out its shoe lift and record it on the shoes (§7.1); then, if its body isn't Spec, the next row |
| A garment fitted to another body | measure that body, move the garment onto Spec (FITTING.md §7), pack as Spec-fitted. Until Spec-fit exists, move each bone onto Spec's and record `origin.fit: "bones"` (§11): the item is valid but keeps the donor's girth (W20) |
| A plain model (`.glb`, a TRELLIS mesh, a bought prop) | item-studio's four steps (`wearable.js`): Type, Place, Bind, Movement; pack as version 1. Movement may add spring chains (§5.5) |
| A `.vrmxi` to be worn or held | a new `.vrmxw` made from it with the four steps, with a new `id`; its model, colliders, sensors and verbs may become the new item's world form (§5.6). The `.vrmxi` stays as it was |
| A VRMX-I draft 0.2 pickup with an embedded `wearable.vrmxw` | the wearable, given a world form from the pickup (VRMX-I §10, I25) |

A fit that an older character recorded for an item in `edits.json` → `items` is moved into that
item's `fitting` in the character's closet document (`EDITS.md` §7).

## 15. Decisions

**Decided 2026-11-13**

| | Decision | Outcome |
|---|---|---|
| **W1** | One GLB or a ZIP? | **A ZIP** (§3), so an item can grow: animations now, more later. |
| **W2** | One metadata block? | Yes. With a ZIP it is the manifest, `vrmxw.json`; the old `asset.extras` blocks are read only when importing (§14). |
| **W3** | Item states? | Yes (§8). |
| **W9** | States for skinned items too (a hood up or down)? | Yes: a state can choose which meshes are shown and set morph targets, besides where a pinned item sits (§8). What is feasible now and what needs more work is in §8.1. |
| | Animations in items? | Yes: an item may carry clips and sets that transfer to the character (§9, §12). An item holds only what it needs to transfer. |
| **W4** | Store fit coordinates? | No: compute and cache. Adjust during app development if needed. |
| **W5** | Should an item say which body regions it covers, so skin under it can be hidden? | Not in version 1. To be refined once items are in use. |
| **W6** | Require pruning and texture caps? | No: recommended only. |
| **W7** | Shoe lift? | Yes (§7.1). |
| **W10** | What form do closet items take? | Always `.vrmxw` (decided 2026-11-14). An item is always based on Spec and what it holds is internal to that relationship. Optional fine-tuning of the item on a body is stored in the character's `.vrmxa`, since it is specific to that character (§7.2). Items are identified by `id` (§3). |
| **W11** | What licence does an item carry? | A `meta` block in VRM's own terms, required, with the maker's `version`; and an optional `listing` showing where it was obtained (URL, marketplace, listing id; no price). Stated and carried; enforcing it is left to apps (decided 2026-11-14, §11). |
| **W13** | Humanoid types other than human? | An item names the `species` of the base it is fitted to (decided 2026-11-14). `human` is the only value now. An item is for characters of its species; what differs per species is future work (VRMX-A §5.1, D24). |
| **W12** | Can an item hold variants, such as colours? | No (decided 2026-11-14, closing open issue G8). One variant exists at a time. An item can be changed, red to black, and stays the same item; it doesn't carry the other variant. A second colour is a second item (§3). |
| **W8** | A game profile? | None in the format. Apps link to items and characters by `id` and keep what they add in their own data (§10). The format provides a basic persona, a body and equipment; each app brings the character to life in its own way. An item equipped in a game is still fitted like any closet item and becomes part of the closet (§12.1). |
| **W14** | Where does an item keep the editable source it was made from, such as the locks of a hairstyle? | **Inside the item, as an extension** (decided 2026-11-16; §10). The model stays the finished item. The source is the app's own data under a vendor name for now (`x-xocialize.hair-locks`); if its format is specified later it takes a name of this specification's. This closes the placement part of open issue G22. |
| **W15** | May vendors add item types? | Yes (decided 2026-11-16): `x-<vendor>.<name>`, naming a slot of §6 and taking its defaults. A reader that doesn't know the type treats the item as one of its slot (§6). |
| **W16** | Can a pinned item's dangling part be skinned? | Yes, to its own spring bones only (decided 2026-11-16). "No skin" means no skin to humanoid bones: a spring chain moves only geometry skinned to it (§5.4). |
| **W17** | What does `origin` say about an item brought in? | `sha256` of the source as chosen, `fit` (how it was brought onto Spec), `lift` and `converted`, all optional (decided 2026-11-16, §11). |
| **W18** | A type for an accessory that bends with the body? | `bodyAccessory`: slot `accessory`, worn, fitted by `bones` (decided 2026-11-16, §6). |
| **W19** | How is a donor's shoe lift measured? | The foot bones' height above where a body of the donor's leg length has them, averaged over feet and toes (decided 2026-11-16, §7.1). |
| **W20** | Is a garment brought onto Spec by its bones "fitted to Spec"? | Yes, valid, and it says so in `origin.fit: "bones"`; a Spec-fit app may fit it again from its source (decided 2026-11-16, §11, §14). |
| **W21** | A donor's body bone that is a spring joint (VRoid's bust)? | Folded into its humanoid ancestor like any helper bone, never carried as the item's own chain (decided 2026-11-16, §5.3). |
| **W22** | Where does a record of an import live? | Not in the character. A closet entry's `source` stays a file name; the item's `origin.sha256` identifies the file (decided 2026-11-16, §12). |
| **W23** | A file's terms against its listing's? | The stricter value of each permission; a listing never widens the file's terms (decided 2026-11-16, §11). |
| **W24** | How does a state name its meshes? | By node `name`, unique within an item that has states; older items' indices are mapped to names on reading (decided 2026-11-16, §8). |
| **W25** | What spring chains may a writer invent? | Chains of the item's own bones, each descending from one humanoid bone (decided 2026-11-16, §5.5). |
| **W26** | Hair brought in from a head of another size? | Moved centre to centre and scaled by the ratio of the heads' sizes; the bones keep Spec's bind matrices; the ratio is recorded as `origin.headScale` (decided 2026-11-16, §7). |
| **W27** | Does a Spec-fitted garment keep its own weights in the character's model? | The item keeps them. In `avatar.vrm` a Spec-fitted garment may take the weights of the fitted body's skin under it, bust bones included (whole within 3 cm, blended to 8 cm, its own beyond), except vertices on its own spring bones, so it follows the body in any pose (decided 2026-11-17, §5.3 rule 3; FITTING.md 0.4 §5.6). |
| **W28** | Details found by writing the schemas and fixtures | `revision` counts saves from 1 (§4). Shoes record their lift, 0 when they add none, and a reader may refuse one over 0.3 m (§7.1). A pinned item's `attach.bone` becomes the closet entry's `bone`, `null` for a worn item (§12). A set an item brings has no `default` (§9). Decided 2026-11-18 (SPEC-QUESTIONS #75, #80, #81, #84). |
| **W29** | How an item file is identified, and whether an item says what it covers | A `.vrmxw` has the MIME type `application/vnd.xocialize.vrmxw+zip` and the type identifier `com.xocialize.vrmxw` (§3; VRMX-A §3.6). An app computes what an item covers each time it writes a character; an item may only forbid hiding the skin under it, `fit.hideSkin: false` (§7). Decided 2026-11-18 (SPEC-QUESTIONS #86, #99). |

**Decided 2026-12-02, by the operator** (OPEN-ISSUES §6). Written into this draft in 0.18; the schema, the
checker and the fixtures follow 0.18 (§13).

| | Decision | Outcome |
|---|---|---|
| **W30** | What is a VRMX-W? | **A VRMX-I with an equip section** (VRMX-I I20, I21): base, slot, kind, fit, attachment, equip states and the sets it brings. Clothes, hair, shoes, hats and held things are all VRMX-W. It may carry VRMX-I's world sections too, so one file lies in a scene and goes into a closet (V2). |
| **W31** | How is it written? | **On one item core** shared with VRMX-I; this draft keeps what is about equipping and fitting. The extension stays `.vrmxw`, and existing items keep reading (V3). |

**Decided 2026-12-02, by the operator**, accepting how 0.18 carries out W30 and W31 (W32–W34). Each row keeps the alternative that was weighed.

| | Question | Outcome | Alternative weighed |
|---|---|---|---|
| **W32** | How does one file serve both the closet and a scene, when the closet needs Spec's bind space and the world needs a floor origin and colliders? | **A second model**, `world.glb`, in VRMX-I's world frame with its physics, named by `world.file`; the world sections at the top level name its nodes; `world.type` (default `pickup`) says what it is in the world, so `type` keeps its equip meaning. `model.glb` never carries physics, wearing never reads the world form, and it is not merged into `avatar.vrm` (§5.6, §12, §12.2). Works for worn items too: a shirt is shown folded, not in a T-pose. | One model and a `rest` matrix placing a pinned item's own nodes in the world: no second model, but worn items get no world form, and physics would sit in the model that is merged into the character. |
| **W33** | What does the item core change for files already written? | Nothing: a 0.17 `.vrmxw` is a valid version 1 item. The core adds `madeWith` (item core IC4) as an optional key; unique node names stay conditional (item core IC5); VRMX-I's `extensionsRequired` rule is not applied to `model.glb` (§5). One check is new, that `model.glb` carries no physics extension (§13 Model), which 0.17's list of extensions already implied. The other way round, a 0.17 reader accepts a 0.18 file: `vrmxw.schema.json` allows unknown top-level and state keys, and the inventory rule (VRMX-A §3.5) asks only that `world.glb` be listed in `files`; it ignores the world form. | Apply VRMX-I's stricter rules and raise the version to 2. |
| **W34** | Where does the state an item is put on in when taken live? | In the `take` verb's `to` (§5.6; VRMX-I I24). | A `takeState` key in `world`. |

**Decided 2026-12-05, by the operator**, from VRMX Studio Web's Avatar Editor (its spike 1, `vrmx-studio`
`Docs/plans/AVATAR-EDITOR-SPIKE-1-HAIR-FIT.md`): the drafts follow what VRMX Studio and VRMX Studio Web need.

| | Question | Outcome | Alternative weighed |
|---|---|---|---|
| **W35** | Does hair follow the head's shape, or only its size? | **Its shape too.** The `head` method moves the hair, its chains and its colliders by the ratio the head shape moves the skin by (§7), in `avatar.vrm` and the live view; the person's fine-tuning is applied after, in the character's editor. | Only the head bone's size, as before, leaving the person to fix each hairstyle by hand on a reshaped head. |

**Proposed for review 2026-12-06, and accepted by the operator as written 2026-12-12**, from VRMX Studio Web's Avatar
Editor (phase 1 step 6): the operator decided
that accessories come with the hair, those on locks inside the hair item and those on the head in an accessory item of
their own, worn and changed with the hair. The draft proposes how that pair is recorded.

| | Question | Decided | Not taken |
|---|---|---|---|
| **W36** | How does a closet know which accessory item goes with a hair? | **`origin.withHair` on the accessory item**: the hair item's `id` (§11). The closet entry copies `origin`, so a closet reads the pair without opening either file; an accessory made apart from any hair has no key and is worn on its own | A list of accessory ids on the hair item, which would have to be written again each time an accessory changed |

**Decided 2026-12-08** by the operator ("build it"), from VRMX Studio's outfit plan (slice 8, clipping measured):
garments that keep their recipe are built again on the character's body. How it is written, as built in vrmx-core, is
proposed, for review: cutting on Spec and growing on the body, writing nothing new into the item (no `fit.method`
value), and the fallback rules (another version, a model the source doesn't build, another mesh on the body).
W38 to W43 in the same table were each proposed for review and were accepted by the operator as written on
2026-12-12; W37's details, named in this paragraph, are still proposed.

| | Question | Decided (the details proposed) | Alternative |
|---|---|---|---|
| **W37** | How does an item made from a source fit a body Spec-fit fits poorly? | **Built again from its source** (§7, FITTING.md §5.8), cut as on Spec and grown on the body, when the app holds the same version of the tool and the source builds the item's own model on Spec; otherwise `fit.method` as written. Nothing is added to the item: the source it already keeps (§10, W14) is enough | A new `fit.method` value naming the source, which a reader without the tool could not honour, and which would have to be written into every such item |
| **W38** | How does an accessory worn over other clothes fit a changed body? Its bones do not move as the fitted cloth under it does (proposed for review; accepted by the operator as written, 2026-12-12) | **Built again from its source** as W37's garments are (§7, FITTING.md §5.8 rule 6), when it keeps one and the app holds the tool; otherwise `bones` as written, never Spec-fit. Not when the character switched its automatic fit off or adjusted it by hand; a pinned item never is. Nothing is added to the item | Spec-fit for accessories (it knows a garment only as a model, and has no class for a tie or a belt); a wider gap from the cloth, which shows on Spec |
| **W39** | An accessory or a tail clears the clothes it was made over. What when it is worn with another outfit's? (proposed for review; accepted by the operator as written, 2026-12-12) | **Built over the worn items under it**, each as its own source builds it on that body, where they are not the ones its source records (§7, FITTING.md §5.8 rule 7): on every body, Spec's included, at each write and in the live view. Which they are is read from the sources (the tool's layers; in one layer the one put on later is over the other); a worn item with no source is not counted (W40 changes this: while one could lie under the item, the item stays as it was made), and a hand adjustment of the item under is not seen. A pinned item whose source lies over clothes (a tail) is built on Spec and follows its bone from there, so W38's "a pinned item never is" now holds only for one worn with what it was made with. It must give the item's own mesh, else the item is as it was made. Not when the automatic fit is off or the item was adjusted by hand. Nothing is added to the item or the character | Clearing every worn model point by point, as Spec-fit clears inner layers (it moves a tie's or a tail's shape instead of making it for what it lies on); keeping in the character what an item was last built over (it is read from what is worn); outer garments too (a coat over another outfit's top: measured, 209 to 222 of 2006 vertices behind it; taken since, W40) |
| **W40** | Should an outer garment be built over what is worn too? And what of an item worn over a garment that keeps no source? (proposed for review; accepted by the operator as written, 2026-12-12) | **Yes**: a jacket, a coat or a robe that keeps its source is built over the worn items under it where they are not the ones its source records, as W39 has an accessory and a tail (FITTING.md §5.8 rule 7). It is then the garment made with those clothes, vertex for vertex. A hand adjustment does not keep it as made: it is Spec-fitted, and the adjustment applies after its fit (VRMX-A §7.5); switching its automatic fit off does. **And while a worn garment with no source of this tool's version could lie under an item**, that item stays as it was made, in place of W39's "is not counted": built over the rest it was built as though that garment were not there (an apron made over a dress, worn with that dress without its source, went from none to 1621 of its 2177 vertices inside it). Which garment could lie under what is read from its slot: socks, bottoms and tops under all such items; a one-piece under all but a band on the leg; an outer garment under another and under a tail; hair, shoes, gloves, accessories and pinned items under nothing. Nothing is added to the item or the character | Every garment built over what is worn (a skirt, a dress and a top keep what they were made over: a skirt made alone has 388 to 518 of its 1950 vertices under another outfit's untucked sweatshirt, which is how a skirt under a loose top is worn; the operator's call); reading an unreadable garment's layer from its model; holding only the items whose region the unreadable garment covers (its slot is all that is known without measuring it) |
| **W41** | May an item's own nodes follow humanoid bones? (proposed for review; accepted by the operator as written, 2026-12-12) | **Yes**, by `VRMC_node_constraint` on the item's own nodes, each to a humanoid bone in `rig.humanBones` (§5.5), and a bone under such a node keeps its weight (§5.3 rule 3). Proposed 2026-12-10 from building skirts that swing: W25 has a chain descend from one humanoid bone, and a skirt's chain hung from the hips alone leaves the legs when the character sits (35.4 % of the covered skin through the cloth, seated; 0.27 % carried by the legs). Roots that follow both upper legs give 0.27 % again. A rebuilt garment keeps these bones (FITTING.md §5.8 rule 8). **It is a file change**: a model may carry `VRMC_node_constraint`, and a reader that carries the chains without their constraints gets the failure above. The alternative, not taken: keep W25 as it is and carry such cloth by the legs' weights alone, with no swing (what an item with no chains does today). Not settled by this row: whether such a skirt is good enough to ship is the app's question (its stretch in a walk is a little wider than the still skirt's). |
| **W42** | A tail that bends along its length: a `tail` pin with a part that dangles, or a `bodyAccessory`? (proposed for review; accepted by the operator as written, 2026-12-12) | **Either is valid.** vrmx-core writes a `bodyAccessory` for a tail made with swing (§6): it is built again from its source on the character's body with its chain. Proposed 2026-12-10, no file change; open with it: whether a `tail` should be allowed as a worn type, so that the type's name survives. |
| **W43** | Should a skirt and a top be built over what is worn too, so that a top can be worn tucked in or worn out with another outfit's skirt? (proposed for review; accepted by the operator as written, 2026-12-12) | **Yes, on the operator's decision of 2026-12-11 that a top is worn in or out.** A skirt that keeps its source is built over the worn items under it (a top worn into it), and a top whose source says it is worn out is built over those under it (a skirt, trousers), as W40 has an outer garment (FITTING.md §5.8 rule 7). Each is then the garment made with those clothes, vertex for vertex. How a top is worn is a value in its source, the tool's own document that the item carries as before: the format gains nothing, and the value is read with the tool's layers. Not with the item's automatic fit off; while a worn garment with no source could lie under it, it stays as it was made (W40). **Not covered:** trousers over a top tucked into them, a dress over another outfit's clothes, a top over another top. **A character made before draws differently:** a skirt worn without the top it was made with, or with another, was as it was made and is now built over what is worn |

**Proposed 2026-12-12 for review, and accepted by the operator as written the same day** ("Accept as written"), from
their decision that legwear may be worn under a skirt or a dress (VRMX-A D48). In force since 0.30.

| | Question | Proposed | Alternative |
|---|---|---|---|
| **W44** | What is legwear worn under a skirt or a dress written as? | **A worn type `legwear`**, in a slot of the same name (§6; VRMX-A §7.2, D48a to D48e): leggings, tights, shorts made to be worn under, whatever the cut. Fitted as `pants` are. Nothing else in an item changes, and items made before stay as they are | another name for the type (`leggings`, `tights`); or no new type, and a `pants` item may name either slot; or no new slot (VRMX-A D48a's alternatives) |
| **W45** | How does a shoe worn with trousers fit a changed body, and which of footwear, socks and trousers is in front? Its bones do not move as the fitted cloth beside it does, and nothing said which lies over which (proposed 2026-12-12, accepted by the operator 2026-12-14) | **An order** (§7, FITTING.md §5.8 rule 9): footwear over socks; socks under trousers and leggings, whatever the order, but over tights listed after them (decided by the operator 2026-12-13 and 2026-12-14); trousers or leggings that reach the footwear over it or tucked into it as loose as each is at the footwear's top, or over it by the recipe's optional `legTuck: out` (`in` taken only where they fit inside, decided by the operator 2026-12-13); socks under a leg garment worn over the footwear. Each built over what it lies over. On a reshaped body footwear worn with such a leg garment, and the socks under it, built again from their source; otherwise `bones` as written. Not on Spec's body, not when the character switched its automatic fit off or adjusted it by hand. Its lift is the item's. Nothing is added to the item | footwear built again with no order (measured: socks then came through low shoes on bodies with longer legs and bigger feet, 43 of 260 views); or always one way (trousers over footwear, or footwear over trousers), with no choice in the recipe |
| **W46** | How does an item say it is a top worn over another top (a cardigan over a shirt)? (proposed 2026-12-14; accepted by the operator as written the same day, in force; VRMX-A D49) | **By `layer`** (§4): such a top writes `layer: 1`, every other top none (0); two items in `tops` are worn together when their layers differ, the higher over, and items are fitted by slot first and by layer within a slot (VRMX-A D49a to D49d; FITTING.md §5.5). Nothing made before changes | a new worn type (`overtop`); or a slot of its own |
| **W47** | How does a skirt's recipe ask for knife pleats and a waistband? (proposed 2026-12-14; the operator chose two optional values the same day and accepted the text the same day) | **Two optional values in an outfit recipe** (FITTING.md §5.8): `pleatShape`, `soft` or `knife`, on a skirt or a dress (knife pleats stand out across each pleat and fold back, the fold deepening from none at the top to the hem, its trough lifted a little off the skirt over the lower half; the item's texture paints each fold, as a frill's folds are painted, and a plaid, dots, knit or denim pattern breaks at each fold where the cloth goes under), and `waistband`, 0 to 1, on a skirt (a band 2 to 5 cm tall round its top, standing a little out from the skirt and unpleated, a line painted at its foot). A recipe without them builds what it built before, so no item made before changes, and a reader that does not know them refuses no item: they are the recipe's, not the item's | one value, the pleat shape, with the band always on (every skirt made from then on has a band) |
| **W48** | How is a garment made from a recipe placed on Spec (Move, Turn, Size, Shape) and still built again for each body? (the operator's choice, 2026-12-15: kept in the recipe, the tools staying in the Avatar Editor; the text proposed the same day and accepted by the operator as written the same day) | **A placement kept in the recipe** (FITTING.md §5.8): changing the item's model, as the Avatar Editor's Place does for any item, leaves a recipe that no longer builds it, so the item is Spec-fit from then on. Moved up 1 cm, the Pleated skirt went from built again to Spec-fit on every body; kept in the recipe, it stayed built again on Spec, the tall, the heavy and the thin body. Moved 3 cm with the jacket made before the move, the skirt came through the jacket at 14 to 32 points (up to 17 mm) by Spec-fit, and at no more than 1 (3 mm) kept in the recipe | the item's model changed and Spec-fit from then on, the panel saying so; or no Place on items made from a recipe |
| **W48a** | The value | `place`, beside `values` in the recipe: an ordered list of at most 32 changes, each `{ move: [x, y, z] metres, turn: [x, y, z] degrees, size }` or `{ shape: { grid: [a, b, c], offsets } }` (a lattice: a box of points over the garment, each moved by its offset), with `eachSide` (a pair changed half by half, each about its own middle, the right half mirrored). Whether a garment is a pair is its family's and style's, never read from its weights, so it is the same on every body: socks, footwear and gloves, and (0.37, 2026-12-15: bands on the arms the operator's choice, on the legs ours) a band worn on both arms or both legs; a band on one side, and a belt, is one thing. An editor shows a change as it will be made, each side on its own only where the garment is a pair. Each use of a tool adds a change; clearing the list puts the garment back as its values build it | one change and one lattice, each use folded into them (shorter, but a turn then a move is not a move then a turn, and two lattices make no one lattice) |
| **W48b** | When it is applied | When the garment is built on a body, **after it is cut and grown and before its own clearing**: it is then cleared over what it is built over (the skin and the garments under it, FITTING.md §5.5), and the garments built over it are cleared over it as placed (§5.8 rules 4 and 7). Moved down 2 cm and forward 1 cm over a tucked T-shirt, the T-shirt came through the skirt at 67 to 97 points (13 to 15 mm) when the change came after the clearing, and at none before it | after the clearing: the change stands exactly as made, and cuts into what is under it |
| **W48c** | What a change is measured on | The garment as the change before it left it, on the body it is built on: a move in metres; a turn and a size about the middle of its box (a pair's halves, each about its own); a lattice's points spread over its box. On Spec this builds the item's model, vertex for vertex (FITTING.md §5.8 rule 2); on another body the same change follows the garment's own size there | Spec's frame carried to the body by the skinning (a lattice made on Spec would bend the same place on a tall body only roughly) |
| **W48d** | What the editors do | Place on an item made from a recipe adds the change to the recipe and makes the item again: its next revision, with its id, look and textures and what it was made over kept; items built over it are made again over it. An item with no recipe is changed in its model, as now. The Item Designer keeps the list when it opens and makes the garment again, and shows that it is placed, with a way to clear it. A shoe's `fit.lift` follows its soles, as now | the Item Designer drops the list (a garment remade there loses its placement) |
| **W48e** | Items made before, and other readers | A recipe without `place` builds what it built before, so no item made before changes. An item placed before (its model moved, its recipe not) stays Spec-fit; made again from its recipe it is the unplaced garment. A reader that does not know `place` refuses no item: its build does not match the item's model, so it Spec-fits it (FITTING.md §5.8 rule 2); an older editor cannot make the garment again from that recipe, as for any value it does not know | — |
| **W49** | Which pose and which direction is a held item made for? (forward out of the fist is the operator's choice, 2026-12-15; the rest was proposed the same day and accepted by the operator as written, 2026-12-16) | **Spec's rest pose, pointing forward (+Z) out of the fist** (§6): against the palm (the operator's, 2026-12-16), its front up, held near its lower end, or at its middle for a staff, which is long enough to reach the ground when stood upright (the staff is the operator's choice the same day; 1.65 m on Spec is ours). A should, for writers: nothing is written that says so, no check refuses an item held otherwise, and items made before are unchanged. An item keeps its own length; a tool that makes one from a plain model, which has no size of its own, asks for it (vrmx-core starts at 35 cm) | upright in the hand with the arm down, as a staff is carried: it then points sideways in the rest pose |
| **W50** | Where is the hand's grip on a held item kept? (in the item: the operator's choice, 2026-12-15; the form was proposed the same day and accepted by the operator as written, 2026-12-16) | **In the item, as `fingers`** (§8.2): beside `attach.bone`, and in a state that differs; finger bones turned from the T-pose, for either hand. Optional, so items made before are unchanged. Fine-tuning waits for the motions | finger tracks in the animations (every clip would need them for every kind of item); a named grip such as `fist` for each reader to draw its own way; calling the key `grip`, which apps already use for the part of a world item a hand takes |
| W51 | How are underwear and swimwear written? (one kind, made alike, the look saying which: the operator's, 2026-12-17, VRMX-A D51; how it is written is ours, proposed the same day and accepted by the operator as written) | **Three worn types, `innerTop`, `innerBottom` and `innerSuit`, in a slot `inner`** (§6; VRMX-A D51a to D51f): a top and a bottom worn together, a suit alone, all under everything else. Fitted as a top, as bottoms, and as a one-piece with no skirt, all `fitted`. Nothing records underwear or swimwear | one type `inner`, the part read from where it lies; `underwear` and `swimwear` types (which D51 rules out); the suit fitted by a class of its own, spanning a top's stations and bottoms' |
| W52 | How does a robe's recipe ask for a front opening that widens toward the hem, a skirt that starts lower, and for its flare to go behind? (the operator asked for a long robe built like the dress, 2026-12-17; the values proposed the same day and accepted by the operator as written, in force) | **Three optional values in an outfit recipe** (FITTING.md §5.8), on a robe: `vee`, 0 to 1, each front edge of the robe's skirt moving in from its place at the waist by up to 54° of the hem at 1, most of the way by half way down (four fifths of the way, easing out), so the opening is a V; `drop`, 0 to 1, where the skirt and its opening start, from the waist to the high hip, the robe's body shut down to 3 cm under there and the skirt given more room all round the lower it starts (as the square of the drop, 6 cm at 1, easing in over the 8 cm under its top so that it still meets the body), so that a thigh raised to sit does not come through it; and `backFlare`, 0 to 1, the skirt's flare moved behind, as if its axis went back by two thirds of the flare at 1: straight ahead the front comes forward a third as far as with the flare even, the back goes out two thirds further, and the front never comes in further than the flare of a skirt or a dress it is worn over. With either, the skirt's swinging chains hang over the hem's span, so that none is in the opening. Both are measured in parts of the hem's turn and of the flare's own growth, so they follow the body the robe is built on. A recipe without them builds what it built before, so no item made before changes, and a reader that does not know them refuses no item: they are the recipe's, not the item's | One value for the V and the flare, which would tie a V to a flare behind |

**Proposed 2026-12-22 for review, and accepted by the operator the same day, with a top made to go over a top added to
W53; in force** (the operator asked for the draft after garments sewn from patterns were tried under the outfit builder's). A garment draped by a cloth solver, or brought in from elsewhere, has no
source the builder can read, so by W40 everything over it stayed as it was made:

| | Question | Decided | Alternative |
|---|---|---|---|
| W53 | What is worn over a garment that keeps no source? | **It is built over that garment's mesh, as fitted to the body** (FITTING.md §5.8 rule 7), where W40 left it as it was made. For an outer garment, an accessory that follows its bones, a skirt, and a top made to go over a top (VRMX-A D49; added on acceptance). Nothing is added to an item or a character | W40 as it is: clothes meant to be worn together are made together, which gives 0 % but only within one outfit |
| W53a | Which garments does it cover? | One with no source of the tool's version, **and one whose source does not build its model**. The reference library refuses such a source for the garment itself, yet builds the item over it as if the source were right | only garments with no source; one with a wrong source goes on being misread |
| W53b | Which mesh? | The garment as its own method fits it on this body, before any hand adjustment, as W39 has for a garment with a source | with its hand adjustment, which is closer to what is seen, but then the two kinds of garment follow different rules |
| W53c | A top without a source: worn in or out? | **Worn in**, so a skirt is built over it. The format gains nothing | an optional `fit.tuck: "out"`, which leaves the skirt as made; or skirts left out of W53 |
| W53d | How thick is its cloth? | Middling, 0.5 on the outfit recipe's scale, for every such garment | an optional thickness in the manifest |
| W53e | What stays as W40 has it? | **A tail** (tried, and not cleared); a top over a skirt or trousers without a source, whether worn out or made to go over a top (not tried; W57a changes this); anything whose vertices and triangles would change | a tail too, once the builder can find the opening in a mesh that doesn't name its parts |
| W54 | Does a robe or an apron made to swing go on swinging over a dress or a skirt that does not? (found in a walk in Studio, 2026-12-22; proposed and accepted by the operator the same day, in force) | **No.** None of its cloth then hangs from its own bones, as when the two are made together, whether the dress or skirt is known by its source or by its mesh (FITTING.md §5.8 rule 8). It keeps its bones, and swings as before on its own, over other garments, and over a dress or a skirt that swings. No file change | it goes on swinging, and the two part in a walk, as before |
| W55 | A garment made on another figure than Spec, worn on that figure: is it fitted? (found with garments sewn from patterns, 2026-12-23. Ours, in force, open to review. The operator, the same day: "You are authorized to proceed for any changes recommended for garments to our spec") | **No: it is worn as it was made** (§7). The item names the figure in an optional `fit.madeOn`, as Spec's body values | an item for each figure; or fitted from Spec as before, up to 34 mm from what was made |
| W55a | How is the figure named? | By its body values, not by "Spec-F": any body can be one, and a figure whose values change is no longer the one it was made on | the name of a published figure, which leaves out every other body |
| W55b | A skirt, a dress or a long coat hangs between the legs, and in the character's model its weights came from the skin nearest to each point: one point followed the left leg, its neighbour the right | **Where neighbouring points follow opposite legs, the weights are blended along the cloth** (FITTING.md §5.6). Not on a garment from an outfit recipe, whose weights are made for hanging | keep each garment's own weights; then cloth that lies on the skin parts from it, as FITTING.md §5.6 says |
| W55c | What lies over such cloth, a shirt's hem on a skirt? | It moves with that cloth where the two lie together, within 15 mm, and less and less up to 45 mm | each by the skin under it, and the two cross with every step |
| W55d | How far does the blending reach? | Cloth is held where it lies on the skin and let go over about 7 cm. The less it stretches the more of a leg comes out through it in mid-stride, so this is a middle: walking in a straight skirt, at most 2 % of the leg it covers | 3.5 cm: half the stretch, and up to 23 % of the leg out; 6 cm: 5 % |
| W56 | How does a closet know that an item is one of an app's ready-made garments, or comes from a project somebody saved? (found with a wardrobe that shows both beside each other, 2026-12-24. Ours, in force, open to review, under the operator's words quoted in W55) | **`origin.wardrobe` and `origin.library`** (§11), both optional: the garment's name in that app, and the project's id with a print of what was made. The closet entry copies `origin`, so a list needs no item opened | tell them by name, which two garments can share; or a record of the app's own, which is lost with the character's file |
| W57 | A garment with no source is worn over clothes that have one, a sewn jacket over a T-shirt from a recipe: which gives way? (measured with a wardrobe that offers both, 2026-12-24. Ours, in force, open to review, under the operator's words quoted in W55) | **The one with no source, where it is drawn** (§7; FITTING.md §5.8 rule 7): its cloth is moved out of what is under it, and nothing else about it changes. No file changes | the clothes under it are made smaller, which shows wherever the jacket is open; or the jacket is sewn again over them, which only the tool that sewed it can do, and a file from elsewhere has none |
| W57a | And a top over a skirt or trousers with no source, which W53e left as made? | **It hangs out over them**, whatever its source says and whichever was put on first | it stays as made: up to a fifth of the waistband came through; or it is worn in, for which the waistband would have to give way |
| W57b | Socks and leggings named after a top lie over it by layer and order, and boots lie over the socks. Do they still, where the top hangs out over trousers with no source? (found when somebody put on a blouse, socks, boots and then sewn trousers, 2026-12-24. Ours, in force, open to review, under the operator's words quoted in W55) | **No:** what such trousers, skirt or dress lies over doesn't lie over the top that hangs out over it. No file changes | the three lie over each other in a circle; the trousers were then not cleared of the boots, and up to 46 % of a boot stood outside them |
| W57c | Trousers with no source are moved clear of the boots under them (W57). They then stand out at the calf over the boot's top, and their edge is lumpy from there down. Which gives way? (the operator asked for trousers over boots without the bulge, 2026-12-30; the way is ours, in force, open to review) | **The boot, where the trousers hide it** (§7; FITTING.md §5.8 rule 7): its shaft is drawn close on the leg, where it is drawn. The item is not changed, and no file changes | the push of the trousers is spread further up and down, and they are as wide as the boot all the way; or the shaft is left out of `avatar.vrm`, as cloth under other cloth is at the shoulders (VRMX-A D57), which a live view that moves vertices only can't show |
| W58 | A backpack is made against Spec's back. Where does it lie on another body, or over clothes? (found with a wardrobe that offers one, 2026-12-24. Ours, in force, open to review, under the operator's words quoted in W55) | **Against the character's own body and over what is worn** (§7; FITTING.md §5.7.1), where it is drawn. No file changes | by its bone alone, and its straps go into longer shoulders; or moved as a whole, tried: still 15 mm in on Spec-F and 36 on Spec-M, whose back is broader too; or made again for each body, which only the tool that made it can do |
| W59 | A corset goes over a blouse, and a skirt may be sewn to it. How does such an item say so, and what does it lie over? (found with garments sewn from patterns, 2026-12-24. Ours, in force, open to review, under the operator's words quoted in W55) | **By `layer`**, 1 or more, as a top over a top does (W46), now in `bottoms` too. With no source it lies over tops, skirts, trousers and dresses, and is moved clear of those that have one (§7; FITTING.md §5.8 rule 7). A jacket, and a top made to go over a top, lie over it. No file changes | a slot of its own, which a reader would not know; or `outer`, which takes off the jacket |
| W59a | A top hangs out over a skirt with no source (W57a). Over one with a corset too? | **No**: over one whose `layer` is 1 or more only a top made to go over a top does | it hangs out over the corset as well, which is then not seen |
| W60 | Hair comes through every hat. How does an item say that it should? (found with ready-made hats on ready-made hair, 2026-12-25. Ours, in force, open to review; hair under a hat is VRMX-A D53) | **`fit.pressHair: false`** (§7), beside `hideSkin` and read the same way. Absent, or `true`, the app decides | a new type or slot for hats that press hair: which things close over the head is seen from their shape, and a hood is part of a top |
| W61 | How does a garment say how its cloth moves? (a program that moves skirts and dresses as cloth took every one for cotton; proposed with a trial of eight fabrics, 2026-12-27, and accepted by the operator as written the same day, in force) | **`extras.vrmxaCloth`** on its materials: `stiffness` (§5) | in the manifest, by the material's name, which the closet would have to copy into the character; weight and stretch beside it, which made no difference in the trial; or a fabric's name from a list |

**Measured** 2026-12-24 for W59, through the real fitting: the share of the lower garment's points under the corset that lie
outside it, on Spec, Spec-F and Spec-M. The corset, and the skirt sewn to it, were sewn from patterns on each figure.

| Over | Under | As made | Moved clear |
|---|---|---|---|
| corset | T-shirt | 71 to 79 % | 0 % |
| corset | shirt | 76 to 88 % | 0 % |
| corset | blouse with puffed sleeves | 68 to 77 % | 0 % |
| corset | dress | 68 to 74 % | 0 % |
| corset with a skirt | T-shirt | 73 to 82 % | 0 % |
| corset with a skirt | blouse with puffed sleeves | 71 to 81 % | 0 % |
| corset with a skirt | long-sleeved top | 72 to 82 % | 0 % |

The blouse under the corset with a skirt, moving: walking and dancing at most 0.9 % comes out, sitting down 1.5 %.

**Measured** 2026-12-24 for W58, through the real fitting, with a backpack of two straps: the share of what lies against her
(within 4 cm on Spec) that is under the cloth, on Spec, Spec-F and Spec-M, and the deepest of it in the skin.

| Over | By its bone | Laid against her |
|---|---|---|
| nothing | 0, 19 and 23 mm in the skin | clear of it by 11 mm or more |
| sewn T-shirt | 16, 62 and 79 % | 0 % |
| sewn shirt | 27, 73 and 86 % | 0 % |
| sewn dress | 4, 45 and 76 % | 0 % |
| sewn hoodie | 73, 86 and 60 % | 0 % |
| loose sewn jacket | 70, 63 and 4 % | 0, 1 and 8 % |

The backpack itself is then up to 26 % taller on Spec-F than on Spec, as her back is longer. Not measured in a walk.

**Measured** 2026-12-24 for W57, through the real fitting, looked at from outside as below: the share of the lower garment that
shows through the upper, on Spec, Spec-F and Spec-M. The garments with no source were sewn from patterns on each figure.

| Over | Under | Before | After |
|---|---|---|---|
| sewn jacket | T-shirt | 56 to 68 % | 0 % |
| sewn jacket | hoodie | 88 to 89 % | 0 to 0.1 % |
| sewn jacket | dress | 55 to 68 % | 0 % |
| sewn jacket | flared skirt | 62 to 65 % | 0 % |
| sewn trousers | boots | 58 to 63 % | 0.1 to 0.2 % |
| sewn T-shirt | trousers | 57 to 77 % | 0 % |
| T-shirt | sewn skirt | 0.5 to 20 % | 0 to 0.7 % |
| shirt | sewn trousers | 3.4 to 19 % | 0 % |

With the arms down, on Spec-F and Spec-M: 0 to 0.6 %, a T-shirt under the jacket up to 1.9 % and a hoodie 2.6 to 3.2 %, at the
armpit. Not measured in a step or seated, but for the next table. A sewn jacket over a hoodie is moved up to 73 mm and nearly half of its edges come out more than
15 % longer: it looks padded, as a jacket over a hoodie does.

**Measured** 2026-12-24 for W57b, through the real fitting: a T-shirt or a shirt, socks and footwear with a source, and sewn trousers
over them. The share of each that lies outside the trousers, looked at from the leg's middle, above the hem, on Spec, Spec-F and Spec-M.

| Under the trousers | Before | After |
|---|---|---|
| boots, with socks and a top | 39 to 46 % | 0 % |
| low shoes, with socks and a top | 12 to 14 % | 0 % |
| socks over the knee, with boots and a top | 4 to 5.3 % | 0 % |
| boots with a T-shirt and no socks | 0 % | 0 % |
| wide knee-high boots with a top and no socks | 0.1 to 0.3 % | 0.1 to 0.3 % |

Walking, running, sitting down, dancing, kicking and crouching, with boots, knee-high boots and low shoes: 0.1 % at most. The
front hem of the trousers stands 49 to 62 mm further forward, over the instep.

**Measured** 2026-12-30 for W57c, through the real fitting: how far sewn trousers go out, more than 12 cm above their hem, from
where they hang without footwear, on Spec, Spec-F and Spec-M.

| Under the trousers | Before | After |
|---|---|---|
| boots | 29 to 33 mm | 10 to 15 mm |
| ankle boots | 15 to 27 mm | 9 to 14 mm |
| wide knee-high boots | 63 to 65 mm | 13 to 20 mm |
| low shoes | 7 to 10 mm | the same |

Standing, 0.1 to 0.6 % of the boots and ankle boots shows through the trousers, where it was 0.1 to 0.5 %; of wide knee-high
boots 0.7 to 1.2 %, where it was 0.4 to 0.8 %. With boots, on eight figures standing, walking, running, dancing, with the arms
up and sitting down on the floor, no more shows through than before.

**Measured** 2026-12-22 for the proposal, in a script beside the reference library, with the builder's own push: garments sewn from flat
patterns and draped, under the builder's, on Spec and on thin, heavy and tall bodies. The share is of the upper garment's vertices
inside the one under it, looking up to 30 mm; "alone" is built with nothing under it. The last column is the furthest
any vertex was moved to clear.

| Over | Under | Alone | Over the mesh | Moved, at most |
|---|---|---|---|---|
| jacket | loose shirt | 5.3 to 5.9 % | 0.5 to 1.2 % | 43 mm |
| hoodie | loose shirt | 5.7 to 6.3 % | 1.2 to 1.4 % | 69 mm |
| cardigan | loose shirt | 10.4 to 11.2 % | 1.5 to 1.9 % | 97 mm |
| cardigan | T-shirt | 1.9 to 2.0 % | 0.1 to 0.3 % | 31 mm |
| jacket | dress | 1.5 to 3.4 % | 0 % | 66 mm |
| robe | dress | 2.1 to 3.2 % | 0 % | 66 mm |
| apron | dress | 0 to 5.5 % | 0 % | 19 mm |
| belt | dress | 75.5 to 85.1 % | 0 % | 84 mm |
| belt | loose shirt | 54.9 to 59.1 % | 4.0 to 5.2 % | 121 mm |
| necktie | loose shirt | 96.4 to 98.8 % | 0 to 1.8 % | not reported |
| skirt | T-shirt | 4.3 to 5.8 % | 0 % | 69 mm |
| skirt | loose shirt | 6.5 to 8.4 % | 0.7 to 1.2 % | 110 mm |
| cat tail | skirt | 11.6 to 12.6 % | 9.2 to 11.1 % | not reported |
| cat tail | dress | 6.8 to 8.7 % | 5.3 to 7.7 % | not reported |

**What was found before it was accepted:**
- **The builder's own push was not good enough.** Eight pairs were drawn at rest on 2026-12-22, one body each. In all of them
  the garment under no longer comes through in large patches. The jacket over the loose shirt comes out clean. The
  others pick up faults of their own at the small of the back or the waist: a ridge on the cardigan, a crease on the
  hoodie, a peak on the robe, a spiked and uneven belt, and a skirt whose waistband stands off the top in peaks. The
  measurements above are of that push, the builder's own, straight out from the cloth.
- **A gentler push, built the same day** on a branch of the reference library: level, out from the
  middle of the torso (out from the arm on a sleeve), spread evenly over the cloth, checked both ways, and for a belt
  round the outside of what it goes over. The ridge, the crease, the peaks and the spikes are gone. W53 is
  carried out with this push, for garments without a source only.
- **Looked at from outside.** A second measure takes points over the lower garment and asks, from outside, which cloth
  comes first. Through the real fitting, on the same four bodies, twelve pairs of the table (all but the tails): at rest
  0.1 to 100 % of what was seen of the lower garment showed through before, 0 to 0.8 % after; with the arms down 0 to
  1.2 %; in a step 0 to 1.3 %, the apron 1.3 to 2.5 %; seated 0 to 5.4 %, the apron 9.8 to 11.7 % (10.6 to 13.4 %
  before) and a belt over the dress 10.0 to 13.9 %. (Measured again the same day, with the change below: the measure
  first took the way out of the cloth from the nearest skin, and read it inside out beside a hand that hangs down.)
  Springs were not run. A draw takes about as long as before.
- **Left:** with the arms out, a close sleeve over the loose shirt's wide one hangs in a flap under the arm; with the arms
  down it does not show. A long robe over a shorter, wide dress keeps a ledge where the dress ends.
- **The case W40 was written for:** an apron made over a dress, worn with that dress without its source, moves less than
  20 mm and shows no more of the dress than as it was made, on Spec, a thin and a tall body. It is cut as wide as it was
  made to be (its source's `under`).
- **A walk with the springs running** (2026-12-22, in Studio): a robe made to swing, over a wide dress that does not,
  let up to 22 % of the dress show through. Two causes. Over a mesh the robe was only cleared, 3 mm off, where over a dress
  with its source it is swept 24 mm outside. And one of the two swung and the other did not. The reference library has
  an answer to both: the same room over a mesh, and a robe or an apron that keeps still over a dress or a skirt
  that does not swing. After: 0 to 0.3 % over a whole stride. The second changed FITTING.md §5.8 rule 8, which had the
  item part from the cloth and the fit report say so (W54).
- **Characters made before draw differently** where they wear a garment without a source under one of these.

**Open:** whether a `.vrmxw` may say it lies in a scene but never enters a closet (VRMX-I §16, Q10;
OPEN-ISSUES §6).

**Known gap.** The gender-neutral Spec replaced the first one on 2026-11-13 (VRMX-A D10). Garments
from VRoid avatars are moved onto it when brought in (FITTING.md §7), which needs Spec-fit steps 2
to 4. Until those exist, such items can only be anchored bone by bone, as today.

## 16. What this means for the code

1. **A new item writer and reader** for the ZIP form, shared by the item editor, the closet and the
   Fitting room. It replaces `readStudioExtras` / `writeStudioExtras` and the `extras.rig` reader.
2. **item-studio's model export has to change.** It writes through `GLTFExporter`, which is why
   toon materials go out as unlit. `model.glb` must keep MToon and springs, so it should be written
   by editing the glTF directly, as `extractItems.js` and `vrmMerge.js` already do.
3. `vrmMerge.js` should merge an item's springs and colliders into the body's `VRMC_springBone`.
   I didn't find that in it today.
4. **Shoe lift**: take it out on import, apply it on wear.
5. A validator for §13, run on every item saved to the closet, packed into a bundle or picked up.
6. **States**: the item editor needs a way to split out the meshes that change and to name states;
   the fitter includes only the current state's meshes; Spec-fit has to carry morph offsets (§8.1).
7. **Fine-tuning**: Outfit > Fit reads and writes the item's `fitting` in the character's closet
   document, not the item file. Everything that keyed items by file hash keys them by `id`.
8. **The closet protocol** (`CLOSET.md`): the app's closet operations follow its steps and keep
   its invariants.
9. **One item-core reader and writer**, shared with VRMX-I: container, manifest basics, node names,
   states, licence and origin.
10. **The world form** (§5.6): keep `world.glb` and the world sections byte for byte through every
    closet operation, never merge them into `avatar.vrm`; in the editor, make a world form from the
    item (a pinned item's nodes at rest, a worn item folded) when the person wants it placed in a
    scene.
