# VRMX specifications

A family of open container formats for characters, items and scenes built on VRM, glTF and three.js. Every
format is a small ZIP with a JSON manifest, the models it describes, and the data a plain model file has no
place for.

| Format | Extension | What it is | Document | State |
|---|---|---|---|---|
| **VRMX-A** | `.vrmxa` | one character (avatar): a VRM built on the shared base Spec, with its appearance, closet, animations, voice and core persona. Carries a plain VRM 1.0 any VRM app can open | [`vrmx-a/VRMX-A.md`](vrmx-a/VRMX-A.md) | draft 0.38, bundle version 5 |
| **VRMX-W** | `.vrmxw` | one item a character wears or holds (clothes, hair, shoes, a hat, a sword), fitted to Spec: a VRMX-I with an equip section. With a world form, the same file lies in a scene and is taken into the closet as it is | [`vrmx-w/VRMX-W.md`](vrmx-w/VRMX-W.md) | draft 0.18, version 1 |
| **VRMX-I** | `.vrmxi` | one item: any glTF model with its metadata. Colliders, joints, states and verbs are optional, for items with behaviour (a door, a chest, a switch, a seat) | [`vrmx-i/VRMX-I.md`](vrmx-i/VRMX-I.md) | draft 0.3, a proposal |
| **VRMX-S** | `.vrmxs` | one scene: a place with everything that stands in it, its light, its sounds and its entrance, in one file | [`vrmx-s/VRMX-S.md`](vrmx-s/VRMX-S.md) | draft 0.1, a proposal |

Rules every format shares (container, untrusted input, file identity, licences, the base, versions) are listed in
[`VRMX.md`](VRMX.md). VRMX-I and VRMX-W are both written on one [item core](shared/ITEM.md): a `.vrmxi` is an item
without an equip section, a `.vrmxw` an item with one.

**Writers and readers.** VRMX Studio is the editor that makes them; the VRMX Engine (VRMXG) plays them. Any app may
read them, and most need only part of a format (see [`DEVELOPERS.md`](DEVELOPERS.md)).

## Status

**Working drafts, not ratified.** They are tested against the first set of apps (VRMX Studio, the engine, the
companion) and changed where those apps show they should be, including where an extension serves better than
the text as written. Each draft ends with a table of what is decided and what is open. Once the approach is
proven they will be hardened and versioned together.

## Naming

- In prose the formats are **VRMX-A**, **VRMX-W**, **VRMX-I** and **VRMX-S**, and the family is **VRMX**.
- **Everything machine-readable keeps its name**: the extensions (`.vrmxa`, `.vrmxw`, `.vrmxi`, `.vrmxs`), the
  manifest names (`vrmxa.json`, `vrmxw.json`, `vrmxi.json`), `format` strings (`vrmxa-edits`, `vrmxa-skin`…),
  glTF extras (`vrmxaPieces`), schema file names and `$id`s, MIME types and type identifiers
  (`application/vnd.xocialize.vrmxa+zip`, `com.xocialize.vrmxa`), the checker (`tools/check/vrmxa-spec.mjs`) and
  its rule codes. Renaming any of them would orphan existing files and the apps that read them.
- Product and repository names keep theirs too: VRMXA Avatar Studio, `vrmxa-core`, `xocialize-code/vrmxa-spec`.
- **Spec** is the base model (`assets/spec/spec.vrm`), not the specification ([OPEN-ISSUES](OPEN-ISSUES.md) G15).

## Contents

| Path | What |
|---|---|
| [`VRMX.md`](VRMX.md) | the family: rules shared by every format, and how the formats relate |
| [`vrmx-a/`](vrmx-a/) | the character: [`VRMX-A.md`](vrmx-a/VRMX-A.md), the closet protocol [`CLOSET.md`](vrmx-a/CLOSET.md), the edit document [`EDITS.md`](vrmx-a/EDITS.md), and the original outline [`OUTLINE.md`](vrmx-a/OUTLINE.md) |
| [`vrmx-w/`](vrmx-w/) | the worn item: [`VRMX-W.md`](vrmx-w/VRMX-W.md) and its outline |
| [`vrmx-i/`](vrmx-i/) | the item and its world sections: [`VRMX-I.md`](vrmx-i/VRMX-I.md) |
| [`vrmx-s/`](vrmx-s/) | the scene: [`VRMX-S.md`](vrmx-s/VRMX-S.md) |
| [`shared/ITEM.md`](shared/ITEM.md) | the item core: what every `.vrmxi` and `.vrmxw` shares (container, manifest basics, model, node names, tags, states, licence and origin) |
| [`shared/FITTING.md`](shared/FITTING.md) | Spec-fit: how a body is measured and an item adjusted to it, used by VRMX-A and VRMX-W |
| [`OPEN-ISSUES.md`](OPEN-ISSUES.md) | gaps found on review, and the family's open questions (§6) |
| [`DEVELOPERS.md`](DEVELOPERS.md) | for app developers: reading a character and an item, what to keep, how to check your work |
| [`schemas/`](schemas/) | JSON Schema 2020-12 for every manifest and section document |
| [`fixtures/`](fixtures/), [`fixtures-vrmxi/`](fixtures-vrmxi/), [`fixtures-vrmxs/`](fixtures-vrmxs/) | test files, valid and invalid, for characters, worn items, world items and scenes |
| [`conformance/`](conformance/) | the conformance kit: inputs, operations and expected results |
| [`tools/`](tools/) | the checker (`tools/check`, Node), the asset check, the VRMX-I and VRMX-S fixture generators and the eye-mesh tool |
| [`assets/spec/`](assets/spec/) | the base model Spec, its measurements, the list of bases, and the figures Spec-F and Spec-M |

Model files are kept in Git LFS (`.gitattributes`). Install it before cloning (`git lfs install`).

## Checking

```sh
python3 tools/check-assets.py
cd tools/check && npm ci
node vrmxa-spec.mjs schemas
node vrmxa-spec.mjs fixtures
node vrmxa-spec.mjs fixtures --dir ../../fixtures-vrmxi && node ../make-vrmxi-fixtures/make.mjs --check
node vrmxa-spec.mjs fixtures --dir ../../fixtures-vrmxs && node ../make-vrmxs-fixtures/make.mjs --check
node vrmxa-spec.mjs kit
```

## Where this came from

This repository succeeds the VRMXA specification (`xocialize-code/vrmxa-spec`, private), copied from its commit
`bde6964` on 2026-12-02 without its history. Its tracked files came over
unchanged except the Markdown, which was moved into a folder per format with the formats renamed in prose. VRMX-I
and VRMX-W were then rewritten on the item core (VRMX-I 0.3, VRMX-W 0.18); every section heading kept its number
except VRMX-I §9, renamed "Taking an item". Section numbers and decision ids (D1–D40, W1–W29, I1–I19, G1–G24) are
unchanged, so a citation such as "VRMXA §3.5" now
reads "VRMX-A §3.5" and points at the same text. The old repository stays as it was.

| Was | Is |
|---|---|
| `VRMXA-base-draft.md` | `vrmx-a/VRMX-A.md` |
| `VRMXA.md` | `vrmx-a/OUTLINE.md` |
| `CLOSET.md` | `vrmx-a/CLOSET.md` |
| `EDITS.md` | `vrmx-a/EDITS.md` |
| `VRMXW-base-draft.md` | `vrmx-w/VRMX-W.md` |
| `VRMXW.md` | `vrmx-w/OUTLINE.md` |
| `VRMXI-base-draft.md` | `vrmx-i/VRMX-I.md` |
| `FITTING.md` | `shared/FITTING.md` |
| everything else | the same path |

JSON files, schemas, fixture files and code were not touched (the READMEs inside `schemas/`, `fixtures/`, `fixtures-vrmxi/`, `conformance/` and `assets/` were renamed in prose and their links updated, like the other Markdown); the JSON descriptions and checker messages still say "VRMXA §…" and
`VRMXI-base-draft.md` in places (the VRMX-I generator writes that name into `fixtures-vrmxi/expected.json`, and
`--check` compares byte for byte).

## Licences

- **Specification text:** CC-BY-4.0.
- **The base model** (`assets/spec/spec.vrm`): VRM Public License 1.0.
- **The checker** (`tools/check/`) **and the VRMX-I and VRMX-S fixture generators** (`tools/make-vrmxi-fixtures/`, `tools/make-vrmxs-fixtures/`): MIT.
- **The test files:** VRM Public License 1.0, as Spec.

See [`LICENSE.md`](LICENSE.md).
