# Spec — the base figure

Every VRMX-A character is this model plus changes, and every VRMX-W item is fitted to it. Bundles
don't contain it: they name it by SHA-256, and apps carry a copy (VRMX-A §5.1).

## Status: the standard base

Adopted on 2026-11-16. Spec is gender-neutral, and meant as an ideal humanoid base for measuring
and testing. This is the third Spec:

| | Adopted | What changed |
|---|---|---|
| First | before 2026-11-13 | A VRoid female figure. |
| Second | 2026-11-13 | The first with its body reshaped to be gender-neutral. Same skeleton, mesh layout, materials, face shapes and expressions. |
| Third (this one) | 2026-11-16 | The second with full eye meshes and a working eye-joy shape. Body, skeleton, materials and measurements unchanged. See "The eye meshes" below. |

Spec is the base for **humans**, the only humanoid type defined so far. Other types will each
have a base of their own, listed in `bases.json` by `species` (VRMX-A §5.1).

Spec is **the baseline for measurements**: the one figure every body and every item is described
against. A female and a male figure are published beside it, as shapes of it. See "The figures" below.

## Files

| File | What |
|---|---|
| `spec.vrm` | the base model: VRM 1.0, made in VRoid Studio 2.13.0 with eye meshes from a 2.16.0 export, 54 humanoid bones, 14 expressions |
| `spec.measurements.json` | its body measurements (`vrm-body-measurements`, version 1) |
| `bases.json` | the list of bases by name, humanoid type (`species`), status and SHA-256, including retired ones |
| `figures.json` | Spec, Spec-F and Spec-M: the `body` values that make each of them from Spec, and their status |
| `spec-f.measurements.json`, `spec-m.measurements.json` | the measurements of the two figures |
| `eye-meshes-expressions.png`, `eye-meshes-coverage.png` | the second and third Spec side by side in a browser |
| `eye-meshes-build-report.json` | the numbers from building the third Spec |
| [`TEXTURES.md`](TEXTURES.md), `spec-textures.png` | Spec's 16 textures: what each does, and which parts are VRM's and which VRoid Studio's |

`spec.vrm` — 11,395,860 bytes — SHA-256
`81dadc422ad70bd4cd72f724258afad70f35685ca5c3c7162c7d432bc424c253`

## Licence

Spec carries the same licence terms as the VRM consortium's sample model
`VRM1_Constraint_Twist_Sample`: the **VRM Public License 1.0** (<https://vrm.dev/licenses/1.0/>),
with the same permissions. A VRM states them in its own `meta`:

| `meta` field | Spec and the Twist sample |
|---|---|
| `licenseUrl` | VRM Public License 1.0 |
| `avatarPermission` | `everyone` |
| `commercialUsage` | `corporation` |
| `modification` | `allowModificationRedistribution` |
| `allowRedistribution` | `true` |
| `creditNotation` | `unnecessary` |
| `allowExcessivelyViolentUsage` | `true` |
| `allowExcessivelySexualUsage` | `true` |
| `allowPoliticalOrReligiousUsage` | `true` |
| `allowAntisocialOrHateUsage` | `false` |

Author: Xocialize. `copyrightInformation`: "copyright xocialize 2026".

## How the second Spec was made from the file supplied

The model was supplied as `VRMXA_Spec.vrm` (SHA-256 `8c548557…b75c`). Four `meta` values were
changed in it, and nothing else (the third Spec carries the same values):

| `meta` field | Supplied | Here |
|---|---|---|
| `allowExcessivelyViolentUsage` | `false` | `true` |
| `allowExcessivelySexualUsage` | `false` | `true` |
| `allowPoliticalOrReligiousUsage` | `false` | `true` |
| `name` | `"Spec"` followed by a tab character | `"Spec"` |

The first three make the permissions the Twist sample's. The edit was made in the file's JSON text,
so no number was rewritten, and the binary part (meshes, textures, weights) is byte-identical to
the supplied file.

## The eye meshes

VRoid Studio cuts the iris, highlight, brow and eyeline meshes down to the character's own art when
it exports, and leaves the eyelash mesh out when its texture is blank. The second Spec was exported
that way, so most of each eye texture could never be drawn on it: art placed outside Spec's own
outlines did not show, whether brought in from another model or drawn in an eye editor.

The third Spec has VRoid's full meshes.

| Mesh | Triangles before | now | Texture the mesh draws, before | now |
|---|---|---|---|---|
| Iris | 368 | 528 | 19.3 % | 30.8 % |
| Highlight | 20 | 528 | 1.1 % | 30.7 % |
| Brow | 54 | 160 | 26.7 % | 76.9 % |
| Eyeline | 112 | 384 | 17.0 % | 71.9 % |
| Eyelash | none | 224 | none | 50.3 % |
| Eye white, skin, mouth | unchanged | | | |

![The second and third Spec with a test pattern on the eye meshes](eye-meshes-coverage.png)

**How it was made.** Spec's face is VRoid's default face. A new default model was exported from
VRoid Studio 2.16.0 with "Delete Transparent Meshes" off, which gives the full meshes for that face.
`tools/untrim-eye-meshes/build.py` first checks that the two faces are the same, then adds the
missing vertices and triangles to Spec.

- **The check.** Every one of Spec's 3,989 face vertices was found in the export, one to one, with
  the same position (after a constant 14.7 mm shift, because the two bodies differ in height), the
  same texture coordinates, weights and blend-shape movement in 55 of the 57 shapes, to within
  0.0005 mm. Every triangle Spec had is in the export.
- **What was added.** 720 vertices (4,709 now), with their blend shapes and weights as VRoid made
  them, and the triangles of the full meshes. The eyelash mesh has a blank texture and its own
  material, as in the export.
- **What was kept.** Every vertex Spec had keeps its index and all its data. Everything outside the
  face mesh is byte for byte the same: body, skeleton, textures, spring bones, expressions and the
  licence fields. The body measurements are identical.

**The eye-joy shape.** In the second Spec the blend shape `Fcl_EYE_Joy` was empty: VRoid Studio
2.13.0 wrote it with no movement, so the `happy` expression did not move the eyes, although the
left and right versions worked. The third Spec takes `Fcl_EYE_Joy` and `Fcl_ALL_Joy` from the 2.16.0
export, where they are filled in. These are the only two shapes that changed on existing vertices.

**Seen in a browser** (three.js r162 with three-vrm): at rest, blinking, half blinking, angry,
surprised, looking aside and from a three-quarter view, the two models differ by at most 16 pixels
of 378,000, all at edges. `happy` differs as intended: the eyes now close.

![The second and third Spec at rest and in four expressions](eye-meshes-expressions.png)

**Not checked:** other VRM viewers than three-vrm, and the new meshes under each of the 57 blend
shapes one by one in a picture (they were checked by number, and seven expressions by picture).

## Shape, against the first Spec

Measured with the same measurer (FITTING.md §4):

| | First Spec | Spec |
|---|---|---|
| Bust | 71.9 cm | 67.5 cm |
| Underbust | 52.7 cm | 58.6 cm |
| Waist | 50.3 cm | 51.0 cm |
| Hip | 77.4 cm | 77.1 cm |
| Shoulder breadth | 18.8 cm | 19.5 cm |
| Stature | 157.8 cm | 157.8 cm |

- 4,917 of the body's 6,578 vertices moved, by up to 23.8 mm. Legs, arms and height are unchanged.
- The joints moved by up to 5.1 mm (the arms, carried outward by the broader shoulders).
- Garments taken from avatars built on the first Spec are moved onto this one when brought in
  (FITTING.md §7).

## Measurements

`spec.measurements.json` was measured from `spec.vrm` as it is here; its `source` block names this
file's SHA-256. All 23 stations were found, with nothing missing and no warnings. Measured again
for the third Spec on 2026-11-16: every number is identical to the second Spec's, as the body did
not change. The measurer was
checked first: run on the first Spec, it reproduced that model's measurements exactly.

## The figures

Spec is published in three figures (VRMX-A §5.1, D52): **Spec**, the android; **Spec-F**, female; **Spec-M**, male. The
last two are Spec with `body` values of the edit document (EDITS.md §4), so they have her head, mesh, skeleton and
materials, and there is no model file for them. Every item stays based on Spec.

| cm | Spec | Spec-F | Spec-M |
|---|---|---|---|
| Stature | 157.8 | 167.3 | 169.1 |
| Back, neck to waist | 26.5 | 32.0 | 35.0 |
| Crotch height | 80.1 | 80.1 | 82.4 |
| Bust or chest | 67.5 | 69.8 | 84.0 |
| Under the bust | 58.6 | 57.1 | 82.7 |
| Waist | 51.0 | 53.1 | 70.0 |
| Hip | 77.1 | 82.5 | 79.9 |
| Thigh | 44.8 | 48.6 | 47.7 |
| Shoulder joints | 22.7 | 23.8 | 26.5 |

- **They were made so that sewing patterns drawn for an adult fit better.** Spec's upper body is short for that: a
  pattern scaled to her girths is about 5 cm too long in the back.
- **Spec-F** has the proportions of a published female figure that patterns are drawn for, at 0.866 of its size: within
  1 cm in all but two of the measurements compared: her knee is 1.8 cm thinner and her calf 1.4 cm thicker. Her legs
  are Spec's, 7 cm longer than that figure's.
- **What it does for a garment.** A close-fitting garment drawn for that figure had 54 places in 100 stretched by more
  than 5 % on Spec-F, against 63 on Spec, over 15 runs each (standard errors 1.9 and 1.5). Without her longer upper body
  it was no better than on Spec. A loose one showed no difference. 24 garments drawn for a stockier average body fitted her no better than Spec.
- **Spec-M is provisional.** His chest, waist and hips are a published male figure's at the same 0.866. The lengths of
  his upper body, his neck and his arms are an estimate, and no garment drawn for a man has been tried on him.
- The measurements were made with the reference library (`scripts/measure-figures.mjs` in `vrmx-core`), as Spec's were.

## If the base changes again

- the SHA-256 changes, so it is a different base (FITTING.md, A1);
- `spec.measurements.json` is measured again, and so are the figures, whose values may need fitting again;
- items are refitted to the new shape;
- `bases.json` gets a new entry, and the old one stays listed as `retired` so older files can still
  be recognised.
