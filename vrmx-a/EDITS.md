# The edit document (`edits.json`)

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in [VRMX.md](../VRMX.md). Brought over from the VRMXA specification at commit `bde6964` on 2026-12-02 with the formats renamed in prose; the normative text is unchanged.

**Status:** version 7, as the editor implements it today (2026-11-13; §5's key clarified, and §3.1, §3.2, §3.7 and §6 settled from building the reference library, 2026-11-16; §3.2 and §3.7 clarified for layered skin, 2026-11-18, without a version raise; §3.2, §3.4, §3.7, §4 and §6 restated on this format's own grounds, 2026-11-26 (VRMX-A D38), without a version raise; §3.5 says a worn hair piece moves with the head, 2026-12-05 (VRMX-W W35), without a version raise: the document is unchanged; §3.7 says how the blush is written into a VRM, 2026-12-06 (VRMX-A D45), likewise; §4's Bust Size reaches 1.5, half again past its old top, at the operator's request, 2026-12-17, without a version raise (§1); §4 gains Upper Body Length, Chest Size and Hip Size, and Waist Size reaches 2, for the published figures Spec-F and Spec-M, 2026-12-23 (VRMX-A D52), without a version raise (§1); §4 says that Upper Body Length leaves a pinned item with its bone, 2026-12-24, likewise). This is a description of a
working format, brought into the repository so the VRMX-A draft no longer depends on a document
outside it. §7 lists what changed on the way in; everything else is the wording of the bundle
version 3 specification.

The edit document holds the changes that make one character out of the base model **Spec**: its
face, body, hair and how each item sits on it. In a `.vrmxa` it is `appearance/edits.json`
(VRMX-A §6). The base is never changed; the edits travel beside it, stay editable, and are written
into the model only in `avatar.vrm`.

**About the file names in this document.** Names such as `face.js` and `body.js` are source files of
the reference library (`vrmxa-core`), which implements this document. They are not in this repository.

---

## 1. Versions and reading rules

The document has its own version, separate from the bundle's. Current: **7**.

- Read an edit document whose version is ≤ yours. If it's newer, open the body and clothes
  **without** the edits and say why; never apply part of a document you don't understand.
- Within a version you know, ignore (and report) keys you don't recognise, and clamp values to
  their ranges.
- Writers raise the edits version whenever a document could mean something an older reader would
  apply wrongly. Adding new optional keys that older readers can safely ignore doesn't need a raise.
- Nor does widening a value's range: an older reader clamps a value past its old end to that end, the
  nearest it can show, and says so, where a raise would make it open the character without any of
  its edits. (Bust Size, 2026-12-17: from −1 … 1 to −1 … 1.5; a reader made before shows 1.5 as 1. Waist Size, 2026-12-23: from −1 … 1 to −1 … 2.)

| Version | Adds |
|---|---|
| 1 | `face.morphs`, `face.colors`, `face.bones` |
| 2 | `face.shapes` (nose and cheek) and the colour role `cheek` |
| 3 | `body`; Head Size moves from `face.bones.head` to `body.headSize` |
| 4 | the colour role `hair` |
| 5 | `items` |
| 6 | `hairDesign` |
| 7 | `face.headShape` and the Face Shape controls in `face.shapes` |

## 2. The document

```json
{
  "format": "vrmxa-edits",
  "version": 7,
  "editor": "VRM Developer",
  "madeOn": { "sha256": "…of the Spec they were made on…" },
  "face": {
    "morphs": { "BRW_Angry": 0.5, "EYE_IrisHide": 1, "HA_Fung1Low": 0.3 },
    "colors": { "skin": [1, 0.95, 0.92], "irisL": [0.2, 0.4, 1], "irisR": [1, 0.2, 0.2], "cheek": [1, 0.6, 0.7] },
    "bones": { "iris": 1.2 },
    "shapes": { "noseSize": 0.4, "noseTipZ": -0.2, "cheekFull": 0.3, "blush": 0.6, "canvas": 0.8, "jawSize": 0.3 },
    "headShape": "heart"
  },
  "body": { "height": 0.2, "legLength": 0.5, "physique": -0.3, "headSize": 0.1 },
  "items": { "3f9a0c1d…(64 hex)": { "loose": 0.006, "size": 1.02, "up": 0.004 } }
}
```

| Key | Holds | Section |
|---|---|---|
| `format`, `version` | `"vrmxa-edits"` and the version | §1 |
| `editor` | the app that wrote it | |
| `madeOn` | the base it was made on, as a hint; may be `null` | below |
| `face` | morphs, colours, bone sizes, shapes, head shape | §3 |
| `body` | the Body page's sliders | §4 |
| `items` | how each item sits on this character | §5 |
| `hairDesign` | hair drawn on the head; absent when there is none | §6 |

Keys never refer to indices in one file, so the same document applies to any body that has the
named parts. `madeOn` is only a hint (the Spec it was made on); a reader applies the edits to
the base the bundle names.

## 3. `face`

### 3.1 Morphs

**`face.morphs`** — default weight (0 … 1) of a face shape.
- Key: `<GROUP>_<Name>`, from the exported shape name `Fcl_<GROUP>_<Name>`, with any prefix before
  the last `.` dropped (Twist's `Face_Blendshape.`) and the words after the group joined
  (`Fcl_EYE_Iris_Hide` → `EYE_IrisHide`), keeping a final `_L` / `_R` side (`EYE_Close_R`). Groups:
  `ALL`, `BRW` (eyebrows), `EYE`, `MTH` (mouth), `HA` (teeth).
- Apply: set the shape's default weight on every mesh that has it (glTF `mesh.weights`). Skip shapes
  an expression drives (any `VRMC_vrm` expression `morphTargetBinds` entry): a VRM runtime resets
  those every frame. A writer should not store such a shape; a reader keeps one it finds (§1) and
  applies nothing.

### 3.2 Colours

**`face.colors`** — a tint `[r, g, b]`, each 0 … 1, multiplied into the material's
`pbrMetallicRoughness.baseColorFactor` (RGB) and `VRMC_materials_mtoon.shadeColorFactor`. `[1,1,1]`
or absent leaves the material as it is. Roles and the VRoid material names they match:

| Role | Materials |
|---|---|
| `skin` | `Face_NN_SKIN`, `Body_NN_SKIN` |
| `brow` | `…FaceBrow…` |
| `eyeline` | `…FaceEyeline…` |
| `mouth` | `…FaceMouth…` |
| `eyeWhite` | `…EyeWhite…` |
| `irisL`, `irisR` | `…EyeIris…`, the avatar's **own** left eye (+X in VRM 1.0) and right eye |

When `irisL` and `irisR` differ, split each iris primitive by side (a triangle whose centroid has
x > 0 belongs to the left eye) into a primitive with the original material (right eye) and one with
a copy of it (left eye), then tint each. An editor that names eyes as the viewer sees
them, as VRoid Studio's colour menu does, shows `irisL` as **Right Eye** and `irisR` as **Left Eye**.

**With layered skin** (clarified 2026-11-18, VRMX-A D37). When the character has a skin document
(`appearance/skin/skin.json`, VRMX-A §6.3) that sets the tone, `face.colors.skin` is left at white:
the tone is an `adjust` layer there, applied to both skin textures alike. A tint written before a skin
document existed converts exactly into an `adjust` layer with `multiply`, the colour factor's own
arithmetic. Nothing in this document changes, so its version stays 7: an older reader sees a white
tint and draws the skin from `avatar.vrm`, which already carries the flattened skin.

**`face.colors.cheek`** — the blush colour. `[1,1,1]` or
absent is no blush. It's painted, not tinted: see the blush below.

Version 4 adds the colour role `hair` (the Hair page): the colour of the hair the character wears,
blended onto its textures by **overlay**, as W3C *Compositing and Blending Level 1* defines it, each
texture's alpha kept (decided 2026-11-26, #104). `[1,1,1]` or absent leaves the hairstyle as it came. The hair's materials
are those of the worn hair piece and of drawn hair (§6), and no others: not a material that merely
has "hair" in its name. In a written `avatar.vrm` each is marked with `extras.vrmxaHair: true`, so a
reader can find them again. A worn hair piece's fine-tuned textures (VRMX-A §6.5) are flattened first, and the
overlay goes over them (VRMX-A D46e).

**`face.colors.hairEmission`** — the hair's glow colour:
the emissive colour of the hair's materials (as for `hair` above). `[0,0,0]` or absent is none. While it is set,
the hairstyle's own emission texture is not used, because exported hair often carries a black
emission texture that would cancel the colour. *The editor's code accepts this role; the earlier
text did not describe it. It was added without a version raise, as an optional key an older reader
can ignore.*

### 3.3 Bone sizes

**`face.bones`** — a size multiplier on humanoid bones, applied like the body's sizes (below):

| Role | Bones | Range |
|---|---|---|
| `iris` | `leftEye`, `rightEye` | 0.7 … 1.3 |

### 3.4 Shapes

Version 2 adds `face.shapes` and the colour role `cheek`. A version-1 reader would open a
version-2 face without its nose, cheek and blush, so the version was raised. Version 1 documents
read unchanged.

**`face.shapes`** — nose and cheek controls, each −1 … 1 (0 = as the body came) except `blush`.
An exported model has its nose and cheeks baked into the mesh, so these reshape the face mesh itself:

| Key | Slider | Moves |
|---|---|---|
| `noseY` | Nose Position | the nose up / down |
| `noseSize` | Nose Size | the nose larger / smaller about its root |
| `noseWidth` | Nose Width | the nose wider / narrower |
| `noseTipY` | Nose Tip Position (Y) | the tip up / down |
| `noseTipZ` | Nose Base Prominence (Z) | the tip forward / back |
| `noseBridge` | Nose Bridge Width | the bridge wider / narrower |
| `cheekZ` | Cheekbones Position (Z) | the cheekbones forward / back |
| `cheekFull` | Full / Sunken Cheeks | the lower cheeks out / in |
| `blush` | — | the blush strength, 0 … 1 (default 0.6) |
| `canvas` | Blank Egg → Head Shape | 0 … 1 (default 1): from the blank egg head to the picked head shape |
| `headFemale`, `headMale` | Head Shape (Female) / (Male) | 0 … 1 each: the head toward female / male proportions |
| `faceRound` | Round Face | 0 … 1: a rounder face |
| `headWidth` | Head Width | the head narrower / wider |
| `headHeight`, `headDepth` | Head Height / Depth | the head taller, deeper |
| `forehead` | Forehead | the upper front of the head lower / higher |
| `cheekbone` | Cheekbone Width | the cheekbones out / in |
| `jawSize` | Jaw Size | 0 … 1: a larger jaw |
| `chinSlim` | Chin Slim | 0 … 1: a narrower lower face |
| `chinLength` | Chin Tip Up / Down | the chin shorter / longer |

### 3.5 Head shape

Version 7 adds `face.headShape` and the Face Shape controls in `face.shapes` (`canvas`, `headWidth`,
`headHeight`, `headDepth`, `forehead`, `cheekbone`, `jawSize`, `chinSlim`, `chinLength`; see the
shapes table below). A version-6 reader would open the head as Spec's own, so the version was raised.

**`face.headShape`** (version 7) — the head shape picked on Face Shape: `egg` (the blank canvas),
`round`, `oval`, `heart` or `square`; absent is `spec`, the base figure's own head. Apply: the head is
scanned from the centre into a radius map, the blank egg is fitted to it, and every point of the face
and the head part of the body mesh moves along its direction from the centre to the shape asked for
(the amounts are the reference library's own, estimated); the nose and cheek shapes then apply on top. Unknown names
are ignored (and reported).

A worn hair piece moves with the head: its points, spring chains and colliders go along their directions from the
same centre by the same ratio (VRMX-W §7, the `head` method, W35), so it keeps its gap to the scalp. The nose and
cheek shapes don't move it.

### 3.6 Applying the shapes

Apply:
1. Find the landmarks, in the face mesh's own space (the mesh whose material is `Face_NN_SKIN`):
   - the eyes are the centres of the left and right iris vertices (`…EyeIris…`), or the eye bones
     if there's no iris; `d` is the distance between them;
   - the nose tip is the most forward face-skin vertex (+Z in VRM 1.0) within 0.1 `d` of the
     middle, between 0.2 `d` and 0.85 `d` below the eyes;
   - each cheek is the most forward face-skin vertex within 0.1 `d` of the point 0.6 `d` out from
     the middle and 0.45 `d` below the eyes.
2. Move every vertex of every POSITION accessor the face mesh's primitives use by
   `deformPositions` (`src/lib/face.js`): smooth falloffs around those landmarks, sized in `d`.
   Morph targets are deltas and still apply on top.
3. Write the moved positions as a **new** accessor (with min / max) and point the primitives at it.

The falloff sizes and how far each control moves are the reference library's own (estimated). Another tool should use the same function to get the same face.

### 3.7 The blush

**The blush** — over each cheek, an ellipse in the face skin texture: centred on the cheek
vertex's UV, with radii of 0.7 × the UV spread of the face-skin vertices within 0.35 `d` of it.
The blush is its own layer coloured by **overlay** (W3C *Compositing and Blending Level 1*) and
clipped to the layer: each channel is `a < 0.5 ? 2ab : 1 − 2(1−a)(1−b)`, with `a` the cheek
layer (a neutral 0.5 grey here, so the result is the chosen colour) and `b` the blush colour. The
layer is laid over the skin with opacity `blush` at the centre, 0.6 × that halfway out and 0 at the
edge, linear between those three points in the distance from the centre measured in the ellipse's
own units (1 at its edge), and computed per pixel rather than with a canvas gradient, so every app
paints the same pixels. When written into a VRM, the blush isn't painted into the face skin image: it is a primitive
of the face mesh with a material of its own, whose alpha is `blush` (VRMX-A §6.4, D45), so the expression states can
change it.
With layered skin (VRMX-A §6.3; clarified 2026-11-18) the blush's colour and strength stay here, and it
is drawn as the first layer of the skin's band 3: above the tone, below make-up and marks.

## 4. `body`

Version 3 adds `body` (the Body page) and moves Head Size there: a version 1 or 2 `face.bones.head`
scale `s` reads as `body.headSize = (s − 1) / 0.15`.

**`body`** — the Body page, each value −1 … 1 (Bust Size −1 … 1.5, Waist Size −1 … 2), 0 = the body as it came:

| Key | Slider | At ±1 |
|---|---|---|
| `height` | Height | the whole figure ×(1 ± 0.12) (hips size) |
| `physique` | Female / Male Physique | toward +1 (male): chest skin +8 % wide, shoulders +8 %, hips skin −6 % wide, bust ×(1 − 0.6) |
| `slender` | Slender | torso, upper / lower arm and leg skin ×(1 ∓ 0.14) across |
| `headSize` | Head Size | head ×(1 ± 0.15) |
| `headWidth` | Head Narrow / Wide | head ×(1 ± 0.12) sideways |
| `chestLength` | Upper Body Length | the offsets of whatever hangs on the chest and the upper chest (upper chest, neck, shoulders, bust) ×(1 ± 0.4) up, the skin of both with them. The waist stays where it is. An item pinned there (VRMX-W §5.4) isn't stretched along: it follows its bone |
| `chestSize` | Chest Size | chest and upper-chest skin ×(1 ± 0.25) across. The bust keeps its own size (`bustSize`) |
| `neckLength` | Neck Length | head offset ×(1 ± 0.4), neck skin along it |
| `neckWidth` | Neck Width | neck skin ×(1 ± 0.25) across |
| `shoulderWidth` | Shoulder Width | upper-arm offset ×(1 ± 0.15) sideways, shoulder skin with it |
| `armLength` | Arm Length | lower-arm and hand offsets ×(1 ± 0.12), arm skin along it |
| `handSize` | Hand Size | hands ×(1 ± 0.2) |
| `bustSize` | Bust Size | first bone of each `Bust` chain ×(1 + 0.6 × the value): ×0.4 at −1, ×1.6 at 1, ×1.9 at 1.5, the top; never below 0.2 |
| `bustY` | Bust Up / Down | those bones ±1.2 cm up |
| `bustOpen` | Bust Open / Close | those bones ±1 cm outward |
| `waistLength` | Waist Length | chest offset ×(1 ± 0.25) up, spine skin with it |
| `waistSize` | Waist Size | spine skin ×(1 + 0.18 × the value) across: ×0.82 at −1, ×1.18 at 1, ×1.36 at 2, the top |
| `hipSize` | Hip Size | hips skin ×(1 ± 0.15) across, upper-leg skin half as much. The legs stay where they stand |
| `legLength` | Leg Length | lower-leg and foot offsets ×(1 ± 0.12), leg skin along it |
| `footSize` | Foot Size | feet ×(1 ± 0.18) |

Apply (`src/lib/body.js`), per node, in the node's own frame:
- **size** (whole body, head, hands, feet, bust): the node's scale, so everything under it follows;
- **length**: the node's offset from its parent;
- **width** (skin): only the skin the bone carries: the skinning transform becomes
  `world · scale · inverseBind`;
- **move** (bust): added to the node's offset.

Then lift the top node (VRoid's `Root`) so the body's lowest point stays where it was. Written into a
VRM (`bakeBody`), every vertex, normal and morph delta moves by the blended skinning transforms of its
joints; the bones keep scale 1 with their new positions, the inverse bind matrices are recomputed,
and spring colliders and the look-at offset follow their bone's size. So the file needs nothing
special to show the new shape. The amounts are the reference library's own (estimated).

## 5. `items`

**Moved for version 5 bundles (2026-11-14).** The fit of an item is still the character's, but it
is now kept with the closet: the `fitting.adjust` block of the item's entry in
`closet/closet.json`, keyed by the item's `id` (VRMX-A §7.5). A writer of a version 5 bundle does
not write `items` here. A reader that finds `items` in an older document matches each key against
the old manifest's `items[].sha256` and moves the entry to that item's `fitting.adjust`.
The five controls, their ranges and the way they are applied are unchanged, and are still defined
by the table and formula below.

Version 5 adds `items`: Outfit > Fit, how each worn item sits on this avatar.
- Key: the SHA-256 of the item file, as the version 3 or 4 manifest lists it in `items[].sha256`.
  (A version 5 `closet.json` has no such field: its `model` is the hash of the item's `model.glb`,
  a different value, and its entries are keyed by `id`.) The fit follows the item and the avatar
  together.
- The item file (`.vrmxw`) is never changed, so one garment can be fitted differently on different
  avatars, and the closet keeps a single copy. That's why fits live here and not in the .vrmxw format.
- Controls, each optional (absent = no change):

| Key | Slider | Range | Meaning |
|---|---|---|---|
| `loose` | Loose / Tight | −0.005 … 0.02 m | push each vertex out along its normal (in when negative) |
| `size` | Size | 0.9 … 1.15 | scale about the middle of the item's bounding box |
| `up` | Up / Down | ±0.03 m | move along +Y |
| `forward` | Forward / Back | ±0.03 m | move along +Z (the avatar's front) |
| `right` | Left / Right | ±0.03 m | move toward the viewer's right (−X in VRM 1.0) |

- Apply in the item's bind space (all its meshes share one centre `c`):
  `p' = c + (p + n · loose − c) · size + (−right, up, forward)`. Skinning then carries the item as
  usual. Reference: `src/lib/itemFit.js` (`fitPositions`).

## 6. `hairDesign`

Version 6 adds `hairDesign`: Hair > Design, hair drawn on the head stroke by stroke (like VRoid
Studio's freehand hair groups).

```json
"hairDesign": { "groups": [ {
  "id": "g…", "name": "Freehand Group 1", "cross": "Flat", "color": [0.42, 0.62, 0.92],
  "params": { "width": 0.018, "thickness": 0.004, "tip": 0.15, "twist": 0, "twistAt": 0.5,
              "smooth": 20, "lift": 0.003, "posX": 0, "posY": 0, "bounce": 0.35, "gravity": 0.3,
              "texWidth": 3, "highlight": 0.3, "offset": 0 },
  "strands": [ { "points": [[0.01, 0.15, 0.08], [0.012, 0.12, 0.1], …] } ] } ] }
```

- `points`: the stroke as drawn, in the **head bone's own space** (metres; the hair follows the head,
  its size and its motions). At least 2 and at most 96 points per strand; at most 300 strands per
  group and 32 groups.
- `cross`: `Diamond`, `Triangle`, `Bottomless Triangle` or `Flat` (this format's names, decided 2026-11-26, #105).
- `params`: each optional; a missing one means its default. Unknown keys are ignored and values are
  clamped to the ranges in the table below.
- Building the strand: smooth the stroke (Catmull-Rom) and resample it to `smooth` evenly spaced
  points. Along it, sweep the cross section `width` across × `thickness` out, both tapering to
  `tip` × themselves at the end. Twist it by `twist` × 2π past `twistAt`, lift it `lift` off the head,
  and move it by (`posX`, `posY`).
- `bounce` and `gravity` set how each group sways (0 bounce = stiff), live in an editor.
- **Written into `avatar.vrm`:** one mesh per group, skinned to the head bone with weight 1, with an
  MToon material carrying the strand texture below in the group's `color`, marked as hair (§3.2).
  Its sway is not written in this version: `bounce` and `gravity` act only in an editor, and a plain
  VRM app shows drawn hair still. Writing each strand as a spring chain is planned (§8).
- **The strand texture**, 64 × 256 RGBA, its first row at the strand's root, defined so every app
  draws the same hair. For the pixel in column `x` and row `y`, with the group's colour `c`:
  - `along = (y + 0.5) / 256`
  - the highlight `hl = 0.85 × max(0, 1 − |along − highlight| / 0.08)`
  - the darker root `r = 0.59 + 0.41 × along / 0.23` where `along < 0.23`, otherwise 1
  - strand lines: `n = max(1, round(texWidth × 4))`, `gap = 64 / n`, `d = (x + 0.5 − offset × gap)`
    modulo `gap` (taken positive); `line = 0.78` where `min(d, gap − d) < 1`, otherwise 1
  - each channel `round(min(1, c × line × r + hl) × 255)`, alpha 255.
  The reference library's `hairStrandTexture` computes exactly this.
- Reference: `src/lib/hairDesign.js` (`smoothStroke`, `strandMesh`), `src/three/hairDesignLive.js`;
  `vrmxa-core/src/edit/` in VRMXA Avatar Studio.

Ranges, from the editor's code (`params` first, then the three texture settings):

| Key | Setting | Range | Default |
|---|---|---|---|
| `posX`, `posY` | Position (X), (Y) | −0.03 … 0.03 m | 0 |
| `width` | Width | 0.004 … 0.06 m | 0.018 |
| `thickness` | Thickness | 0 … 0.02 m | 0.004 |
| `tip` | Tip Width | 0 … 1 | 0.15 |
| `twist` | Twist Intensity | −1 … 1 | 0 |
| `twistAt` | Twist Placement | 0 … 1 | 0.5 |
| `smooth` | Smoothness | 4 … 40 | 20 |
| `lift` | Lift from Head | 0 … 0.02 m | 0.003 |
| `bounce` | Bounce | 0 … 1 | 0.35 |
| `gravity` | Gravity | 0 … 1 | 0.3 |
| `texWidth` | Texture Width | 1 … 8 | 3 |
| `highlight` | Highlights Position | 0 … 1 | 0.3 |
| `offset` | Offset | 0 … 1 | 0 |

## 7. What changed on entering this repository

| What | Before | Now |
|---|---|---|
| Where it is in a bundle | `edits.json` at the top | `appearance/edits.json` (VRMX-A §3.3) |
| `madeOn` | the hash of the bundle's `body.vrm` | the hash of the Spec it was made on; bundles no longer contain the base |
| `items` (the fit of each item) | here, keyed by the item's SHA-256 | in the character's closet document, as each item's `fitting.adjust`, keyed by the item's `id` (VRMX-A §7.5). Closet items are always `.vrmxw` |
| Where edits are written into a model | Export body .vrm | `avatar.vrm`, on every save (VRMX-A §5.2) |
| `face.colors.hairEmission` | in the code only | described (§3.2) |
| `hairDesign` ranges | "the ranges in `hairDesign.js`" | listed (§6) |
| Drawn hair in a model, its texture | drawn by the editor on a canvas | written as §6 says, with a defined strand texture (2026-11-16) |
| Which materials `hair` colours | material names containing "hair" | the worn hair piece's and drawn hair's, marked `extras.vrmxaHair` (§3.2, 2026-11-16) |
| Blush between its three points | a canvas gradient | linear in the ellipse's units, per pixel (§3.7, 2026-11-16) |

Checked against the editor's code on 2026-11-13: the version (7), the colour roles, the bone role,
the 21 shape keys and their ranges, the six head shapes, the 20 body sliders, the five item fit
controls and their ranges, and the hair settings and limits all agree with this text.

## 8. Planned, not in version 7

| Change | Why | Effect on the version |
|---|---|---|
| ~~Painted textures by path (`appearance/textures/…`)~~ | **Withdrawn 2026-11-18** (VRMX-A D37): painted and imported skin layers have a document of their own, `appearance/skin/skin.json` (VRMX-A §6.3), as the eyes and mouth do, so the edit document gains nothing | none |
| The per-item automatic-fit switch | once planned here as `items[<sha256>].auto` | none: it is `fitting.auto` in the closet document (VRMX-A §7.5) |
| Other humanoid types | The format will open to other humanoids, each with its own base, keyed off `species` (VRMX-A §5.1). The controls here are for the human base | to be decided per species: some keys will differ |
| Drawn hair that sways in any app | each strand written as a spring chain, from `bounce` and `gravity` (§6); to be settled with the hair locks work, which already writes chains | none: the keys are unchanged; only what a writer puts in `avatar.vrm` |
| Female and male figures | Spec is gender-neutral, so every slider's 0 is the neutral figure. Two more figures are published, Spec-F and Spec-M (VRMX-A §5.1, D52), as ordinary values of the `body` sliders in `assets/spec/figures.json`: an app that offers a figure writes its values into `body`, and nothing in the document says which figure it was. For reference, measured on Spec: Bust Size +1 gives a chest close to the first Spec's (bust 71.6 cm, underbust 53.9 cm, against 71.9 and 52.7) | three keys added and one range widened (§4, 2026-12-23). The amounts of the older sliders were tuned on the first Spec and may need retuning |
