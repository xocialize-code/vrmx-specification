# VRMX-S — working base

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in
[VRMX.md](../VRMX.md); what an item's file has in common with this one is in the [item core](../shared/ITEM.md).

**Status:** draft 0.3 (2026-12-24), a proposal for review as a whole. It is written from what the VRMX Engine's scenes
have been since its first milestone (`format: "vrmxs"`, version 1, which this draft doesn't change) and from what VRMX
Studio needs to open a scene somebody was sent. Until then this file was an outline with six questions, S1 to S6; they
are answered in §13. Proposed as **scene format version 1**, which has not been released. Draft 0.2, of the same day,
adds `tags` to a node and the first tag that every reader knows, `overhead` (§6, S10). Draft 0.3, again of the same day, gives a node
`extensions` like the document's (§11, S11). Neither changes a file.
**Builds on:** [`VRMX.md`](../VRMX.md) (F1 to F12), [`shared/ITEM.md`](../shared/ITEM.md), [`vrmx-i/VRMX-I.md`](../vrmx-i/VRMX-I.md)
(what stands in a scene), [`vrmx-w/VRMX-W.md`](../vrmx-w/VRMX-W.md) (§5.6, a worn item that lies in the world) and
[`vrmx-a/VRMX-A.md`](../vrmx-a/VRMX-A.md) (who stands in it, and §3.5, the rules for untrusted input).

A `.vrmxs` is one **scene**: a place, with what stands in it, its light, its sounds and where somebody enters. A
coffee shop, a guild hall, a clearing in a wood. It is the starting point for a game, a film or an app, and holds no
rules of its own: what happens in the place is theirs.

---

## 1. Principles

1. **A scene places things; it doesn't change them.** An item, a character or a model goes in as the file it is, byte
   for byte, with its own identity, its own terms and its own checks. What is particular to this place (where it stands,
   the state it starts in) is written beside it, in the scene.
2. **Complete.** A scene that is passed on holds everything it shows. Nothing has to be fetched, found or installed first.
3. **Data, not code** (F11). A scene names the behaviours it was made with; it never carries them. Nothing in it is run.
4. **One document.** The scene's manifest and the scene are the same JSON. An app that reads the engine's scenes reads
   this one.

## 2. Two forms, one extension

| Form | What it is | When |
|---|---|---|
| **Container** | a ZIP that holds the scene document and every file it uses (§3) | passing a scene on: to a person, to another app, into a library |
| **Project form** | the scene document alone, as a JSON file. Its files lie in the project's folder, and `ref` gives their paths | while a game or a film is being made, where scenes share their files and changes are compared line by line |

Both are named `.vrmxs`. **A reader tells them apart by the first bytes:** a container begins as every ZIP does (`PK`, 0x50 0x4B),
the project form with `{`, after white space at most. An app that may read only the file a person chose, as in a
sandbox, can open the first form and says why it can't open the second.

Turning one into the other loses nothing but names: packing gives each file the name §3 asks for, and unpacking writes
the files into a folder and leaves the paths as they are. What §4 lists as the container's own keys is kept in the project form.

## 3. Container

A ZIP archive under VRMX-A §3.2: entries deflated or stored, UTF-8 names, no encryption, no zip64, the manifest first,
a SHA-256 for every entry.

```
CoffeeShop.vrmxs
├── vrmxs.json                      the scene document (first entry, §4)
├── assets/
│   ├── 1f0c…d2.vrmxi               each file the scene uses, once, as <sha12>.<ext>
│   ├── 83a9…07.glb
│   └── …                           in the order of their names
├── thumbnail.png                   optional, for lists of scenes
└── extensions/
    └── <name>/…                    optional: files an extension needs
```

- **Named by content** (F7). An entry under `assets/` is `<sha12>.<ext>`: the first 12 hex digits of its SHA-256, and the
  extension of its kind. Eight chairs from one file are one entry, and two saves of the same chair can stand in one
  scene. That is why items aren't named by `id` here, as they are in a closet: a closet holds one of each.
- **Items are whole.** A `.vrmxi`, a `.vrmxw` with a world form and a `.vrmxa` go in as they arrived. A `.vrmxw` without a
  world form can't lie in a scene (VRMX-W §5.6).
- **No scene container inside a scene container.** A scene placed in a scene (§7) is the project form, as an entry of its own.
- **Repeatable.** Zeroed timestamps and the order above: packing the same scene twice gives the same bytes.
- **Untrusted input.** VRMX-A §3.5 applies to the scene and again to every container in it: names, inventory, sizes, models
  that are complete in themselves, nothing run, links not followed, text shown as text. The ceilings are the shared ones
  (an entry 1 GB, 2 GB in all, 10,000 entries). A file inside that breaks its own format's rules makes the scene one that is refused.
- **File identity,** as for its siblings:

  | File | MIME type | Uniform Type Identifier | Conforms to | Extension |
  |---|---|---|---|---|
  | `.vrmxs` | `application/vnd.xocialize.vrmxs+zip` | `com.xocialize.vrmxs` | `public.data` | `vrmxs` |

  It conforms to `public.data` and not to `public.zip-archive`, since a project's scene has the same extension and is none.
  The MIME type is for the container; the project form is `application/json`. It is to be registered once the format leaves draft.

## 4. The scene document (`vrmxs.json`)

```json
{
  "format": "vrmxs",
  "version": 1,
  "id": "5d0f6c1e-…",
  "revision": 3,
  "name": "Corner café",
  "generator": "VRMX Studio",
  "assets": [
    { "id": "room",  "type": "glb",   "ref": "assets/83a9c1f0be07.glb" },
    { "id": "chair", "type": "vrmxi", "ref": "assets/1f0c77a2b4d2.vrmxi" }
  ],
  "nodes": [
    { "id": "root", "type": "Node3D", "name": "Corner café" },
    { "id": "sky", "type": "Environment", "parent": "root", "props": { "background": "color", "backgroundColor": "#bcd6ea" } },
    { "id": "sun", "type": "DirectionalLight", "parent": "root", "transform": { "q": [-0.38, 0.27, 0.12, 0.88] }, "props": { "intensity": 2.4 } },
    { "id": "entrance", "type": "Marker", "parent": "root", "transform": { "p": [0, 0, 5] }, "props": { "purpose": "spawn" } },
    { "id": "walls", "type": "Model", "parent": "root", "asset": "room" },
    { "id": "chair-1", "type": "Item", "parent": "root", "asset": "chair", "transform": { "p": [1.2, 0, 0] } },
    { "id": "chair-2", "type": "Item", "parent": "root", "asset": "chair", "transform": { "p": [-1.2, 0, 0], "q": [0, 1, 0, 0] } }
  ],
  "meta": { "authors": ["Xocialize LLC"], "licenseUrl": "https://vrm.dev/licenses/1.0/" },
  "files": [
    { "path": "assets/1f0c77a2b4d2.vrmxi", "size": 48211, "sha256": "…" },
    { "path": "assets/83a9c1f0be07.glb", "size": 18204, "sha256": "…" }
  ]
}
```

| Key | Container | Project form | Meaning |
|---|---|---|---|
| `format`, `version` | yes | yes | `"vrmxs"` and 1 |
| `id` | a UUID | any text | the scene, through every edit and copy (F8). A writer that packs a scene whose `id` is no UUID gives it one, and says so |
| `revision`, `name` | yes | no | save count from 1, and the name people see |
| `assets` | no | no | the files the scene uses (§5) |
| `nodes` | yes | yes | what is in it (§6) |
| `connections` | no | no | what makes what happen (§8) |
| `settings` | no | no | settings of the scene for whoever plays it, such as gravity. An open object |
| `meta` | yes | no | who made the scene and what they allow (§10) |
| `files` | yes | no | every entry but the manifest: path, size, SHA-256 |
| `created`, `generator`, `tags`, `listing`, `origin`, `madeWith`, `thumbnail`, `extensions` | no | no | as in the item core, [§3](../shared/ITEM.md#3-manifest) |

Unknown keys are kept (F5). **A film sequence isn't a place:** a document with a `set` films another scene. It stays in
its project; no container holds one in version 1.

## 5. Assets

Each entry of `assets` is `{ "id", "type", "ref" }`. Nodes name an asset by its `id`, so a file is written once however
often it stands in the scene.

| `type` | File | Placed by |
|---|---|---|
| `glb` | a glTF 2.0 binary, complete in itself: walls, a floor, scenery | `Model` |
| `vrmxi` | an item (VRMX-I) | `Item` |
| `vrmxw` | a worn item with a world form (VRMX-W §5.6) | `Item` |
| `vrmxa` | a character (VRMX-A) | `Character` |
| `vrmxs` | another scene, in the project form (§7) | `Instance` |
| `audio` | a sound: `.wav`, `.mp3`, `.m4a`, `.ogg`. Every reader plays `.wav` | `AudioPlayer`, `AudioPlayer3D` |
| `vrma` | a VRM animation clip | animation players |
| `texture` | a picture: `.png`, `.jpg` | materials and effects |

In a container `ref` is the name of an entry; in the project form it is a path from the project's folder. The same holds
for any other setting that names a file, such as a particle effect's. **A setting whose file isn't there makes the scene
incomplete:** a writer refuses to pack it and names the setting.

## 6. Nodes

`nodes` is a flat list. Each has an `id` (unique in the scene, of letters, digits, `-` and `_`), a `type` and, unless it is a root, the `parent` it belongs
to; the order in the list is the order among siblings. `name` is what a person reads. `transform` is a place `p` in metres, a rotation `q` (a
quaternion, x y z w) and a scale `s`, all optional, from the parent. Metres, +Y up, +Z forward, right-handed, as in VRM 1.0
and the item core. `tags` is a list of words about the node, for whoever looks for it: a game's own, or the one below.

A reader that shows a scene knows these types:

| `type` | What |
|---|---|
| `Node3D` | a place that other nodes belong to, such as "table by the window" |
| `Model` | a `glb` |
| `Item` | an item. `props.state` is the state it starts in, if not its first |
| `Character` | a character |
| `Instance` | another scene (§7) |
| `Marker` | a named point; `props.purpose` is `spawn`, `look`, `waypoint` or `other` (§9) |
| `Environment` | the sky or the colour behind everything, the light that comes from all round, fog, exposure. One at most |
| `DirectionalLight`, `PointLight`, `SpotLight` | lights. They shine along the node's -Z |
| `AudioPlayer`, `AudioPlayer3D` | a sound everywhere, or one that comes from where the node is |
| `Camera` | a view worth having |

The VRMX Engine knows more (colliders, particles, paths, counters, conversations, rules). Its own reference lists every
type with its settings, and they may all stand in a scene. **A reader leaves out what it doesn't know, keeps it when it
saves, and says what it left out.**

**Scale** (VRMX-I Q9). `s` is three numbers. For an `Item` or a `Character`, and for every node above one, they are equal. Its colliders, joints, seats and sensors scale with it, and its mass doesn't. A `Model` may be scaled freely.

**What hangs over a place** (S10). The tag `overhead` marks what is above the heads of those inside: a ceiling, a roof, the
floor above. A reader that shows the scene leaves such a node, and all that belongs to it, out of the picture while the camera is higher than
its underside, so that somebody who looks in from above sees the room. That is for the picture alone. What it stops, it still stops, and its shadow is the
reader's choice. A reader that doesn't know the tag shows the ceiling, and nothing else changes.

## 7. A scene in a scene

An `Instance` places another scene: a table with its four chairs, laid once and set down six times. `overrides` changes
its nodes by their ids (`{ "lamp": { "props": { "state": "off" } } }`): objects merge, lists are replaced, behaviours merge by the name in `use`. A node inside is
addressed as `<instance>/<inner>`.

In a container the placed scene is an entry of its own, in the project form, whose `ref`s name entries of the same
container. Its own files are therefore in `files` as well, and shared with the rest. A scene never contains itself.

## 8. Connections

`{ "from", "signal", "to", "call", "args" }`: when `from` gives the signal, `to` does the call. A bell push that opens the staff door:

```json
{ "from": "bell", "signal": "verb", "to": "staff-door", "call": "enterState", "args": { "state": "open" } }
```

Signals and calls are those of the node's type. Connections are data: a reader that doesn't play a scene keeps them.
`behaviours` on a node are names with their settings (`{ "use": "switchedBy", … }`): the engine's own, such as a lamp that follows a
switch, or scripts of the project the scene was made in. An app that doesn't have one leaves it out and says so.

## 9. Entering

**Where somebody enters is a `Marker` whose `purpose` is `spawn`.** The first in the list is the entrance; others are
further ways in. Whoever enters stands on the point and faces the marker's +Z. An item of the type `spawnPoint` (VRMX-I §8.3) does the same where
an item is wanted, and counts when there is no such marker. A scene with neither is entered wherever the app thinks fit.

## 10. Terms

`meta` has the item core's fields ([§8](../shared/ITEM.md#8-licence-and-origin)) and speaks for the scene: the
arrangement, and models that are in it as plain `glb` files. **Every item and character keeps its own terms,** in its own file.

- A scene never widens what a file in it allows. Whoever passes a scene on needs the leave of all of them, so an app that
  exports one shows whose files are in it, and says when one of them doesn't allow passing on.
- Taking an item out of a scene gives the file as it went in, with its terms.

## 11. Extensions and app data

As in the item core, [§9](../shared/ITEM.md#9-extensions-and-app-data): `extensions` holds what must travel with the scene,
under `x-<vendor>.<name>`. A node may have its own `extensions`, by the same rule, for what an app knows about that one thing (S11):
VRMX Studio keeps there from which of its models a chair was made and with which settings, so that it can be made anew in
another wood. A reader that doesn't know one keeps it with its node, and drops it with it. What a scene means in one game is that game's own, linked by the scene's `id`.

## 12. Checks

A container is valid when all of these hold. The project form is held to **Document**, **Nodes** and **Connections**.

| Check | Pass when |
|---|---|
| Container | the ZIP rules of VRMX-A §3.2 and §3.5; `vrmxs.json` first; every entry in `files` with its size and SHA-256, and every file listed there |
| Document | `format` and `version`; in a container also what §4 marks for it, and no `set` |
| Assets | ids are unique; each `ref` is an entry, named by its content, with the extension of its `type`. An asset that nothing places is a warning |
| Nodes | ids are unique; each `parent` is a node, and no node is its own ancestor; each `asset` is one of the scene's, of a type the node takes; numbers are finite; a `q` has the length 1; `s` isn't 0; items and characters are scaled evenly; one `Environment` at most (else a warning) |
| Extensions | `extensions`, of the document and of a node, is an object whose names begin with `x-<vendor>.` (else a warning) |
| Connections | `from` and `to` are nodes, or a path into an `Instance` |
| What is inside | each file passes its own format's checks: an item VRMX-I §13, a worn item VRMX-W §13 with a world form, a character VRMX-A; a `glb` is glTF 2.0 and complete in itself |
| Placed scenes | an entry of the type `vrmxs` is a document, not a container, and its `ref`s are entries of this one |
| No code | no entry is a script or a page (`.js`, `.mjs`, `.wasm`, `.html` and the like) |
| Terms | when the scene allows passing on and a file in it doesn't, a warning names it |

The specification's checker (`tools/check`) runs every row. Its codes are `schema.vrmxs` for what the schema
(`schemas/vrmxs.schema.json`) sees and `vrmxs.<check>` for the rest; what it finds in a file inside keeps that format's code.
`fixtures-vrmxs/` holds valid scenes in both forms and invalid ones that each break one rule.

## 13. Decisions

**Proposed 2026-12-24, for review,** as VRMX Studio begins to open scenes. S1 to S6 were this draft's open questions.

| | Question | Proposed | Alternative |
|---|---|---|---|
| **S1** | Are the items in a scene's file, or beside it? | **In it,** whole and unchanged, each once (§3). A scene that is passed on is complete, and a sandboxed app can open it: it may read only the file somebody chose | By `id` and hash, with the files beside it. A project works that way and keeps doing so (§2) |
| **S2** | May an item be scaled in a scene? | **Evenly only** (§6), as VRMX-I Q9 proposed | Not at all; or freely, which bends joints and seats |
| **S3** | How does a scene wire things to each other, and where do sounds live? | **`connections`** (§8), as the engine has them. A sound is an asset that a sound player places | Wires in the items: an item would have to know the place it stands in |
| **S4** | Where does somebody enter? | **A `Marker` with the purpose `spawn`,** the first one (§9); a spawn-point item where there is none | Only the item: an empty room would need a file for a point |
| **S5** | Whose are the light, the sky and the sounds of a place? | **The scene's,** as nodes (§6). glTF lights inside a model are left to the reader | glTF's own `KHR_lights_punctual` and an environment in the walls' model |
| **S6** | How is a `.vrmxs` identified? | `application/vnd.xocialize.vrmxs+zip` and `com.xocialize.vrmxs` (§3; OPEN-ISSUES V4), conforming to `public.data` | An extension of its own for the container. Two names for one thing; and a reader has to look at the first bytes anyway |
| **S7** | What is the manifest? | **The scene document itself,** with the container's keys added (§4) | A small manifest beside a separate scene file: two documents that can disagree |
| **S8** | How are the files inside named? | **By their content** (§3) | By the item's `id`: two saves of one chair couldn't stand in one scene |
| **S9** | What is a scene placed in a scene? | **A document in the same container** (§7), sharing its files | A container in the container: files twice, and depth to limit |

**Proposed 2026-12-24, for review,** when VRMX Studio let somebody walk through a scene that until then was only looked into:

| | Question | Proposed | Alternative |
|---|---|---|---|
| **S10** | A room needs a ceiling for whoever walks in it, and none for whoever looks in from above. How does a scene say which part that is? | **A tag,** `overhead`, on the node (§6). The reader decides by the height of the camera, so a scene needs no two versions of a room | A setting of `Model` only: a lamp or a skylight that hangs there too would stay in the air. Or two rooms, one of them open: files twice, and every scene that uses the room has to choose. Or nothing, with the reader guessing from the shape |

**Proposed 2026-12-24, for review,** when VRMX Studio let somebody furnish a scene by hand:

| | Question | Proposed | Alternative |
|---|---|---|---|
| **S11** | Where does an app keep what it alone knows about one thing in a scene? | **In that node's `extensions`** (§11), under the same names as the document's. It is copied, moved and deleted with its node | One list in the document's `extensions`, by node id: another app that deletes or copies the node leaves it wrong |

## 14. Open questions

| | Question | Where it stands |
|---|---|---|
| **SQ1** | **Animations of the scene:** a mill that turns, a train that passes | The engine plays tracks from an `AnimationPlayer`. The product notes ask for it; to be written when Studio makes them |
| **SQ2** | **How heavy may a scene be?** The first sample needs about 530 MB of graphics memory for its pictures, unpacked | Budgets are an app's. A key that says what a scene needs, before it is opened, may be worth having |
| **SQ3** | **Film sequences.** Should a container hold one, with the scene it films? | Not in version 1 (§4) |
| **SQ4** | **Behaviours.** Is there a set that every app knows, so that a scene somebody was sent does the same everywhere? | The engine has built-in ones; which of them the format promises isn't decided |
