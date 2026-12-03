# Spec's textures

What is inside `spec.vrm`'s 16 images, what each one does, and which parts come from the VRM specification and
which from VRoid Studio, the app Spec was made in. Read from the file itself on 2026-11-18 (the third Spec, sha256
`81dadc42…c253`, generator "VRoid Studio-2.13.0"). This is a description, not a rule of the format.

![Spec's textures, in the order of the table below](spec-textures.png)

*Read left to right, top to bottom. Transparent areas show as grey.*

## The short answer

- **The VRM specification defines the slots, not the pictures.** glTF, which VRM is built on, gives a material a
  base colour, a normal map and an emission map. VRM's toon material, MToon (`VRMC_materials_mtoon`), adds more
  slots: a shade colour map, a shading shift, a matcap, a rim map, an outline width mask and a UV animation mask.
  VRM's metadata (`VRMC_vrm.meta.thumbnailImage`) adds the model's thumbnail. The specification says what each slot
  does to the drawing. It doesn't say how many textures a model has, what they're called, how they're laid out, or
  which parts of the body get their own material.
- **Everything else is VRoid Studio's choice:**
  - the split of the face into seven materials (skin, mouth, eye white, iris, highlight, brow, eyeline) and an eyelash
    one;
  - the names (`N00_000_00_Face_00_SKIN`, and images `_01` to `_11`);
  - the texture layouts (the face and body UV maps that most VRoid models share);
  - the same picture used for both the lit and shaded colour;
  - the tiny 8×8 placeholder images that fill slots a material doesn't use;
  - the outline mask that keeps outlines off the eyes and mouth.
  
  Other apps (VRM exporters for Blender and Unity, other avatar makers) make different choices. They follow the same
  specification, but with their own layouts and names.

## The 16 images

| # | Image (index, name) | Size | Used by (material, slot) | What it is |
|---|---|---|---|---|
| 1 | 5 `_04` | 1024² | Face skin: base colour and shade | The face's skin: its colour, the blush on the cheeks, the nose and mouth lines, the ears. The pink ovals are where the eye openings are |
| 2 | 10 `_10` | 1024² | Body skin: base colour and shade | The body's skin, laid out flat in VRoid's body layout (torso in the middle, arms, legs, hands and nails at the bottom). Very light detail: nipples, navel, joints |
| 3 | 6 `_05` | 1024² | Face skin: normal map | The face's surface detail. Almost flat (the even blue), so the face shades smoothly |
| 4 | 11 `_11` | 2048² | Body skin: normal map | The body's surface detail: collarbones, nipples, navel, knuckles, fingernails. The largest image, 2.7 MB of the 3.8 MB of pictures |
| 5 | 0 `_01` | 512² | Mouth: base colour and shade | Inside the mouth: teeth (white), gums and tongue (pink), the mouth's back (red) |
| 6 | 3 `_02` | 1024×512 | Iris: base colour and shade | Both irises side by side, with their pupils and the light inside them. Transparent around them |
| 7 | 4 `_03` | 1024×512 | Eye highlight: base colour and shade | The white catch-lights drawn over the irises, the sparkle in the eyes. Mostly transparent |
| 8 | 7 `_06` | 1024×512 | Eye white: base colour and shade | The whites of both eyes, darker at the top where the eyelid shades them |
| 9 | 8 `_07` | 1024×256 | Brow: base colour and shade | The eyebrows. Spec's are pale grey; brow editing changes this picture |
| 10 | 9 `_09` | 1024×256 | Eyeline: base colour and shade | The upper eyelid lines (the dark line along each eye), with small light patches for the eyelid crease |
| 11 | 15 `Eyelash_blank` | 1024×256 | Eyelash: base colour and shade | Empty (fully transparent). VRoid gives the eyelash mesh a blank picture when the character has no lashes. It came into Spec with the full eye meshes from VRoid Studio 2.16.0 (README, "The eye meshes") |
| 12 | 14 `N00_000_00_Face_00_out` | 256² | Face skin: MToon outline width mask | Where the face may have an outline: white is full width, black none. Keeps the outline off the eyes, nose and mouth so it only shows around the face's edge |
| 13 | 12 `Thumbnail` | 2048² | `meta.thumbnailImage` | The model's picture for apps and file browsers (the Finder thumbnail). VRM asks for a square, ideally 1024²; VRoid writes 2048² |
| 14 | 2 `Shader_NoneNormal` | 8×8 | Seven face materials: normal map | A flat normal (RGB 127, 127, 255). Same as no normal map: a placeholder |
| 15 | 1 `Shader_NoneBlack` | 8×8 | Every material: emission; five: matcap | Pure black. As emission it adds no glow, and as a matcap it adds nothing. A placeholder |
| 16 | 13 `MatcapWarp` | 8×8 | Skin, brow, eyeline, eyelash: MToon matcap | Also pure black, so it adds nothing either. VRoid fills the matcap slot with it; a model with a real matcap (shiny hair, metal) would have a picture here |

Image index 8 is not missing: the names skip `_08`, but the images are numbered from 0 with no gap. VRoid most likely
gave `_08` to the eyelash texture and left it out of the first export, which had no eyelash mesh.

## How the materials use them

Spec has 9 materials on 2 meshes (the face and the body). All 9 are MToon, and all 9 also carry `KHR_materials_unlit`
so that an app without MToon still draws the colours flat, as VRM recommends.

| Material | Pictures | How it's drawn |
|---|---|---|
| Body skin `N00_000_00_Body_00_SKIN` | `_10`, `_11`, outline | Cut-out (MASK); outline in world units |
| Face skin `N00_000_00_Face_00_SKIN` | `_04`, `_05`, the outline mask | Cut-out, double-sided; outline in world units, masked |
| Mouth `…_FaceMouth_00_FACE` | `_01` | Cut-out |
| Eye white `…_EyeWhite_00_EYE` | `_06` | Cut-out |
| Iris `…_EyeIris_00_EYE` | `_02` | See-through (BLEND), drawn 2 places early (render queue −2) |
| Highlight `…_EyeHighlight_00_EYE` | `_03` | See-through, double-sided, drawn just before the rest (−1) |
| Brow `…_FaceBrow_00_FACE` | `_07` | See-through, double-sided |
| Eyeline `…_FaceEyeline_00_FACE` | `_09` | See-through, double-sided, −2 |
| Eyelash `…_FaceEyelash_00_FACE` | `Eyelash_blank` | See-through, double-sided |

- **Lit and shaded colour.** MToon draws each surface between a lit colour (`baseColorTexture` × `baseColorFactor`)
  and a shade colour (`shadeMultiplyTexture` × `shadeColorFactor`). VRoid puts the same picture in both slots and tints
  the shade: the skin's `shadeColorFactor` is (0.93, 0.62, 0.71), a pink, which is why shadows on VRoid skin are pink.
  The eye parts use white, so they don't darken.
- **The order of the eye layers.** The see-through parts stack: eye white, then iris and eyeline (−2), then highlight
  (−1). That keeps the catch-light on top of the iris and the lashes and lines over both.
- **Spring bones, expressions and the eye shapes** aren't textures. They live in the model's own data: the face's 57
  blend shapes move the eye and mouth meshes over these same pictures.

## What VRMX-A does with them

- **Skin colour and blush** (APP-2) edit the face and body skin pictures (`_04`, `_10`).
- **The eye editor** (EYE, coming later) replaces the iris, highlight, eye white, brow, eyeline and eyelash pictures, as
  layers flattened by the one flattener (REF-10).
- **Importing a texture from another model** (IMP-13 to IMP-16) copies it onto Spec when its layout matches VRoid's,
  which is true for 74 % of VRoid models (trial T-3). Otherwise it moves the picture onto Spec's layout by geometry.
- **The full eye meshes** of the third Spec exist so that art outside Spec's own outlines can still be drawn: before,
  most of each eye picture could never show (README, "The eye meshes"; PRD OQ-14).
- **The thumbnail** is what Quick Look shows for `spec.vrm` in Finder.

## Sources

- The file: read with the vrm skill's inspector and a script listing every image, texture and material slot.
- `VRMC_materials_mtoon-1.0`: shade colour, shading shift, matcap ("when undefined, sampled as 0.0"), outline width
  mask ("the G component"), and the unlit fallback.
- `VRMC_vrm-1.0/meta.md`: `thumbnailImage` (square, 1024² preferred).
- glTF 2.0: `baseColorTexture`, `normalTexture`, `emissiveTexture`.
