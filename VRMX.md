# VRMX — the family

**Status:** draft 0.1 (2026-12-02). Written when the VRMXA specification became one member of the VRMX family. It
says how the formats relate and which rules they share. The rules themselves are still written in the VRMX-A draft,
where they were first settled; this document names them as family rules and says where each lives. Lifting their
text here, so each format cites VRMX.md instead of VRMX-A, is the next revision (§4).

## 1. The formats

| Format | One file is | Built on | Relation to the others |
|---|---|---|---|
| **VRMX-A** `.vrmxa` | a character | a VRM 1.0 made from the base Spec, plus deltas | holds VRMX-W items in its closet |
| **VRMX-W** `.vrmxw` | an item worn or held | the [item core](shared/ITEM.md) with an equip section, fitted to Spec (W30); optionally a world form, `world.glb` (W32) | added to a VRMX-A by the closet protocol; with a world form, also lies in a scene and is taken as it is |
| **VRMX-I** `.vrmxi` | an item | the [item core](shared/ITEM.md): any glTF GLB with its metadata; colliders, joints, states and verbs optional (I20) | placed in scenes; taken only into a game's inventory |
| **VRMX-S** `.vrmxs` | a scene | the VRMX Engine's scene document, with the files it uses | holds VRMX-I items, VRMX-W items that have a world form, and VRMX-A characters, each whole and unchanged (draft 0.1, proposed) |

```mermaid
flowchart LR
  S["VRMX-S scene"] -- "places" --> I
  S -- "places" --> A["VRMX-A character"]
  S -- "places by its world form" --> W
  W["VRMX-W worn item"] -- "is a VRMX-I with an equip section" --> I["VRMX-I item"]
  I -- "written on" --> Core["item core (shared/ITEM.md)"]
  A -- "closet holds" --> W
  A -- "built on" --> Spec["Spec base (assets/spec)"]
  W -- "fitted to" --> Spec
```

## 2. Rules every format shares

F1–F6 and F8 are followed today by VRMX-A, VRMX-W and VRMX-I, as the cited sections say (VRMX-W and VRMX-I through the [item core](shared/ITEM.md), which mostly cites VRMX-A). F7 is followed by VRMX-A and VRMX-W (an item's clips are `<sha12>.vrma`). F9 applies to the formats fitted to a body, VRMX-A and VRMX-W. F10–F12 are written for VRMX-A only and are **proposed** for the family. VRMX-S 0.1 follows F1 to F8, F11 and F12 (proposed); F9 doesn't apply to a scene, and what F10 means for one isn't settled.

| | Rule | Written in |
|---|---|---|
| **F1** | **A container is a ZIP** with its JSON manifest as the first entry, deflated or stored entries, UTF-8 names, no encryption, no zip64, zeroed timestamps, no folder entries, and CRC-32 and SHA-256 checked against the manifest | [VRMX-A §3.2](vrmx-a/VRMX-A.md#32-zip-rules-unchanged-from-version-3); for items, [item core §2](shared/ITEM.md#2-container), which VRMX-W §3 and VRMX-I §3 cite |
| **F2** | **A file is untrusted input.** Entry names, inventory and sizes are checked, shared size ceilings apply, models are self-contained, nothing is run, links are not followed, text is content and never instruction. A file that breaks a rule is refused whole | [VRMX-A §3.5](vrmx-a/VRMX-A.md#35-a-bundle-is-untrusted-input), applied to items by [item core §2](shared/ITEM.md#2-container) |
| **F3** | **Files have identifiers**: a `vnd.xocialize.*+zip` MIME type and a `com.xocialize.*` type identifier per extension, meant to last | [VRMX-A §3.6](vrmx-a/VRMX-A.md#36-file-identity); [VRMX-W §3](vrmx-w/VRMX-W.md#3-container). [VRMX-I §3](vrmx-i/VRMX-I.md#3-container) (proposed, I29) |
| **F4** | **Versions.** Every manifest and document carries `format` and `version`; a missing version is 1; a reader that meets a newer version than it knows leaves that part out and says why, never applying part of it | [VRMX-A §2](vrmx-a/VRMX-A.md#2-rules-that-apply-to-every-section) rule 4 |
| **F5** | **Writers keep what they don't understand**, byte for byte: unknown entries, keys and extensions | VRMX-A §2 rule 5; for items, [item core §1](shared/ITEM.md#1-principles), [§9](shared/ITEM.md#9-extensions-and-app-data) |
| **F6** | **Licences are stated and carried**, in VRM's own terms (`meta`) where VRM has them, and never dropped or weakened. Enforcing them is left to apps | VRMX-A §2 rule 6, [§5.3](vrmx-a/VRMX-A.md#53-the-characters-details-and-origin); for items, [item core §8](shared/ITEM.md#8-licence-and-origin), which [VRMX-W §11](vrmx-w/VRMX-W.md#11-licence-and-origin) and [VRMX-I §11](vrmx-i/VRMX-I.md#11-licence-and-origin) cite |
| **F7** | **Files are named by content** (`<sha12>.<ext>`), except items, which are named by their stable `id` | VRMX-A §2 rule 2 |
| **F8** | **Two identifiers**: `id` is the thing (a character, an item) and survives every edit; a file's own identity or revision says which save it is | [VRMX-A §4.1](vrmx-a/VRMX-A.md#41-two-identifiers) (`id`, `fileId`); [item core §2](shared/ITEM.md#2-container) (`id`, `revision`) |
| **F9** | **One base per humanoid type.** Characters and worn items are described against a base named by SHA-256; today the only type (`species`) is `human` and its base is Spec | [VRMX-A §5.1](vrmx-a/VRMX-A.md#51-spec-base); [`assets/spec/`](assets/spec/README.md); [`shared/FITTING.md`](shared/FITTING.md) |
| **F10** | **Every addition has a plain default.** Whatever a format adds that the underlying model format can't hold also has a form that exports into it, so a plain VRM or glTF app always sees something sensible | VRMX-A §2 rule 8 |
| **F11** | **Data, not code.** A file says what a thing is and how it may behave; what it means in one app or game is that app's data, linked by `id` | VRMX-A §11 (memory); [item core §1](shared/ITEM.md#1-principles); [VRMX-I §1](vrmx-i/VRMX-I.md#1-principles) |
| **F12** | **The suggested environment** is three.js in a browser or a web view; VRM 1.0 for characters | [VRMX-A §13.1](vrmx-a/VRMX-A.md#131-the-suggested-environment) |

## 3. Open questions for the family

See [OPEN-ISSUES §6](OPEN-ISSUES.md#6-the-vrmx-family). V1–V3 were decided on 2026-12-02: VRMX-I is the general
item, VRMX-W is a VRMX-I with an equip section, and both are written on one shared item core (VRMX-I I20–I22,
VRMX-W W30–W31). They are written into [`shared/ITEM.md`](shared/ITEM.md) 0.1, VRMX-I 0.3 and VRMX-W 0.18, with how
they are carried out was accepted the same day (IC1–IC5, I23–I25, W32–W34). The schemas, checker and fixtures follow
them. V4 has a proposal (VRMX-I I29); V5 and a scene-only flag for a `.vrmxw` (VRMX-I Q10) are open.

## 4. Next revision

1. ~~Bring the schemas, checker and fixtures in step with the item core, VRMX-I 0.3 and VRMX-W 0.18.~~ Done
   2026-12-02. The core's keys are still written out in both schemas; a shared item-core schema is left for later.
2. Lift F1–F12 into this document as normative text, and replace each format's copy with a citation, leaving the
   old headings in place with a pointer so existing section citations still resolve.
3. ~~Give VRMX-I its file identity (F3) and VRMX-S its own once drafted.~~ Proposed: VRMX-I I29, VRMX-S S6.
4. Bring the machine-readable files' wording in step: schema descriptions, fixture notes and checker messages still
   say VRMXA, VRMXW and VRMXI.
