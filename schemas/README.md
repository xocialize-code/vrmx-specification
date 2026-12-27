# Schemas

JSON Schema 2020-12 for every manifest and section document the drafts define
([OPEN-ISSUES](../OPEN-ISSUES.md) P2; VRMXA Avatar Studio PRD REF-4). They follow `vrmx-a/VRMX-A.md` 0.35,
`vrmx-w/VRMX-W.md` 0.17, `FITTING.md` 0.6 and `EDITS.md` version 7, including the details settled while they were
written (VRMX-A D36, VRMX-W W28, FITTING §12.3) and the appearance editors' layers (VRMX-A D37, VRMX-W W29). If a draft and a schema disagree, the draft wins and the schema is a bug. On 2026-12-02 VRMX-I (0.3) and VRMX-W (0.18) were rewritten on the item core (`shared/ITEM.md`), and `vrmxi.schema.json` and `vrmxw.schema.json` follow them; `vrmxw.schema.json` refers to `vrmxi.schema.json` for the world sections and `madeWith`.

| Schema | Checks | Drafts |
|---|---|---|
| [`vrmxa.schema.json`](vrmxa.schema.json) | the bundle manifest, `vrmxa.json` (bundle version 5) | VRMX-A §4, §4.1, §5.1, §5.2 |
| [`vrmxa-edits.schema.json`](vrmxa-edits.schema.json) | the edit document, `appearance/edits.json` (versions 1 to 7) | EDITS.md |
| [`vrm-body-measurements.schema.json`](vrm-body-measurements.schema.json) | measurements: Spec's `spec.measurements.json` and a bundle's `appearance/measurements.json` | FITTING §4.5; VRMX-A §6 |
| [`vrmxa-eyes.schema.json`](vrmxa-eyes.schema.json) | eye states and their layers over the six eye targets, `appearance/eyes/eyes.json` | VRMX-A §6.0, §6.1 |
| [`vrmxa-mouth.schema.json`](vrmxa-mouth.schema.json) | mouth states, `appearance/mouth/mouth.json` | VRMX-A §6.0, §6.2 |
| [`vrmxa-skin.schema.json`](vrmxa-skin.schema.json) | the skin's layers, `appearance/skin/skin.json` | VRMX-A §6.0, §6.3 |
| [`vrmxa-textures.schema.json`](vrmxa-textures.schema.json) | a worn item's fine-tuned textures, `appearance/tuned/textures.json` | VRMX-A §6.0, §6.5, D46 |
| [`vrmxa-state.schema.json`](vrmxa-state.schema.json) | an expression state, `appearance/states/<state>/state.json` | VRMX-A §6.4, D42 |
| [`vrmxa-state-aliases.schema.json`](vrmxa-state-aliases.schema.json) | the shared alias table of expression states, `vrmx-a/state-aliases.json` | VRMX-A §6.4, D42 |
| [`vrmxa-closet.schema.json`](vrmxa-closet.schema.json) | the closet document, `closet/closet.json` | VRMX-A §7.3–§7.5 |
| [`vrmxa-animations.schema.json`](vrmxa-animations.schema.json) | clips and sets, `animations/animations.json` | VRMX-A §8 |
| [`vrmxa-motion-edit.schema.json`](vrmxa-motion-edit.schema.json) | a corrected clip's edit document: only its `format` and `version`, since its contents are the writing app's (OPEN-ISSUES G18) | VRMX-A §8.4, D34 |
| [`vrmxa-voices.schema.json`](vrmxa-voices.schema.json) | voices, `voice/voices.json` | VRMX-A §9 |
| [`vrmxa-word-timings.schema.json`](vrmxa-word-timings.schema.json) | a voice clip's word timings, for lip sync, `voice/clips/<sha12>.timings.json` | VRMX-A §9.2, D40 |
| [`vrmxa-persona.schema.json`](vrmxa-persona.schema.json) | the core persona's exchange form (`format: vrmxa-persona`). In a bundle the persona is in `character.sqlite`, whose schema is the exact SQL of VRMX-A §12 | VRMX-A §10.1 |
| [`vrmxa-pieces.schema.json`](vrmxa-pieces.schema.json) | the pieces merged into `avatar.vrm`, the glTF root's `extras.vrmxaPieces`, and the terms of imported layers | VRMX-A §5.2, §6.0, D33, D37 |
| [`vrmxa-hidden.schema.json`](vrmxa-hidden.schema.json) | skin hidden under worn items: a skin material's `extras.vrmxaHidden` in `avatar.vrm` | VRMX-A §5.2, D37 |
| [`vrmxa-pressed.schema.json`](vrmxa-pressed.schema.json) | hair pressed under a hat: a hair material's `extras.vrmxaPressed` in `avatar.vrm` | VRMX-A §5.2, D53 |
| [`vrmxa-cloth.schema.json`](vrmxa-cloth.schema.json) | how stiff a garment's fabric is: a material's `extras.vrmxaCloth` in an item's `model.glb`, and in `avatar.vrm` | VRMX-W §5, W61 |
| [`vrmxw.schema.json`](vrmxw.schema.json) | the item manifest, `vrmxw.json` (item format version 1) | VRMX-W §4–§11 |
| [`vrmxi.schema.json`](vrmxi.schema.json) | the item manifest, `vrmxi.json` (game item format version 1, draft 0.3); findings are `schema.vrmxi` | VRMX-I §4–§12; item core §3 |
| [`vrmxs.schema.json`](vrmxs.schema.json) | the scene document in both forms, a project's and a container's (scene format version 1, draft 0.3); findings are `schema.vrmxs` | VRMX-S §4–§11 |
| [`vrmxs-container.schema.json`](vrmxs-container.schema.json) | the same as `vrmxs.json` in a container: what a scene that is passed on needs besides | VRMX-S §4 |
| [`vrmxa-bases.schema.json`](vrmxa-bases.schema.json) | the list of published bases, `assets/spec/bases.json` | VRMX-A §5.1 |
| [`vrmxa-figures.schema.json`](vrmxa-figures.schema.json) | the published figures, `assets/spec/figures.json` | VRMX-A §5.1, D52 |
| [`defs.schema.json`](defs.schema.json) | shared pieces: identifiers, hashes, times, tags, slots, item types, VRM 1.0's humanoid bones, the licence block, clips and sets, and the layers the appearance editors share (a layer, a fill, a layer's source, `baked.of`) | VRMX-A §6.0 |

**Annotations.** Besides standard keywords, a node may carry three annotations, which validators ignore:

- `x-rule`: the rule, in plain words.
- `x-section`: where the drafts state it.
- `x-severity`: how a breach is reported. Absent means it is an error, and the file is refused. `warning` and `info`
  mark what a reader is told to accept and report, such as an edit value it clamps or a key it ignores
  ([EDITS §1](../vrmx-a/EDITS.md#1-versions-and-reading-rules)).

`tools/check/lib/validate.js` reports each finding with the nearest of each annotation along the schema path it failed
on.

**What the schemas can't see.** A schema checks one document. Some rules span files and are checked beside the schemas
by [`tools/check`](../tools/check) and the reference library: a base is published, the closet's invariants C2 to C7, a
clip or picture is present with its hash, a set's clips are in `clips`, an item's sets require its own tags, and the
model rows of [VRMX-W §13](../vrmx-w/VRMX-W.md#13-checks).

**Ids.** Each schema's `$id` is
`https://github.com/xocialize-code/vrmxa-spec/raw/main/schemas/<file>`, an identifier the others refer to it by. The
schemas refer to one another by relative path, so load them all together.

**Unknown keys** are allowed almost everywhere: a writer keeps what it doesn't understand
([VRMX-A §2](../vrmx-a/VRMX-A.md#2-rules-that-apply-to-every-section) rule 5;
[VRMX-W §4](../vrmx-w/VRMX-W.md#4-manifest-vrmxwjson)). The edit document reports them as notes, as EDITS §1 asks.

**Validator.** `tools/check` uses [`@cfworker/json-schema`](https://github.com/cfworker/cfworker/tree/main/packages/json-schema)
4.1.1 (MIT), pinned exactly. It interprets schemas without generating code, so the same validator runs in Node and in a
browser page under a strict content security policy, where the reference app uses it.

**Licence.** The schemas are under CC-BY-4.0, with the specification's text; `tools/check` is under MIT
([`LICENSE.md`](../LICENSE.md)).
