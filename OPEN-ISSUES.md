# Open issues

**Status:** started 2026-11-13, from a review of `vrmx-a/VRMX-A.md` and `vrmx-w/VRMX-W.md`
after their decision tables were closed. Revised 2026-11-14 after the first use cases were reviewed
(§4). Each gap has a suggested fix. Those marked decided are written into the drafts; the rest are
open.

When an issue is settled, write the outcome into the draft it affects and mark it here.

---

## 1. Gaps that affect the format

| | Gap | Why it matters | Suggested fix | Affects |
|---|---|---|---|---|
| **G1** | ~~A run-time app can't undress the character.~~ **Decided 2026-11-14.** | | Taking an item off, like any change to what is worn, takes an app that implements the fitting code. This is the central rule of the closet protocol (`CLOSET.md`), and it holds for game engines: an item equipped in a game is fitted like any closet item. An app that can't fit can still add items to the closet as spares. | `CLOSET.md`; VRMX-A §7.6, §13 |
| **G2** | ~~Two apps writing one character.~~ **Decided 2026-11-14.** | | The format doesn't merge. Each copy holds only what it contains; an app loads one file per character at a time; bringing copies together is done by hand in an editor (VRMX-A §4.1; `CLOSET.md` §6). | VRMX-A §4.1 |
| **G3** | ~~Sharing a character shares a clonable voice.~~ **Decided 2026-11-14.** | | A voice carries a VRM-style licence block, as items do, and a real person's voice says who it is and how they agreed. With VRM's defaults a voice may not be passed on. Honouring it is left to apps (VRMX-A §9.3, D19). | VRMX-A §9.3 |
| **G4** | ~~No rule for combining licences.~~ **Decided 2026-11-14.** | | Licences are stated and carried, never stripped; enforcing them is left to apps, as with VRM. A character's own details and permissions are in `avatar.vrm`'s VRM metadata, and each character sets its own (VRMX-A §5.3). Items carry a VRM-style `meta` block (VRMX-W §11). | VRMX-A §5.3; VRMX-W §11 |
| **G5** | ~~Bundles are untrusted input.~~ **Decided 2026-11-14.** | | The suggested rules are adopted as VRMX-A §3.5, and apply to items too: entry names and sizes checked, the database opened defensively and holding only the specified tables, models self-contained, nothing run, links not followed, text treated as content. | VRMX-A §3.5; VRMX-W §3, §13 |
| **G6** | ~~Embeddings are packed but model-specific.~~ **Closed 2026-11-14.** | | Memory, with its embeddings, is no longer in the bundle (VRMX-A §11). | |
| **G7** | ~~Who "the user" is across apps.~~ **Closed 2026-11-14.** | | Memory is each app's own data, so each app knows its own users. Apps should key their data by user and character together (VRMX-A §4.1). | |
| **G8** | ~~Recolouring an item per character.~~ **Decided 2026-11-14.** | | No tint and no variants. One variant of an item exists at a time: an item can be changed from red to black and stays the same item, and a second colour is a second item (VRMX-W §3, W12; `CLOSET.md` §5.11). | VRMX-W §3 |

## 2. Smaller gaps

| | Gap | Suggested fix | Affects |
|---|---|---|---|
| **G9** | ~~Moving a character to a new base.~~ **Decided 2026-11-14.** | Out of scope for the specification. The app accommodates and corrects for a changed base; fine-tuning will probably need revisiting. Noted for the reference app (§5; VRMX-A D21). | VRMX-A §5.1 |
| **G10** | **Layered motion.** Holding a sword while walking needs upper-body and full-body clips to combine. | A `mask` per clip or slot: full body, upper body, hands, face. | VRMX-A §8 |
| **G11** | **Two-handed items and item-to-item attachment.** A staff needs an off-hand grip; a sword stowing into a scabbard attaches to another item, not a bone. | Grip points in the item manifest, and a state that can name another item's attach point. | VRMX-W §8 |
| **G12** | ~~**Custom expressions.**~~ **Decided 2026-12-06 for still faces (VRMX-A D42, §6.4):** `confused`, `love` and `scared` are written into `avatar.vrm` as VRM custom expressions, and every expression state's face is a VRM expression. Animated expressions (a wink) are still open. Only VRM's five emotions are available. A companion app will want a wink or a smirk. Eye states and mouth states (VRMX-A §6.1, §6.2) now cover still looks, as VRMX-A's own; expressions that are animated, or that a plain VRM app can show, are still open. | Named expressions built from Spec's face shapes, stored with the appearance and written into `avatar.vrm` as VRM custom expressions. A mouth state that changes only the mesh could be written out this way too. | VRMX-A §6, §10.1; EDITS |
| **G13** | ~~Performance.~~ **Decided 2026-11-14.** | Out of scope. How many characters an engine can show is left to apps. A crowd can be made by cloning, each clone with its own `id` (VRMX-A §4.1). | |
| **G14** | ~~**File identity.** MIME types, macOS type identifiers and thumbnail sizes are undefined.~~ **Decided 2026-11-18 (VRMX-A D37, §3.6; VRMX-W W29, §3):** `.vrmxa` is `application/vnd.xocialize.vrmxa+zip` and `com.xocialize.vrmxa`, its open folder form `com.xocialize.vrmxa-folder`, `.vrmxw` is `application/vnd.xocialize.vrmxw+zip` and `com.xocialize.vrmxw`, and `.vrm` is `org.vrm-consortium.vrm`, declared as an imported type (SPEC-QUESTIONS #86). Thumbnail sizes were not part of the decision: `thumbnail.png` keeps the rules it has (VRMX-A §3.3, D30). | Define them. The app's PRD needs them for opening files, previews and sharing. | VRMX-A §3; VRMX-W §3 |
| **G15** | **The word "Spec".** It means both the base model and the specification. | A distinct name for the base figure. | all |
| **G16** | ~~Female and male presets.~~ **Decided 2026-11-14, and again 2026-12-23.** | Spec-F and Spec-M are published beside Spec, as shapes of her (VRMX-A D52). The first decision was none in the specification (D14). Open: Spec-M's lengths are an estimate until a male figure with all its measurements is at hand. | VRMX-A §5.1 |
| **G17** | ~~The version number is already taken.~~ **Decided 2026-11-14.** | The new layout is bundle version 5. Versions 2 to 4, the last being version 3 plus animations, are read as earlier forms (VRMX-A §1, D22). | VRMX-A §1 |
| **G18** | ~~Editable motion.~~ **Decided 2026-11-17** (VRMX-A D34), from building clip correction. The animation editor keeps a motion's changes beside the baked clip, so it can be edited again. | A corrected clip is a new baked clip that names its original (`clips[].derivedFrom`) and may carry an edit document beside it (`clips[].edit`, `animations/edits/<sha12>.json`, format `vrmxa-motion-edit`), ignored by apps that only play and kept byte for byte by other writers. The original stays while an edit document refers to it. **Still open:** the edit document's contents, which are the writing app's until the format is specified (today Avatar Studio's list of corrections, each with the figure it solves on). | VRMX-A §8.1, §8.4 |
| **G19** | **Other humanoid types (future).** The `species` key is in place (VRMX-A D24). What each type needs is not specified: its base, its measurement stations, its body and face controls, and parts humans don't have. | Specify one type end to end when the first is needed, and generalise from it. | VRMX-A §5.1; FITTING §4; EDITS |
| **G20** | **Expressive states beyond the eyes and mouth.** *Partly decided 2026-12-06 (VRMX-A D42, §6.4):* an expression state names an eye state, a mouth state, the blush and the voice together as one look. Brows and marks drawn on the face are still open. Eyes and the mouth have named states (VRMX-A §6.1, §6.2), for characters used in an anime setting. The brows and marks drawn on the face (a sweat drop, blush lines) are likely next, and so is a way to name an eye state and a mouth state together as one look. | Extend the same model part by part, under the rule that every addition has a VRM default (VRMX-A §2, rule 8): a default that goes into the VRM, named states that are VRMX-A's own, working art kept in the bundle. | VRMX-A §6 |
| **G21** | ~~**A "made with" record.**~~ **Closed 2026-12-02.** *Decided for voices 2026-11-17 (VRMX-A D35, §9.2 `madeWith`), and for every item 2026-12-02 by the operator: `madeWith` is a key of the item core, so VRMX-I and VRMX-W both have it (`shared/ITEM.md` §8, IC4).* An item or a voice can be made by generating models. The licence block says what the maker allows; nothing records which models made it and on what terms (a model's own conditions, a required credit line such as "Built with DINOv3"), nor the seed, prompt and source picture that would let it be made again. A designed voice already keeps its model, seed and text (VRMX-A §9.2); items have nothing. | A `madeWith` list in the item manifest and in a voice: for each model its name, version, licence and required notice, plus seed, prompt and the hash of the input. It is kept when the item is edited and when one piece is made from another. No local paths. | VRMX-W §4, §11; VRMX-A §9.2 |
| **G22** | **Hair locks.** The app has locks beside drawn strokes: curves with surfaces stretched between them (EDITS §6 has strokes only). Decided 2026-11-16: hair made from locks is a **hair item**, baked into the VRM at export, and its editable lock document is kept **inside the item, as an extension** (VRMX-W W14, §10). Still open: whether the document's format can be specified, which depends on the answer of the method's author (an open implementation may or may not be publishable). | Until then the document is the app's own data under a vendor name. If an open implementation is released, specify the document and give the extension a name of this specification's. | VRMX-W §10; EDITS §6 |
| **G23** | ~~**Layered skin textures.** The app will build the face and body skin textures from layers (base colour, blush, make-up, tattoos, marks), as the eyes are built (VRMX-A §6.1), and will bring textures in from other models as layers. Today the edit document has a skin colour and a blush painted by rule (EDITS §3, §3.7), with no place for painted or imported layers.~~ **Decided 2026-11-18 (VRMX-A D37, §6.0, §6.3; SPEC-QUESTIONS #87–#98):** the skin has a document of its own, `appearance/skin/skin.json` (`vrmxa-skin`), built from the layers the eye, mouth and skin editors share; working pictures in `appearance/layers/`, the flattened skin in `avatar.vrm`. The tone is an `adjust` layer on both skin textures and `face.colors.skin` is then left at white; the blush stays a rule in the edit document, drawn first in band 3. Imported layers record their source and terms on the layer, and the terms travel into `avatar.vrm`'s `extras.vrmxaPieces`. | The eye model again: working layers kept in the bundle under `appearance/`, the flattened texture in `avatar.vrm` (rule 8). Each imported layer records its source and its maker's terms. Decide how the layers sit with the existing skin colour and blush edits. | EDITS §3; VRMX-A §6 |
| **G24** | ~~Spec's eye meshes show only part of each eye texture.~~ **Done 2026-11-16: Spec itself was changed.** The highlight mesh drew 1.1 % of its texture, the iris 19 %, the eyeline 17 %, the brow 27 %, and there was no eyelash mesh. | Spec now has VRoid's full meshes (highlight 30.7 %, iris 30.8 %, eyeline 71.9 %, brow 76.9 %, and an eyelash mesh), built by `tools/untrim-eye-meshes/`. Its empty eye-joy blend shape was filled in at the same time. It is a new base (`assets/spec/bases.json`). **Still to settle:** an item names its base by hash, yet this change leaves the body untouched, so a rule is needed for a base revision that keeps the body: do items made for the previous Spec still count as fitted? | VRMX-A §5.1, §6.1; VRMX-W §7; FITTING A1 |
| **G25** | **A closet doesn't say which revision an item is.** Updating an item (`CLOSET.md` §5.11), and taking one from the world that the closet already holds (VRMX-I §9 rule 4), compare `revision`, and `closet.json` doesn't list it: an app has to open the item file. The VRMX Engine does that, and it is cheap for one item; an app that checks a whole closet for updates opens every file. | Add an optional `revision` to a `closet.json` entry, copied from the item's manifest as its name and states are. Or leave it: the item file is the truth, and a copied number can disagree with it. Found 2026-12-22, for review. | VRMX-A §7.4; CLOSET §5.11 |

## 3. Before the PRD

| | What | Why |
|---|---|---|
| **P1** | **Fixtures.** A minimal and a full sample `.vrmxa`, and one `.vrmxw` of each kind (skinned, pinned, with states, with animations). | They test the drafts harder than prose, and give the app something to build against. |
| **P2** | **JSON Schemas and a checker** for the manifests and section documents, and the item checks of VRMX-W §13. | Other apps can verify what they write. |
| **P3** | **Confirm which code is current.** The measurer (`bodyMeasure.js`, `scripts/measure-body.mjs`) is not in the `reference/` working folder. The copy used to measure Spec lives in a separate working copy of the VRM Developer tool. | The browser reference implementations (VRMX-A §13.1) will be built from the existing tools; the newest versions should be the ones used. |
| **P4** | **The two item writers disagree** (VRMX-W §2): one keeps toon materials and springs, the other writes plain unlit materials. | Decide which path the app keeps before items are produced in the new form. |

## 4. Use cases reviewed

The first use cases were reviewed on 2026-11-14. What each one settled:

| Use case | Outcome | Where |
|---|---|---|
| A game equips an item the character finds | The game follows the fitting code like any app. The item becomes part of the closet and travels with the character. What it can do in the game stays in the game. | `CLOSET.md`; VRMX-W §10, §12.1 |
| A native iPhone companion app | The suggested environment is three.js in a browser; a native app wraps a web view around it. Other engines are outside the specification. | VRMX-A §13.1 |
| One character in two games | An app loads one file per character and links its own data by `id`. A duplicate is the same character to the app, with whatever its own closet holds. | VRMX-A §4.1 |
| A companion that remembers its user | Memory never travels. It is the app's own, linked by the character's `id`, so a swapped character gets its experience back. | VRMX-A §11 |
| A spokesmodel (a site's support avatar, a museum kiosk) | As a companion: look, voice and core persona from the bundle; what it knows and its visitors' conversations are the app's. | VRMX-A §11 |
| A marketplace | Details and licence are in the VRM's own metadata; origin (URL, marketplace, listing id; no price) is in the database. Items carry the same. | VRMX-A §5.3; VRMX-W §11 |
| One character open in two apps | Copies diverge and don't merge. | VRMX-A §4.1 |
| Fifty characters on screen | Out of scope. Clones make a crowd. | VRMX-A §4.1 |
| An item whose licence forbids redistribution | The format states the licence; enforcing it is left to apps. | VRMX-A §5.3 |
| Sharing a character with a friend | Can't be prevented. An `id` can be regenerated, and apps should key by user and character. | VRMX-A §4.1 |
| The same character, older | Another file with the same `id` and a new `fileId`. | VRMX-A §4.1 |

Still worth writing: layered motion (G10) and two-handed items (G11).

## 5. Notes for the reference apps

Things the specification leaves to apps, which the reference apps should handle and call out:

| | Note | From |
|---|---|---|
| **R1** | **A changed base.** Accommodate and correct for a base that differs from the one a bundle or an item names. Fine-tuning made on the old base will probably need revisiting; offer the user that. | G9; VRMX-A D21 |
| **R2** | **Key app data by user and character together.** Two people can hold copies of one character with the same `id`. | VRMX-A §4.1 |
| **R3** | **Memory is the app's.** Store it, and protect it as its sensitivity calls for: a companion more than a game. | VRMX-A §11 |
| **R4** | **Licences and consent are the app's to honour.** That covers characters, items, clips and voices: leaving a voice out of a shared copy when it may not be passed on, and not cloning a real person's voice without their recorded consent. | VRMX-A §5.3, §9.3; VRMX-W §11 |
| **R5** | **One file per character at a time, and copies don't merge.** Say so to the user when a second copy of a character they already have is brought in. | VRMX-A §4.1 |
| **R6** | **A swap doesn't restore what it removed.** Putting a top back on after a dress leaves the character without trousers; offer to put them back. | `CLOSET.md` §7 |


## 6. The VRMX family

Raised 2026-12-02, when this specification became part of the VRMX family ([VRMX.md](VRMX.md)). The VRMX Studio
product notes (`vrmx-studio/Docs/Notes/VRMX Studio Notes.md`) describe the formats more loosely than the drafts, and
in two places differently. The drafts stand until each is settled.

| | Question | The notes say | The drafts said | Outcome, or what it affects |
|---|---|---|---|---|
| **V1** | ~~**What a VRMX-I is.**~~ **Decided 2026-12-02 (operator): a general item.** | A container that adds metadata to any glb, gltf or other three.js-compatible object | A world item with behaviour: colliders, joints, states and verbs | VRMX-I is any glTF item with its metadata (name, licence, tags, thumbnail). Colliders, joints, states and verbs are optional sections: a plain prop is a valid VRMX-I, and a door is one that uses them. VRMX-I I20 |
| **V2** | ~~**How VRMX-W relates to VRMX-I.**~~ **Decided 2026-12-02 (operator): VRMX-W extends VRMX-I.** | VRMX-W is an enhancement of VRMX-I: an item plus how a character equips it | VRMX-W is a separate format; a takeable VRMX-I *embeds* a VRMX-W (AB-D-0252, I2) | A `.vrmxw` is a VRMX-I with an equip section (base, slot, kind, fit, attachment, equip states, the sets it brings). Clothes, hair and shoes are VRMX-W too. One file serves both a scene and a closet, so a pickup no longer wraps a second file: this replaces AB-D-0252 and I2. VRMX-I I21; VRMX-W W30 |
| **V3** | ~~**One item, two layers?**~~ **Decided 2026-12-02 (operator): one item core.** | | | The manifest basics, model rules, licence and origin, and states are written once as a shared item core. VRMX-I adds world behaviour, VRMX-W adds equip and fit, and one file may carry both. The extensions stay `.vrmxi` (no equip section) and `.vrmxw` (with one), so files already written keep reading. VRMX-I I22; VRMX-W W31 |
| **V4** | **VRMX-I's file identity.** It had no MIME type or type identifier | | VRMX-A §3.6 lists `.vrmxa` and `.vrmxw` only | **Proposed 2026-12-22 for review**, as VRMX Studio opens items: `application/vnd.xocialize.vrmxi+zip` and `com.xocialize.vrmxi`, as for a `.vrmxw`. VRMX-I §3, I29; VRMX.md F3 |
| **V5** | **The engine's name.** The notes call it the VRMX Engine; the drafts, schemas and other repositories call it VRMXG | | | all. 2026-12-02: the engine moved to `VRMX/vrmx-engine` (the operator's word) and is called the VRMX Engine there; its packages, commands and bridge area keep `vrmxg`. Whether the drafts' "VRMXG" changes is still open |

**What V1–V3 change.** Written into the drafts on 2026-12-02: the item core
([`shared/ITEM.md`](shared/ITEM.md) 0.1), VRMX-I 0.3 and VRMX-W 0.18.

1. ~~A shared item core.~~ Written: container, identity, manifest basics (including `madeWith`), model basics, node
   names, tags, states, licence and origin, extensions and app data, checks.
2. ~~VRMX-I keeps world behaviour as optional sections.~~ Written; `type` is optional and gains `prop` (VRMX-I §2).
3. ~~VRMX-W becomes the equip profile.~~ Written. A `.vrmxw` may carry a world form, `world.glb`, with VRMX-I's
   world sections (VRMX-W §5.6).
4. ~~Taking.~~ Rewritten (VRMX-I §9, VRMX-W §12.2): a `.vrmxi` is taken into the game's inventory; a `.vrmxw` with a
   world form is added to the closet as it is and put on in its `take` verb's `to` state. Items written to VRMX-I 0.2
   are brought in by VRMX-I §10. **Still open:** whether a `.vrmxw` should be able to say it may lie in a scene but
   never enter a closet (VRMX-I §16, Q10).
5. ~~A closet keeps the item byte for byte, world sections included.~~ Written (VRMX-W §5.6, §12).
6. ~~Schemas, checker, fixtures.~~ Brought in step 2026-12-02: `vrmxi.schema.json` (no `takeable`, `type`
   optional with `prop`, no equip keys), `vrmxw.schema.json` (`world`, `madeWith`, the world sections), the checker
   (`tools/check/lib/vrmxi.js`: nothing embedded, node names unique only where named, a `.vrmxw`'s world form), and
   `fixtures-vrmxi/` (a prop and a `.vrmxw` with a world form added; 0.2's takeable files retired). `check.js` and
   `fixtures/` are unchanged, since the reference library mirrors them; its copy of the schemas is now behind (told 2026-12-02: bridge ask AB-A-0371 to `vrmxa-studio` and `vrmx-studio`). The VRMX copy, `../vrmx-core` (508cd8e), is re-synced and reads this folder; its CLI still applies only `check.js` to a `.vrmxw` (no world-form rules) and does not read `.vrmxi`; `vrmxa-core` itself is still behind. A
   shared item-core schema is left for later. VRMXG's M1 items work builds on the VRMX-I draft and its fixtures,
   so it was told on 2026-12-02 (bridge ask AB-A-0370 to area `vrmxg`), with three questions: whether M1 depends on the takeable sword, whether the world form clashes with the engine, and its view on a scene-only flag. **Answered 2026-12-22:** the engine reads 0.3, and world forms, and its tests run on these fixtures and this checker. Its code and tests did depend on the takeable sword; `sword-world.vrmxw` took its place. The world form clashes with nothing. It needs no scene-only flag (VRMX-I Q10).

**Accepted 2026-12-02 by the operator.** How the drafts carry out V1–V3: item core IC1–IC5, VRMX-I I23–I25,
VRMX-W W32–W34. Among them: a `.vrmxw`'s world form is a second model, `world.glb` (W32); one `states` list serves
wearing and the world (IC3); `madeWith` is a core key, closing G21 (IC4); taking a `.vrmxw` adds it to the closet
as it is, put on in its `take` verb's `to` state (I24).

**Proposed 2026-12-22 for review**, from the VRMX Engine's move to VRMX-I 0.3 (VRMX-I 0.4): a character without a closet
takes a `.vrmxw` into the game's inventory (I26); an item put on from the closet's own copy falls back to that copy's default
state (I27); a saved game keeps what was taken, worn or not (I28). Also recorded: a closet entry has no `revision` (G25).

**Proposed 2026-12-24 for review**, from the VRMX Engine and VRMX Studio's 3D Builder: the `vehicle` type and its section
(VRMX-I 0.6, §8.4, I30), with a schema, the checker's rows and fixtures. It closes VRMX-I Q11. And how the parts of an item move
between states, and how it offers several things to do in one state (VRMX-I 0.7, §7.1 and §8, I31 and I32): text only. And how something is carried that isn't worn (VRMX-I 0.8, §8 and §9, I33): the
key `carry` of the `take` verb, in the schema too. And where an item belongs in a room (VRMX-I 0.9, §4.1, I34): the key `placement`, in the schema too. And where a seat's point is, and how bodies of every size sit on it (VRMX-I 0.10, §8.2, I35, 2026-12-25): text only.

**Proposed 2026-12-24 for review**, as VRMX Studio begins to open scenes: **the first draft of VRMX-S** (0.1), with its schemas,
the checker's rows and `fixtures-vrmxs/`. It answers the outline's six questions (S1 to S6) and adds S7 to S9: the scene document
of the VRMX Engine is the manifest; the files are in the scene's container, whole, unchanged and named by content; items are scaled evenly only, which is
also VRMX-I Q9's proposal; a `Marker` says where somebody enters; the container is `application/vnd.xocialize.vrmxs+zip`. Its open
questions are SQ1 to SQ4: animations of a scene, budgets, film sequences, and which behaviours every app knows. Draft 0.2 adds S10: `tags` on a node, and
`overhead` for what steps aside when somebody looks in from above, in the schema and a fixture. Draft 0.3 adds S11: a node's own
`extensions`, for what one app knows about that one thing, likewise.

**Proposed 2026-12-06 for review, and accepted by the operator as written 2026-12-12** (from VRMX Studio Web's Avatar
Editor, phase 1 step 6):

| | Question | Decided | Where |
|---|---|---|---|
| **W36** | How does a closet know which accessory item goes with a hair? | `origin.withHair` on the accessory item, naming the hair item's `id`; the closet entry copies `origin`, so the pair is read without opening either file | VRMX-W §11, §15 |

**Proposed 2026-12-14 for review, and accepted by the operator as written the same day; in force as guidance (FB3's
warning when the checkers are built)** (from the operator's request of that day for uniform guidance on
how far each layer sits off the body):

| | Question | Proposed | Where |
|---|---|---|---|
| **FB1–FB5** | How far should each kind of item sit from the skin and from what it is worn over? | Four bands read from the worn type: 0 paint on the skin, 1 skin-tight (1.5 mm), 2 garments (2.5 mm), 3 over-garments and shoes (4 mm); floors, not targets; a warning when an item sits closer | FITTING.md §5.4.1 |

**Proposed 2026-12-14 for review, and accepted by the operator as written the same day; in force** (from the
operator's decision of that day that a top made to go over another may be worn over a dress; VRMX Studio's clothing plan, after A3):

| | Question | Proposed | Where |
|---|---|---|---|
| **D50a–d** | How is a top over a dress written? | A `onepiece` replaces `bottoms` and the tops of layer 0; a top of a higher layer is worn with it, over it; putting a dress on keeps such a top; nothing made before changes | VRMX-A §7.2, §14; CLOSET.md C4, §5.2 |

**Proposed 2026-12-14 for review, and accepted by the operator as written the same day; in force** (from the
operator's decision of that day that two tops may be worn together when one is layered over the other; VRMX
Studio's clothing plan, A3):

| | Question | Proposed | Where |
|---|---|---|---|
| **D49a–e, W46** | How is a second top over a top written? | Two items in `tops` are worn together when their `layer` differs, the higher over; a top made to go over another writes `layer: 1`; fitting by slot first, then layer; putting on a top takes off the top of its layer only; items made before are left as they are | VRMX-A §7.2, §14; VRMX-W §15; FITTING.md §5.5; CLOSET.md C4 |

**Proposed 2026-12-22 for review, and accepted by the operator the same day, with a top made to go over a top added; in
force:**

| | Question | Decided | Where |
|---|---|---|---|
| **W53, W53a–e** | What is worn over a garment that keeps no source? | It is built over that garment's mesh as fitted to the body: an outer garment, an accessory, a skirt, and a top made to go over a top. A source that does not build its model counts as none. A tail, and a top over a skirt or trousers without a source, stay as they were made | VRMX-W §7, §15; FITTING.md §5.8 rule 7, §12.17 |
| **W54** | Does a robe or an apron made to swing go on swinging over a dress or a skirt that does not? | No: it keeps still there, as when the two are made together, and keeps its bones. Accepted by the operator the same day, in force | VRMX-W §15; FITTING.md §5.8 rule 8, §12.18 |

**Ours, in force since 2026-12-23, open to review** (under the operator's go-ahead of that day for changes that garments need):

| | Question | Decided | Where |
|---|---|---|---|
| **W55, W55a–d** | Is a garment made on Spec-F fitted when Spec-F wears it, and what becomes of cloth that hangs between the legs? | It is worn as made, by the optional `fit.madeOn`; and in the character's model the weights of such cloth are blended along it, so it doesn't tear | VRMX-W §7, §15; FITTING.md §5.6, §12.19 |
| **W56** | How does a closet know that an item is an app's ready-made garment, or comes from a saved project? | By the optional `origin.wardrobe` and `origin.library` (2026-12-24) | VRMX-W §11, §15 |
| **W57, W57a** | Which gives way where a garment with no source is worn with clothes that have one? | Over them, its cloth is moved clear of them where it is drawn; under a top, the top is built out over it (2026-12-24) | VRMX-W §7, §15; FITTING.md §5.8 rule 7, §12.20 |
| **W57b** | A top hangs out over trousers with no source. Do socks named after that top, and boots over them, still lie over it? | No: they lie under the trousers, which are moved clear of them (2026-12-24) | VRMX-W §7, §15; FITTING.md §5.8 rule 7, §12.23 |
| **W57c** | Trousers with no source, moved clear of the boots under them, stand out at the calf over the boot's top. Which gives way? | The boot, where they hide it: its shaft is drawn close on the leg (2026-12-30) | VRMX-W §7, §15; FITTING.md §5.8 rule 7, §12.24 |
| **W58** | Where does a thing pinned to the trunk lie on another body, or over clothes? | Against that body and over what is worn, where it is drawn (2026-12-24) | VRMX-W §7, §15; FITTING.md §5.7.1, §12.21 |
| **W59, W59a** | How is a corset worn over a top, and a skirt that is sewn to one? | By `layer`, 1 or more; its cloth is moved clear of what is under it, and a top does not hang out over it (2026-12-24) | VRMX-W §4, §7, §15; FITTING.md §5.8 rule 7, §12.22 |
| **D53, W60** | Hair comes through every hat. What does a character's file show? | The hair pressed down under it, computed at each write; an item may forbid it (2026-12-25) | VRMX-A §5.2, §14; VRMX-W §7, §15 |
| **D54** | A sword is held with both hands, and the clip was made on another figure. How does the other hand stay on it? | The clip says that both hands are on what one of them holds (`bothHands`), and a player puts the other one back where the clip has it (2026-12-25) | VRMX-A §8.1, §8.4, §14 |
| **D55** | Skin comes through a garment right beside its neckline, and through a dress as she walks. What does a character's file show? | The garment: skin that has come out is hidden up to the edge, and a skirt hides what lies 15 cm or more above its hem (2026-12-26) | VRMX-A §5.2, §14 |
| **D56** | A hood stands off the neck, and the skin beside it was hidden: one saw through her. Which covered skin stays? | What can be seen past the clothes near an opening, asked by looking from all round (2026-12-26) | VRMX-A §5.2, §14 |
| **W61** | A garment doesn't say what it is made of, and a program that moves it as cloth takes all for cotton. How does it say so? | How stiff its fabric is, `extras.vrmxaCloth` on its materials (accepted by the operator as written, 2026-12-27) | VRMX-W §4, §5, §13, §15 |
| **D57** | Two garments fold in at the armpit, never quite alike, and a shirt comes out through a jacket with every step. What does a character's file show? | The jacket: what of the shirt lies unseen under it, round the shoulders and along the arms, is left out (2026-12-29) | VRMX-A §5.2, §14 |
| **D58** | Clothes are fitted with the arms straight out, and as an arm hangs, skin comes out in front of a short sleeve. What does a character's file show? | The garment: skin round the shoulders that comes out as the arms hang is hidden, asked by hanging them as in standing, walking and running (2026-12-29) | VRMX-A §5.2, §14 |
| **D59** | In a stride a skirt comes out through the long coat over it, because both layers fold over between the legs. What does a character's file show? | The coat: what of the skirt lies unseen under it, below the hip joints, is left out (2026-12-31) | VRMX-A §5.2, §14 |
| **D60** | A pocket sewn on a shirt has a free edge, and beside every free edge 1.5 cm of skin stays, here amid the cloth. Is it an opening? | No, where its own garment goes on beneath it, unless that cloth swings or bare skin is within 6 cm (2027-01-01) | VRMX-A §5.2, §14 |

**Proposed 2026-12-17 for review, and accepted by the operator as written the same day; in force** (from the
operator's decision of that day that underwear and swimwear are one kind of clothing, made alike, the look saying
which):

| | Question | Decided | Where |
|---|---|---|---|
| **D51a–f, W51** | How are underwear and swimwear written? | A slot `inner` under every other slot; three worn types, `innerTop` and `innerBottom` worn together and `innerSuit` alone; fitted first, and under every other garment when built again from its source; items made before are left as they are | VRMX-A §7.2, §14; VRMX-W §6; CLOSET.md C4, §5.2; FITTING.md §5.5, §5.8 |

**Proposed 2026-12-12 for review, and accepted by the operator as written the same day; in force** (from the
operator's decision of that day that legwear may be worn under a skirt or a dress; VRMX Studio's clothing plan):

| | Question | Decided | Where |
|---|---|---|---|
| **D48a–e, W44** | How is legwear under a skirt or a dress written? | A slot `legwear` and a worn type of the same name; trousers and legwear take each other's place; legwear is fitted first; items made before are left as they are | VRMX-A §7.2, §14; VRMX-W §6, §15 |
