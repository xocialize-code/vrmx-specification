# VRMX specifications: folder contract

## What this is

The VRMX family of open container formats: **VRMX-A** (`.vrmxa`, characters), **VRMX-W** (`.vrmxw`, worn and held
items), **VRMX-I** (`.vrmxi`, items) and **VRMX-S** (`.vrmxs`, scenes, draft 0.1). Start with `README.md`
(the family, naming, the old-to-new path table), `VRMX.md` (the rules every format shares) and `shared/ITEM.md` (the
item core: a `.vrmxi` is an item without an equip section, a `.vrmxw` one with).

It succeeds the VRMXA specification (`../../VRMXA_Specification`, remote `xocialize-code/vrmxa-spec`), copied from
its commit `bde6964` on 2026-12-02. That repository stays as it was: never edit it from here.

**Repository: public [xocialize-code/vrmx-specification](https://github.com/xocialize-code/vrmx-specification),
`main`** (2026-12-02, the operator's word). It starts from a fresh first commit: the old repository's history stays in
`xocialize-code/vrmxa-spec` (private). Being public, nothing third-party, private or personal is committed, and
anything published from here (a tag, a release, IANA registration) is still the operator's word. **No bridge area
yet:** the index reads this folder as project `vrmx-specification`; which area answers for it is not decided (until it
is, ask the operator). Don't mint an area id or record ids by hand.

## How the drafts are written

- **Working drafts, not ratified.** They change as VRMX Studio, the engine and the companion are built. Where an
  app shows an extension or a change serves better than the text, propose it; don't bend the app to the text.
- **Decisions are recorded where they are made.** Each draft ends with a decision table (VRMX-A D1–D49, VRMX-W
  W1–W59, VRMX-I I1–I33 and open questions Q1–Q11, VRMX-S S1–S9 and open questions SQ1–SQ4, item core IC1–IC5). V1–V3 and IC1–IC5, I23–I25, W32–W34 are the operator's (2026-12-02), W35 the operator's (2026-12-05); W36 (`origin.withHair`, proposed 2026-12-06) is the operator's, accepted as written 2026-12-12; W37 (a garment built again from its source, 2026-12-08) is the operator's, with how it is written proposed for review; D41 (the turn in `fitting.adjust`, 2026-12-06) records how the rotation the operator asked for in the Avatar Editor plan (its decision 11) is written; D42 (the seven expression states, 2026-12-06) is the operator's, with its D42a–i written as proposed for review; D43 (a state's own eyes document in its folder, 2026-12-06) D44 (its own mouth document, likewise) and D45 (a state's blush in `avatar.vrm`, accepting D42e) are the operator's; D46 (a fine-tuned texture is a layer target with its own document, 2026-12-06) is the operator's, and so are D46a–e, how it is written (proposed, then accepted as written the same day); W38–W43 (what is built over what is worn, an item's own nodes that follow humanoid bones, a tail that bends, a top worn in or out; 2026-12-08 to 2026-12-11) were each proposed for review and are the operator's, accepted as written 2026-12-12, with FITTING.md §5.8 rules 6 to 8; D47 (an outfit holds clothes only, 2026-12-11) is the operator's, and so are D47a–e, how it is written (accepted as written 2026-12-12); D48 (legwear may be worn under a skirt or a dress, 2026-12-12) is the operator's, and so are D48a–e and VRMX-W W44, how it is written (accepted as written 2026-12-12, in force); W53 (what is worn over a garment with no source is built over its mesh, 2026-12-22) was proposed for review and is the operator's, accepted the same day with a top made to go over a top added; W54 (a robe or an apron made to swing keeps still over a dress or a skirt that does not, 2026-12-22) was proposed and is the operator's, accepted the same day. A settled question is written into the draft it affects, given the
  next id in that table, and marked in `OPEN-ISSUES.md`. Raise a draft's version in its status line.
- **Section numbers and decision ids are stable.** Other repositories cite them ("VRMX-A §3.5", "D24"). When text
  moves, leave the old heading with a one-line pointer.
- **Operator decisions and our proposals are kept apart.** A row says who decided it and when; what a draft
  proposes to carry a decision out goes in a "proposed, for review" table with its alternative named.
- **Product notes are input, not decisions.** `../vrmx-studio/Docs/Notes/VRMX Studio Notes.md` describes the
  formats loosely and in places differently from the drafts (OPEN-ISSUES §6, V1–V5). Settle a difference with the
  operator; don't let notes silently overturn a closed decision.
- Plain, short sentences in our own words. Where a draft relies on an outside spec (VRM 1.0, glTF, KHR extensions),
  cite it rather than copying it.

## Naming

Prose says VRMX-A, VRMX-W, VRMX-I, VRMX-S. **Anything machine-readable keeps its spelling**: extensions, manifest
names (`vrmxa.json`), `format` strings (`vrmxa-skin`), glTF extras (`vrmxaPieces`), schema names and `$id`s, MIME
types and UTIs, the checker and its rule codes, and product and repository names (VRMXA Avatar Studio,
`vrmxa-core`). Renaming one orphans files already written.

## Layout

| Path | What |
|---|---|
| `VRMX.md` | the family and its shared rules F1–F12 |
| `vrmx-a/` | `VRMX-A.md`, `CLOSET.md` (closet protocol), `EDITS.md` (edit document), `OUTLINE.md` |
| `vrmx-w/`, `vrmx-i/`, `vrmx-s/` | one draft each |
| `shared/ITEM.md` | the item core, shared by VRMX-I and VRMX-W |
| `shared/FITTING.md` | Spec-fit, used by VRMX-A and VRMX-W |
| `schemas/`, `fixtures/`, `fixtures-vrmxi/`, `fixtures-vrmxs/`, `conformance/` | JSON Schemas, test files, the conformance kit. Paths are fixed: the checker finds them relative to the root |
| `tools/` | `check/` (Node checker), `check-assets.py`, `make-vrmxi-fixtures/` (regenerates `fixtures-vrmxi/`), `make-vrmxs-fixtures/` (`fixtures-vrmxs/`, out of the items of the former), `untrim-eye-meshes/` |
| `assets/spec/` | the base model Spec (VRM Public License 1.0), its measurements and `bases.json` |

`.vrm`, `.vrma`, `.vrmxa`, `.vrmxw`, `.vrmxi`, `.vrmxs` and `.glb` are Git LFS files. The old repository's `reference/`
folder (working material, third-party specs) is not copied and stays out of any repository here.

## Checks

Run after any change to schemas, fixtures, tools or `assets/` (all must pass):

```sh
python3 tools/check-assets.py
cd tools/check && npm ci && node vrmxa-spec.mjs schemas && node vrmxa-spec.mjs fixtures \
  && node vrmxa-spec.mjs fixtures --dir ../../fixtures-vrmxi && node ../make-vrmxi-fixtures/make.mjs --check \
  && node vrmxa-spec.mjs fixtures --dir ../../fixtures-vrmxs && node ../make-vrmxs-fixtures/make.mjs --check \
  && node vrmxa-spec.mjs kit
```

`fixtures-vrmxi/` is generated: change `tools/make-vrmxi-fixtures/make.mjs` and rerun it, never the files by hand. So is
`fixtures-vrmxs/`, which holds those items: rerun `tools/make-vrmxs-fixtures/make.mjs` after them.
After editing Markdown, check that relative links and anchors resolve, then refresh the index with `bridge ingest`
and `bridge embed`.

## Rules

- Never publish (a public repository, a tag, a release, IANA registration) without the operator's word.
- Commit by path, never `git add -A`.
- Specification text is CC-BY-4.0, tools are MIT, Spec is VRM Public License 1.0 (`LICENSE.md`). Third-party
  material is cited, never copied in.
- Cross-project asks go through the bridge (`bridge ask`), as in `../../CLAUDE.md`.
