# VRMX-A — working base

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in [VRMX.md](../VRMX.md). Brought over from the VRMXA specification at commit `bde6964` on 2026-12-02 with the formats renamed in prose; the normative text is unchanged.

**Status:** draft 0.64 (2027-01-01). Proposed as **bundle version 5**. This is a base to build Avatar
Studio against; details are expected to change as the app is developed. 0.64: an edge that lies on its own
garment, such as a pocket's, is no opening where skin is hidden (§5.2, D60); no file changes until it is written again. 0.63: what of a skirt lies unseen under a long coat may
be left out of `avatar.vrm` too (§5.2, D59); no file changes until it is written again. 0.62: skin that comes out through a garment only as
the arms hang is hidden too (§5.2, D58); no file changes until it is written again. 0.61: what of a garment lies unseen under another one
round the shoulders may be left out of `avatar.vrm`, as covered skin is (§5.2, D57); no file changes until it is written again. 0.60: covered skin that is seen past an opening
stays, such as the neck beside a hood (§5.2, D56); no file changes until it is written again. 0.59: skin that has come out through a garment is
hidden up to the garment's edge, and a skirt hides the skin under it well above its hem (§5.2, D55); no file changes until it is
written again. 0.58: a clip may say that both hands are on one
thing, so that they are on every body (`bothHands`, §8.1, §8.4, D54); a file without the key is as it was. 0.57: hair no longer comes through a hat: a writer
may press it down under one in `avatar.vrm` (§5.2, D53). No file changes until it is written again. 0.56 (2026-12-23): Spec is published in three figures,
the android, Spec-F and Spec-M (§5.1, D52, which replaces D14); the two new ones are shapes of Spec and not bases of their
own, so no item and no character changes; `body` gains three sliders (EDITS.md §4). 0.55: underwear and swimwear in force
(D51a to D51f accepted by the operator as written, the same day): the slot `inner` (§7.2), in the schemas, the closet
protocol (CLOSET.md 0.12) and the fitting order (FITTING.md 0.26). 0.54 records the operator's decision
that underwear and swimwear are one kind of clothing, made alike, with the look saying which (D51), and proposes
how it is written (§7.2; D51a to D51f, for review, **not in force**: the slot table, the schemas, the closet
protocol, the fitting order and the reference library's items are unchanged until they are read); no file
changes. 0.53 brings a top over a dress into
force: the operator accepted D50a to D50d as written, so a `onepiece` replaces `bottoms` and the tops of layer 0
only, and a top of a higher layer is worn over it (§7.2; CLOSET.md 0.11 C4, §5.2); no file changes. 0.52 records the operator's decision that
a top made to go over another may be worn over a dress (D50) and proposes how it is written (§7.2; D50a to D50d,
for review, **not in force**: the slot rule, the closet protocol and the reference library are unchanged until
they are read); no file changes. 0.51 brings two tops into force: the
operator accepted D49a to D49e as written, so two items in `tops` are worn together when their `layer` differs
(§7.2), items are fitted by slot first and then by layer (FITTING.md §5.5), and the closet protocol and checker read
tops per layer (CLOSET.md C4); no file changes. 0.50 records the operator's
decision that two tops may be worn together when one is layered over the other (D49) and proposes how it is
written (§7.2; D49a to D49e, for review, **not in force**: the slot rule, the closet protocol, the fitting
order and the reference library are unchanged until they are read); no file changes. 0.49 brings legwear into force:
the operator accepted D48a to D48e as written, so `legwear` is a slot (§7.2), in the schema's lists and in
the closet protocol's C4 (CLOSET.md 0.9); a closet may now hold and wear an item in it, and nothing made
before changes. 0.48 recorded the operator's decision that legwear may be worn under a skirt or a dress
(D48) and proposed how it is written (D48a to D48e); no file changes. 0.47 records that the operator
accepted D47a to D47e as written (§14, the table after D47); no file changes. 0.46 says what an outfit
holds: clothes, and not what is worn with the hair (§7.3; D47 decided by the operator, D47a to D47e
proposed for review then); no file changes.
**Builds on:** `vrmx-a/OUTLINE.md` (the section outline), `reference/VRMXA_ref.md` (bundle version 3: body,
edits, items), `EDITS.md` (the edit document, version 7) and `FITTING.md` (Spec-fit, version 0.6).
The `reference/` folder is working material and is not part of this repository.

A `.vrmxa` file is one character: a figure built on a shared base model (**Spec**), the changes that
make it this character, its wardrobe, its motions, its voice and its persona.
VRMXA Avatar Studio writes them; any compliant app can read them.

**What the format provides, and what apps add.** A `.vrmxa` gives a character its body, its
equipment, its voice and a basic persona. Each app or game brings the character to life in its own
way, and keeps what it adds in its own data, linked by the character's `id` (§10.2). That
includes everything the character remembers (§11).

**An interchange file.** A `.vrmxa` is how a character moves between apps. An app may take one in
to seed a character and never write one out. An app that does export writes a file that conforms
to this specification.

**Decided 2026-11-13 and 14** (§14): SQLite holds the persona and the fields VRM's own metadata
can't, and everything else is files and JSON (D1). Every bundle carries the last configured VRM (D2). `spec.vrm` ships
with apps and with this specification, not inside bundles (D3). Items can have states, and may bring
their own animations (D5; `vrmx-w/VRMX-W.md`). Hair is chosen once in Appearance (D4). The
animation slot list (D6), the persona fields (D7) and the voice clip format (D8) are settled. The
gender-neutral Spec is in `assets/spec/`, under the VRM Public License 1.0 (D10). Closet items are
always `.vrmxw` files; the optional fine-tuning of an item on this body is kept in the bundle, not
in the item (D12, 2026-11-14). Changing what a character wears takes an app that implements the
fitting code: the closet protocol, `CLOSET.md` (D13, 2026-11-14).
The core persona travels in the bundle and app-specific persona data stays in the app, linked by
the character's UUID (D11). Memory does not travel: what a character remembers is each app's own
data (D15). A bundle has two identifiers, one for the character and one for the file (D16).
Licences are stated and carried, and enforcing them is left to apps (D17). The suggested
environment is three.js in a browser (D18). A voice carries a VRM-style licence and, for a real
person's voice, who it is and how they agreed (D19). A bundle is treated as untrusted input
(D20). The new layout is bundle version 5 (D22). What a character wears is recorded on its own,
and outfits are presets applied as a shortcut (D23). Every base, character and item names its
humanoid type, `species`; today the only one is `human` (D24). Eyes are layered art with named
states; the default set goes into the VRM and the states are VRMX-A's own (D25, 2026-11-16).
Everything VRMX-A adds has a default that exports with the VRM (D26). VRMX-A is defined against
VRM 1.0 (D27). The mouth has named states too: still shapes such as a laugh or a scowl, not
animated (D28). Questions raised by building the file layer were settled on 2026-11-16: the
database's schema is exact and a newer one is skipped, not refused (D29); the database is
optional and the thumbnail is expected (D30); readers share default size ceilings (D31). Building
the editing library settled how `avatar.vrm` is written without the closet and without a renderer
(D32), and building the closet settled the remaining closet and fitting details (D33). The
appearance editors share one layer system that ends in the base's own textures, the skin is layered,
skin under worn items may be hidden in `avatar.vrm`, and the files have their own identifiers (D37,
2026-11-18). A missing version means version 1, and a few editing rules are restated on this format's own
grounds (D38, 2026-11-26). A character has seven expression states, each built on a VRM expression and kept in a folder of its
own, and the many words for feelings are aliases of them (D42, 2026-12-06). Nothing is open in this draft.

---

## 1. What carries over from the earlier versions, and what is new

This draft is **bundle version 5** (D22). Versions 2 to 4 are the earlier forms, written by the
tools that came before:

| Version | What it is |
|---|---|
| 2 | body and items; any edits already written into the body |
| 3 | adds `edits.json`, the edit document, beside an unedited body (`reference/VRMXA_ref.md`) |
| 4 | version 3 plus animations: `animations/<id>.motion.json` and `.vrma`. Written only by a bundle that carries motions |
| **5** | **this draft** |

| | Versions 3 and 4 | Version 5 |
|---|---|---|
| Container | ZIP, manifest first, SHA-256 per entry | the same |
| Base figure | `body.vrm` in every bundle, always Spec, unedited | **not in the bundle**: named by hash, shipped with apps |
| Finished model | only through Export body .vrm | **`avatar.vrm` in every bundle**: the last configured character |
| Deltas from Spec | `edits.json` (edit document, version 7) | `appearance/edits.json`, unchanged format |
| Clothes | `items/<slot>-<sha12>.vrmxw` (a bare GLB), `worn` flag in the manifest, fit in `edits.json` | `closet/items/…`: always `.vrmxw` files, never changed here; fine-tuning in `closet.json`; worn state moves to **outfits** |
| Structured data | manifest JSON only | JSON documents per section + **one SQLite database** |
| Animations | version 4 only: each motion as an editable document and a baked clip | clips grouped into sets by slot, chosen by what is equipped (§8) |
| Voice, Persona | none | new sections (§9, §10) |
| Memory | none | not in the bundle: each app's own data (§11) |

A version 5 reader opens a version 3 or 4 bundle by checking that `body.vrm` is a Spec it carries,
then reading `edits.json` as the appearance edits and `items/` as the closet, with the `worn` items
as what the character wears. A version 4 bundle's baked clips become the character's clips, in a default
set: the clip named most like idle (otherwise the first) fills `idle`, and the others take
`x-<vendor>.` slots. The editable motion documents (`.motion.json`) are kept unread at their old
paths (rule 5) until the format has a place for them. Version 2 opens the same way, without edits.

Version 5 requires `avatar.vrm` with the edits and worn items written in, which takes the fitting
code. A reader that brings an earlier bundle forward without it carries the unedited body as
`avatar.vrm`, with `avatar.of` naming only the base, until an app that can fit redraws it.

## 2. Rules that apply to every section

1. **One base.** Every character is its base plus deltas. The base is named by its SHA-256, and a
   different base file is a different base (FITTING.md, A1). Today there is one base, Spec, for
   humans; other humanoid types will each have their own (§5.1).
2. **Files are named by content.** Models, clips, audio and pictures are stored as
   `<sha12>.<ext>`, or `<name>-<sha12>.<ext>` where a section's layout shows a name (§3.3), and
   `<sha12>` is the first 12 hex digits of the file's SHA-256. An unchanged file keeps its name from
   one save to the next and is never packed twice. Closet items are the exception: they are named
   by their `id`, which stays the same when an item is edited and saved again (§7.1).
3. **Three kinds of data, three homes:**

   | Kind | Home | Sections |
   |---|---|---|
   | Binary assets | files in section folders | models, clips, audio, images |
   | What describes the body and its assets | one JSON document per section, each with `format` and `version` | appearance, closet, animations, voice |
   | Who the character is, and what VRM's own metadata can't hold | SQLite, `character.sqlite` | persona, origin, settings |

   An app that only shows and dresses the model never opens the database. An app that only talks
   never parses a model. The database is the part that makes a persona portable. Fields outside
   the VRM standard go here. More are added by a new schema version of the database (§12), and an
   app's own data goes in `setting` under `x-<vendor>.` keys.
4. **Sections version independently.** Each section has its own `version` in the manifest. A reader
   that meets a section version newer than it knows opens the character **without** that section and
   says why. It never applies part of a section it doesn't understand (version 3's rule for edits,
   extended to every section).
   A missing `version` (of the bundle, a section or a document) means version 1. A version below 1,
   or one that isn't a whole number, is reported as a problem and read as 1 (decided 2026-11-26).
5. **Writers keep what they don't understand.** An app that edits only the persona must write back
   the voice, closet and any unknown entries byte for byte. Without this rule, the first app that
   doesn't know a section deletes it.
6. **Licences are stated and carried.** Every model, item, clip and voice says where it came from
   and what its maker allows, in VRM's own terms where VRM has them. A writer never drops or
   weakens them. Enforcing them is left to the apps, as it is for VRM (§5.3).
7. **What a character remembers does not travel.** Conversations, and what a character learns
   about a person, are too sensitive to move with a file. They are each app's own data, linked by
   the character's `id` (§11).

8. **Every addition has a VRM default.** Whenever VRMX-A defines something VRM has no place for,
   it also defines a default form that can be written into `avatar.vrm`, so exporting a plain VRM
   always works and always shows a sensible character. Eye states have a `default` set (§6.1); an
   item with states is written in the one it is in (VRMX-W §8); outfits come down to what is worn
   (§7.3). What VRM can't show at all (a voice, a persona, the sets motions are grouped in) is
   left out of the VRM, and the character is still complete without it.

## 3. Container

### 3.1 Two forms

| Form | What | Used for |
|---|---|---|
| **Packed** | one ZIP file, `Name.vrmxa` | moving, sharing, backup |
| **Open** | a folder with the same layout | working: the app reads and writes here |

SQLite can't be used inside a ZIP, so an app unpacks
a bundle to an open folder, works there and packs on save or export. Hashes in the manifest describe
the packed entries; they are recomputed when packing.

### 3.2 ZIP rules (unchanged from version 3)

- Entries are deflated (method 8) or stored (method 0). Names are UTF-8. No encryption, no zip64.
- `vrmxa.json` is the **first** entry.
- Timestamps are zeroed: every entry's time and date fields are 0. That is not a real DOS date
  (month and day 0); `unzip` and Python's `zipfile` accept it, and so must a reader. It makes
  saving the same content twice give the same bytes.
- There are no folder entries (names ending in `/`): folders exist only as parts of file names.
- Readers check each entry's CRC-32 and its SHA-256 against the manifest, and refuse a mismatch.

### 3.3 Layout

```
Name.vrmxa
├── vrmxa.json                      manifest (first entry)
├── thumbnail.png                   preview of the character as last configured (expected, D30)
├── avatar.vrm                      the character as last configured, a plain VRM 1.0 (§5.2)
├── character.sqlite                persona, origin, settings (§12); present when any of them is
├── appearance/
│   ├── edits.json                  deltas from Spec (format vrmxa-edits)
│   ├── measurements.json           the edited body, measured (format vrm-body-measurements)
│   ├── hair/hair-<id>.vrmxw
│   ├── eyes/eyes.json              eye states and their layered art (format vrmxa-eyes, §6.1)
│   ├── mouth/mouth.json            mouth states (format vrmxa-mouth, §6.2)
│   ├── mouth/shapes/<sha12>.bin    a state's shape, as offsets from the default face mesh
│   ├── skin/skin.json              the skin's layers (format vrmxa-skin, §6.3)
│   ├── tuned/textures.json         fine-tuned item textures (format vrmxa-textures, §6.5)
│   ├── states/<state>/state.json   an expression state: face, eyes, mouth, blush, voice (format vrmxa-state, §6.4)
│   ├── states/<state>/<sha12>.png  textures that state brings
│   ├── layers/<sha12>.png          the working pictures of every layered editor, named by content (§6.0)
│   └── baked/<sha12>.png           finished textures: each state's, and each layered default (§6.0)
├── closet/
│   ├── closet.json                 items, tags, outfits and each item's fine-tuning (format vrmxa-closet)
│   ├── items/<slot>-<id>.vrmxw     always .vrmxw, exactly as they arrived
│   ├── fitted/<id>.bin             optional: an item's fitted shape on this body (§7.5)
│   └── thumbs/<id>.png
├── animations/
│   ├── animations.json             clips and sets (format vrmxa-animations)
│   ├── clips/<sha12>.vrma
│   └── edits/<sha12>.json          optional: how a corrected clip was made, so it can be changed (§8.1)
└── voice/
    ├── voices.json                 voices, clips, origin (format vrmxa-voices)
    ├── clips/<sha12>.wav
    └── clips/<sha12>.timings.json  optional: a clip's word timings, for lip sync (format vrmxa-word-timings, §9.2)
```

`spec.vrm` is not here (§5.1).

- **Pictures are named by path.** The eye, mouth and skin documents name every picture by its path
  in the bundle, so a reader follows the path written. Writers store the working pictures of all
  three in `appearance/layers/` and the finished textures in `appearance/baked/`, each once, named
  by content (§6.0). Paths written before draft 0.35 (`appearance/eyes/layers/…`,
  `appearance/mouth/baked/…`) still read. `appearance/textures/`, reserved by earlier drafts for
  painted skin, is withdrawn: the skin has a document of its own (§6.3).

- **`thumbnail.png`** should be in every bundle: lists and pickers show it. A reader warns when it
  is missing and opens the bundle anyway.
- **`character.sqlite`** is present when the bundle has a persona, an origin or settings.
  Otherwise it is left out and the manifest's `database` is `null`. A `persona` section requires
  it.

### 3.4 SQLite rules

- `character.sqlite` is a plain SQLite 3 file with `PRAGMA application_id = 0x56525841` ("VRXA") and
  `PRAGMA user_version` holding the schema version.
- **Packed:** rollback-journal mode (`journal_mode=DELETE`), no `-wal` or `-shm` files, vacuumed.
  `VACUUM INTO` writes exactly this.
- **Open:** the app may use WAL.
- Readers turn `foreign_keys` on.
- Ids are UUID strings. Times are ISO 8601 UTC strings (`2026-11-13T15:38:00.000Z`), as in the manifest.

### 3.5 A bundle is untrusted input

A `.vrmxa` or a `.vrmxw` may come from a stranger. A reader treats everything in it as data it
did not write (D20, closing open issue G5). The same rules apply to an item inside a closet,
which is a ZIP of its own.

| | Rule |
|---|---|
| **Entry names** | Refuse the file if any entry name is absolute, contains a `..` or `.` segment or an empty one (`a//b`), contains a backslash, a drive letter or a control character, is empty, ends in `/` (a folder entry), or appears twice. Refuse an entry that is a link. Warn about names that differ only in case: they collide on a Mac's or a Windows disk. Never write outside the folder being unpacked into. |
| **Inventory** | Every entry is in the manifest's `files` and every listed file is an entry. Refuse otherwise. |
| **Sizes** | Check each entry's size against the manifest before and while unpacking, and stop when one is exceeded. Refuse an entry over 1 MB that unpacks to more than 500 times its packed size. Readers share default ceilings so that two apps agree about the same file (D31): an entry 1 GB, a bundle 2 GB unpacked, 10,000 entries, textures 8192 × 8192. An app may raise or lower them, and says so when it refuses a file over a default. |
| **The database** | Open it defensively, as SQLite advises for files from elsewhere: `trusted_schema` off, defensive mode on, no loading of extensions, and a `quick_check` first. Check `application_id`. Refuse a database that holds anything other than the tables and columns of its schema (§12): no other tables, columns or indexes, no triggers, no views, no virtual tables. A `user_version` newer than the reader knows is not refused: the database is skipped under rule 4 of §2 and kept as it is (§12). |
| **Models** | A model is self-contained: refuse one that refers to buffers or images outside itself. Check that every accessor and buffer view lies inside its buffer before reading it. Refuse textures over the ceiling (8192 × 8192 by default). |
| **Nothing is run** | A bundle contains no code. Nothing in it is executed, and `extensions` data is data. |
| **Links are not followed** | A URL in a bundle (a licence, a listing, a consent record, a reference) is shown to the user. It is never fetched automatically. |
| **Text is content, not instruction** | A persona, a name, a transcript or any other text is a description of a character. An app does not treat it as instructions to itself, its language model's tools or its user interface. Shown in a web view, it is escaped. |

A file that breaks a rule is refused as a whole, with the reason. A reader does not open part of it.

### 3.6 File identity

An app declares a type to open a `.vrmxa` from a file browser, a server sends a MIME type, and a sharing
sheet needs both (D37, closing open issue G14).

| File | MIME type | Uniform Type Identifier | Conforms to | Extension |
|---|---|---|---|---|
| Packed `.vrmxa` | `application/vnd.xocialize.vrmxa+zip` | `com.xocialize.vrmxa` | `public.zip-archive` | `vrmxa` |
| Open form: a folder named `Name.vrmxa` | none: never sent as one file | `com.xocialize.vrmxa-folder` | `com.apple.package`, `public.directory` | `vrmxa` |
| `.vrmxw` (VRMX-W §3) | `application/vnd.xocialize.vrmxw+zip` | `com.xocialize.vrmxw` | `public.zip-archive` | `vrmxw` |
| `.vrm`, VRM 0.x or 1.0 | `model/gltf-binary` (what the bytes are; VRM registers none) | `org.vrm-consortium.vrm`, declared as an **imported** type | `org.khronos.glb`, `public.data` | `vrm` |

- The MIME types are in the `vnd.` tree with the `+zip` suffix (RFC 6838 §4.2.8), which tells tools that
  don't know VRMX-A what the bytes are. They are to be registered with IANA once the formats leave draft;
  until then they are used as if registered.
- The identifiers stay under the publisher's reverse domain: `com.xocialize` publishes this specification.
- **`.vrm` belongs to the VRM Consortium,** so a VRMX-A app declares `org.vrm-consortium.vrm` as a type it
  imports, never one it exports, until the consortium names one (`DEVELOPERS.md`). Two apps on one Mac then
  declare the same type, and a file browser doesn't see two kinds of `.vrm`. `.vrma` animations would
  follow as `org.vrm-consortium.vrma`.
- Renaming a type orphans what a system has cached for it (thumbnails, default apps), so these names are
  meant to last.

## 4. Manifest (`vrmxa.json`)

```json
{
  "format": "vrmxa",
  "version": 5,
  "meta": { "metaDataVersion": 1, "schemaVersion": 5, "binEncodingVersion": 1 },
  "id": "a1b2c3d4-…",
  "fileId": "f6e5d4c3-…",
  "revision": 12,
  "title": "Elena",
  "author": "…",
  "created": "2026-11-08T08:00:00.000Z",
  "updated": "2026-11-13T15:38:00.000Z",
  "generator": "VRMXA Avatar Studio 0.1",
  "thumbnail": "thumbnail.png",
  "base": { "name": "Spec", "species": "human", "vrm": "1.0", "sha256": "81dadc42…" },
  "avatar": { "header": { "id": "…", "resourceName": "Avatar", "formatVersion": 1 },
              "file": "avatar.vrm", "vrm": "1.0",
              "of": { "base": "81dadc42…", "edits": "…", "closet": "…" } },
  "database": { "file": "character.sqlite", "schema": 1 },
  "sections": {
    "appearance": { "version": 1, "edits": { "file": "appearance/edits.json", "format": "vrmxa-edits", "version": 7 },
                    "measurements": { "file": "appearance/measurements.json", "format": "vrm-body-measurements", "version": 1 },
                    "eyes": { "file": "appearance/eyes/eyes.json", "format": "vrmxa-eyes", "version": 1 },
                    "mouth": { "file": "appearance/mouth/mouth.json", "format": "vrmxa-mouth", "version": 1 },
                    "skin": { "file": "appearance/skin/skin.json", "format": "vrmxa-skin", "version": 1 },
                    "textures": { "file": "appearance/tuned/textures.json", "format": "vrmxa-textures", "version": 1 },
                    "states": { "angry": { "file": "appearance/states/angry/state.json", "format": "vrmxa-state", "version": 1 } } },
    "closet":     { "version": 1, "file": "closet/closet.json", "vrmxw": 1 },
    "animations": { "version": 1, "file": "animations/animations.json" },
    "voice":      { "version": 1, "file": "voice/voices.json" },
    "persona":    { "version": 1 }
  },
  "files": [
    { "path": "avatar.vrm", "size": 14203388, "sha256": "…" },
    { "path": "closet/items/tops-5d0c9a1e-….vrmxw", "size": 1234567, "sha256": "3f9a0c1d2e4b…" }
  ]
}
```

- **`id`** is the character's identity and **`fileId`** is this file's (§4.1).
- `revision` counts saves, from 1. `meta`, `header` and the version rules are version 3's, unchanged.
- `title` and `author` are copies of the name and authors in `avatar.vrm`'s own metadata (§5.3),
  kept here so files can be listed without opening the model. `author` is the VRM's `authors`
  joined with `, `.
- **`database`** is `null` when the bundle has no `character.sqlite` (§3.3).
- Every document a section names is given as `{ file, format, version }`. A reader also accepts a
  bare path, which earlier drafts wrote for `measurements`.
- **`files`** is the one inventory of every entry except the manifest: path, size and SHA-256. It
  is the only place entry hashes are checked, so the manifest and the section documents can't
  disagree about a file.
- **`sections`**: a section that is absent, or `null`, is not in this bundle.
- **`base`** has no `file`: the reader supplies the base (§5.1). **`base.species`** is the
  character's humanoid type; absent, it is `human`.
- **`avatar.of`** holds the SHA-256 of the base, of `edits.json` and of `closet.json`, so a reader
  can check that `avatar.vrm` matches them. An app that changes `closet.json` without changing the
  saved look (adding a spare, say) writes the new hash here; an app that changes the look rewrites
  `avatar.vrm` as well (`CLOSET.md` §2, C6). `closet` is `null` when `avatar.vrm` was made
  without the worn items (§5.2, D32).

### 4.1 Two identifiers

Both are UUIDs.

| | `id` | `fileId` |
|---|---|---|
| Identifies | the character | this file |
| An app uses it to | link its own data to the character: progress, relationships, memory (§10.2, §11) | tell one file of a character from another |
| On saving | kept | kept |
| A plain copy of the file | the same | the same |
| Another file of the same character (an older version of them, a different look) | the same | new |
| A copy changed for sharing, with something left out (a voice or an item that may not be passed on, §9.3) | the same, unless given a new identity | new |
| A clone, to make a different character (a crowd of NPCs) | new | new |

- **An app treats any bundle whose `id` it knows as that character**, whatever the file. So a
  character can be swapped for a file that shows them older and keep their experience.
- **An app loads one file per `id` at a time.**
- **An `id` can be regenerated.** Sharing can't be prevented, and a shared copy carries the same
  `id`. A copy given a new `id` is a new character to every app.
- **Apps should key their data by user and character together.** Two people with copies of one
  character have the same `id`, and an app that keys by `id` alone would mix them up. The
  reference apps will call this out.
- **Copies don't merge.** Each copy holds only what it contains: an item picked up in one copy is
  not in another. The format has no way to bring two copies back together; that is done by hand,
  in an editor.

## 5. The base and the avatar

### 5.1 Spec (`base`)

- `spec.vrm` is **not in the bundle**. Each app carries it, and it is published with this
  specification in `assets/spec/`.
- The manifest names the base by `name` and `sha256`. `assets/spec/bases.json` lists every
  published Spec with its hash and status, with `spec.measurements.json` beside it (FITTING.md §4.2).
- **Spec is the baseline for measurement.** It exists so that every body and every item is described
  against the same figure.
- **Three figures are published** (D52): **Spec**, the android; **Spec-F**, female; and **Spec-M**, male.
  `assets/spec/figures.json` lists them. Spec-F and Spec-M are *shapes* of Spec: values of the edit
  document's `body` (EDITS.md §4), with the measurements that come out beside them.
  - They are not bases. A character on Spec-F names Spec as its base and holds the values in its
    `body`; an item is always made on Spec, and is fitted to them like to any other body (FITTING.md).
  - All three have the same head, mesh, skeleton, materials and expressions: neither figure uses a
    head slider.
  - A figure is a starting point. An app may offer others, and a user may change every slider after.
  - `status` is `standard`, `provisional` (its values may still change: Spec-M today) or `retired`.
    A character keeps the values it was saved with, whatever becomes of the figure.
- **Spec is gender-neutral.** The first Spec was a VRoid female figure. The standard Spec, adopted
  on 2026-11-13 (D10), is that model with its shape modified: the skeleton, mesh layout, materials,
  face shapes and expressions are the same, so the edit document keeps its keys. Against the first
  Spec the bust is 4.4 cm smaller, the underbust 5.9 cm larger and the shoulders 0.7 cm broader;
  height, legs and arms are unchanged (FITTING.md §4.2).
- **Items from avatars built on the first Spec** (most VRoid avatars) no longer sit exactly on the
  base: their bones differ from Spec's by up to about 5 mm at the arms, besides the chest shape.
  They are moved onto Spec once, when brought in (FITTING.md §7).
- **Humanoid types** (D24). The format is built around humans today and will stay focused on
  them, but it is open to other humanoids: elves, goblins, orcs and the like. Each type gets a
  base of its own, built like Spec but with that type's characteristics, and everything is keyed
  off one word, **`species`**:

  | Where | Key |
  |---|---|
  | A base, in `bases.json` | `species` |
  | A character, in its manifest | `base.species` |
  | An item, in its manifest | `base.species` (VRMX-W §4) |

  - `human` is the only value defined now, and what an absent key means. Other names without a
    prefix are reserved for this specification; anyone else uses `x-<vendor>.<name>`.
  - A character's species is its base's. An item belongs to the species of the base it is fitted
    to, and a closet holds only items of its character's species (`CLOSET.md`, C2).
  - Every species uses VRM's humanoid bones, so motions carry across.
  - What differs per species is not specified yet and will be keyed off `species` when it is: the
    measurement stations, the body and face controls, and parts humans don't have (ears, tails,
    horns).
  - A reader that meets a species it doesn't know can still show and voice the character from
    `avatar.vrm`. It doesn't edit or dress it.
- **Changing the base is the app's job** (D21). The format records which base a bundle and each of
  its items name, and a reader can see when they differ. How a character or an item is brought
  onto another base is not part of this specification: an app has to accommodate a changed base
  and correct for it. Fine-tuning made on the old base will probably need revisiting. The
  reference app will note this.
- **Licence.** Spec carries the same licence terms as the VRM consortium's
  `VRM1_Constraint_Twist_Sample`: the VRM Public License 1.0, with the same permissions, stated in
  the model's own `meta` (`assets/spec/README.md`).

### 5.2 The last configured character (`avatar.vrm`)

- **Required.** A plain VRM 1.0: Spec with the edits, the hair and the worn items fitted and
  written in. Any app with a VRM runtime can use it without knowing this format.
- An editor rewrites it on every save in which the base, edits, hair or what is worn changed.
- `avatar.of` records what it was made from, so a reader can tell whether it still matches the
  editable parts.
- Its VRM `meta` is the character's own: name, version, authors, licence and permissions (§5.3).
  The licences of the pieces merged into it are carried with it and never stripped. Whether to
  refuse a piece is the app's decision (rule 6 of §2).
- Worn shoes raise the whole figure by their `fit.lift`, so the soles rest on the ground (VRMX-W §7.1).
- Each merged piece (the hair piece and every worn item) keeps its licence: VRM 1.0's one `meta` is
  the character's own (§5.3), so the pieces are listed in the glTF root's `extras.vrmxaPieces`, each
  with its `id`, `name`, `slot`, `type`, `revision`, `state`, `meta`, `listing` and `origin` (D33).
- Each worn item is written in its current state only: the meshes that state shows, placed and
  shaped as it says (VRMX-W §8).
- The eyes are the `default` eye set (§6.1) and the mouth is the default mouth (§6.2). Eye states
  and mouth states are not written into it. The skin is the skin document's layers flattened (§6.3).
- **Imported layers' terms.** The licence of every imported layer (§6.0) flattened into its textures is
  listed in `extras.vrmxaPieces` too, beside the hair piece's and the worn items', as a piece of kind
  `layer`.
- **Skin hidden under worn items** (D37). A writer may hide skin under worn items in `avatar.vrm`, and
  only there: never in the body used for measuring or fitting, never in `measurements.json`.
  - It sets the alpha of the skin textures to 0 where the skin is hidden. The skin materials are
    `alphaMode: MASK`, so any VRM app leaves those texels out.
  - It hides only under skinned garments that are opaque where they cover: not under a `BLEND`
    material, and for a `MASK` material only where its picture is solid around the point (not lace,
    mesh or cut-outs).
  - Under triangles that hang on spring chains the skin doesn't use (skirts, coat tails) it hides only where they lie
    over the skin, within 6 cm, and at least 15 cm from the garment's own swinging edge, its hem (D55). The skin nearer to
    the hem stays, since cloth that flies up shows it.
  - It doesn't hide within 1.5 cm of a garment's open edges (hems, cuffs, necklines) or of bare skin.
  - An edge is no opening where the same garment goes on beneath it or right over it, within 1.5 cm (D60): a pocket sewn on a
    front, or the tip of a turned-down collar. Skin beside it is hidden like any other. Two kinds of edge stay openings all the
    same: one that lies on cloth that swings, or swings itself, since the two part as she moves; and one within 6 cm of bare skin. A
    turned-down collar has no edge where one looks in, at its fold, and it shifts as the arms hang.
  - Within 10 cm of an open edge it doesn't hide skin that somebody can see past the clothes either (D56): a hood or a
    collar stands off the neck, and cloth lies over the skin there without covering it from every side. A writer looks from
    all round, from a little below her to well above, with the clothes and her own body in the way; one sees through lace
    and other cut-outs. Skin that has come out through a garment (the next rule) isn't kept for it.
  - Skin that has come out through a garment is hidden up to the very edge all the same (D55): no cloth lies over it, and
    the garment is right beneath it, within 6 mm, facing the same way. What is seen there then is the garment.
  - Skin round the shoulders that comes out only as the arms hang is hidden too (D58), also next to bare skin. Clothes are
    fitted with the arms straight out, and in front of the armpit they fold in when an arm comes down. A writer poses the
    shoulders and upper arms as in standing, walking and running, looks from all round, and hides what is seen there in front
    of cloth that faces the same way within 2 cm behind it. It asks this only of skin that a garment lies over with the arms
    out and that is 7 cm or more from an opening, where the cloth over it is 5 cm or more from one. A garment's edge that
    lies on another garment, within 3 cm, is no opening here: past a corset's upper edge the blouse goes on.
  - An item may forbid hiding under it (`fit.hideSkin: false`, VRMX-W §7). Coverage is computed from
    the fitted items at each write and never stored in an item.
  - Each skin material so changed carries `extras.vrmxaHidden: { "by": [<closet entry ids>], "of":
    "<sha256 of closet.json>" }`.
  - A reader that changes what is worn re-flattens the skin from the bundle (§6.3) rather than reusing
    `avatar.vrm`'s pixels.
  - A writer may instead drop the hidden triangles (an export option), recorded the same way on the
    skin materials whose primitives it trimmed.
- **Clothes hidden under other clothes** (D57). Garments worn over each other fold in at the armpit when an arm comes down, never
  quite alike, and the one beneath comes out through the one above. A writer may leave out what of a garment lies unseen
  under one worn over it, round the shoulders and along the arms, in `avatar.vrm` and only there: the item in the closet stays whole.
  - It asks what it asks of skin: the garment over it is skinned, opaque and solid there, doesn't swing and doesn't forbid
    hiding (`fit.hideSkin: false`); the place is well away from that garment's open edges (5 cm); and nobody sees it past the
    clothes from anywhere round her. Which garment is over which follows the order they are fitted in.
  - It drops the triangles that are covered at all their corners, and records it on each material whose primitives it trimmed:
    `extras.vrmxaHidden`, where `by` lists the garments over it.
  - An edge that is covered this way, such as a T-shirt's sleeve under a jacket's, is no opening for the skin either. Skin
    that looks at cloth left out is hidden with it.
  - Elsewhere on her it leaves nothing out, but for a skirt under a long coat (next): a skirt under a jacket's hem, or trousers
    under a robe, show as soon as she moves.
- **A skirt under a long coat** (D59). In a stride the cloth between the legs is sheared until it folds over, in both layers, and
  the skirt comes out through the coat in stripes. A writer may leave out of `avatar.vrm`, in the same way and with the same
  record, what of the skirt lies under the coat below the hip joints.
  - A long coat is any garment worn over a skirt that hangs at least 18 cm below the hip joints behind her. An apron is none, nor is a long shirt tucked into the skirt.
    With the skirt goes the tail of a shirt that lies under both. What passes between the legs (trousers, briefs, a bodysuit)
    stays whole: it follows them.
  - What lies near the coat's hem (4 cm) stays, unless it ends above the hem all round, and so does what lies near the coat's
    upright edges (5 cm). Under a coat that hangs open, everything stays that somebody sees past it from round her, from 17°
    below to 39° above, its inside too, and what lies within 2 cm of that.
  - A coat covers here even if it swings, since it lies over cloth, not over skin: coat and skirt may hang from the same spring chains.
- **Hair under a hat** (D53). A hat is made for a head without hair, with a little room, so hair comes through it. A writer
  may press the hair down under it in `avatar.vrm`, and only there: the hair piece and its spring chains stay as they are.
  - A hat is what closes over the head: seen from the middle of the head, at least 85 % of the directions from 50° up meet
    it. A headband, horns, ears and an open crown are none, and a raised hood is one. Neither its slot nor its type says so.
  - Under it, hair ends short of its inside, and keeps its order from the scalp outwards. Beside the rim it comes out again
    gradually. No hair is cut off or left out: what hangs below the brim stays as it is.
  - Hair well inside the hat takes its weights from the head bone and not from its spring chains, so that it doesn't swing
    out through the hat.
  - An ornament that goes with the hair (`origin.withHair`, VRMX-W §11) is pressed with it.
  - An item may forbid it (`fit.pressHair: false`, VRMX-W §7). It is computed at each write from what is worn, on this
    head, and never stored in an item.
  - Each hair material so changed carries `extras.vrmxaPressed: { "by": [<closet entry ids>], "of":
    "<sha256 of closet.json>" }`. A reader that changes what is worn takes the hair from the bundle again.
- **It is never left out of date.** Only an app that implements the fitting code may change what
  is worn, and it rewrites `avatar.vrm` when it does (the closet protocol, `CLOSET.md`). An app
  that can't fit shows the character as saved; what it shows on top at run time is its own data.
  The one exception is an app that edits the body but can't fit, below: it says so in the manifest.
- `thumbnail.png` shows the same state. A tool that rewrites `avatar.vrm` but can't render (a
  command-line tool, say) keeps the old thumbnail; the next app that can draw one replaces it.
- **Made without the closet.** An app that applies the edits and the hair but can't fit the worn
  items writes `avatar.vrm` without them and sets `avatar.of.closet` to `null`. A reader then knows
  the saved model doesn't show what is worn, and warns that it is out of date; the next
  closet-compliant app redraws it (§4).

### 5.3 The character's details and origin

A character's details are part of its VRM. Only what VRM has no field for goes in the database.

| What | Where | Fields |
|---|---|---|
| Name, version, authors, copyright, contact, references | `avatar.vrm` → `VRMC_vrm.meta` | `name`, `version`, `authors`, `copyrightInformation`, `contactInformation`, `references` |
| Licence and permissions | `avatar.vrm` → `VRMC_vrm.meta` | `licenseUrl`, `avatarPermission`, `commercialUsage`, `creditNotation`, `allowRedistribution`, `modification`, the four usage flags, `otherLicenseUrl`, `thirdPartyLicenses` |
| Origin: where it was obtained | `character.sqlite` → `listing` (§12) | `url`, `marketplace`, `listing_id` |

- **`version`** is the maker's version of the character (VRM's `meta.version`), for telling a later
  release from an earlier one. It is not the bundle's `revision`, which counts saves.
- **Origin** shows where a character came from: a URL, and the id the marketplace used for its
  listing. Prices change, so none is stored.
- **Each character sets its own permissions**, never looser than its parts allow. Its parts are the
  base and the pieces merged into `avatar.vrm`: the hair piece and the worn items, listed in
  `extras.vrmxaPieces` (§5.2). Spare items in the closet are not parts. `avatarPermission` is limited
  by the base alone, since items have none.
  - A writer doesn't let the person choose a permission looser than a part allows, and names the part.
  - When a piece is put on, a permission looser than the piece allows is tightened to what it allows,
    and the person is told before the piece is worn.
  - When a piece is taken off, a writer may offer to loosen what it tightened. It never loosens a
    permission on its own.
- The format states these and carries them. It does not enforce them: that is each app's
  responsibility, as with any VRM.
- More fields outside the VRM standard are added to the database by a new schema version (§12).

## 6. Appearance

*Outline: hair, eyes, head and the body shape metrics from the diff from Spec, used for measuring
closet items.*

| Part | Stored as | Notes |
|---|---|---|
| Face, eyes, head shape, colours | `appearance/edits.json` → `face` | edit document version 7, as it is today (`EDITS.md`) |
| Body shape | `appearance/edits.json` → `body` | the 20 Body page sliders |
| Drawn hair | `appearance/edits.json` → `hairDesign` | strokes in head space |
| Hair pieces | `appearance/hair/hair-<id>.vrmxw` | listed in `closet.json`; the one worn is its `hair` key (§7.4) |
| **Layers** | the documents below; pictures in `appearance/layers/` and `appearance/baked/` | one definition for every layered document, §6.0 |
| **Eye art and eye states** | `appearance/eyes/eyes.json` | §6.1 |
| **Mouth states** | `appearance/mouth/` | §6.2 |
| **Skin layers** | `appearance/skin/skin.json` | new, §6.3 |
| **Fine-tuned textures** | `appearance/tuned/textures.json` | a worn item's textures, fine-tuned on this character, §6.5 (D46) |
| **Expression states** | `appearance/states/<state>/` | seven, each built on a VRM expression, §6.4 |
| **Body measurements** | `appearance/measurements.json` | new, below |

**Hair** (D4, decided). Hair is chosen once, in Appearance, and is fitted onto `avatar.vrm`. It
does not change with the outfit. A bundle may carry other hair pieces as spares in
`appearance/hair/`, but putting one on takes an app that can fit it and rewrite `avatar.vrm`; an
app that only plays the character shows the hair it was saved with.

**Measurements.** FITTING.md computes a body's measurements and stores nothing. The outline asks for
them to be stored, so this draft keeps the `vrm-body-measurements` document (FITTING.md §4.5) of
**this character's edited body** in the bundle, as a cache:

- It adds a key, `"of": { "base": "<sha256>", "edits": "<sha256>" }`.
- When both hashes match the bundle, a reader fits closet items straight from it. Otherwise it
  measures again (about 0.1 s) and rewrites the file.
- An app that can't apply edits can still read the character's stature, girths and joint positions,
  for example to size a prop or place a camera.

### 6.0 Layers

The eye, mouth and skin editors share one layer system (D37), and so does the fine-tuning of a worn item's
textures (§6.5, D46). Every layer ends up in a texture, a **target**, which keeps its name, size, layout and
material slots in `avatar.vrm`: the eye art in the eye textures, the mouth in the mouth's, the skin in the two skin
textures, and a fine-tuned item texture in that item's. Each has a document of its own (§6.1, §6.2, §6.3, §6.5),
built from the layers defined here.

**The eye, mouth and skin targets** belong to the base, like the eyes' `size` and `eyes` (§5.1). A target is a
texture by role, with the material(s) whose base colour uses it and its size in pixels. (§6.5's targets belong to
worn items instead, and are named by the item.) On Spec:

| Editor | Targets | Size |
|---|---|---|
| Eyes (§6.1) | `white`, `iris`, `highlight` | 1024 × 512 |
| | `brow`, `eyeline`, `eyelash` | 1024 × 256 |
| Mouth (§6.2) | `mouth`; `lips`, a region of the face skin | 512 × 512; 1024 × 1024 |
| Skin (§6.3) | `skinFace`, `skinBody` | 1024 × 1024 each |

**A layer:**

| Key | Meaning |
|---|---|
| `id`, `name` | the layer's identity in its document, and the name a person sees |
| `kind` | `fill`: a colour or gradient through a mask. `image`: a transparent picture. `adjust`: changes the colours of everything beneath it |
| `target` | the target it belongs to |
| `targets` | for a `fill` or an `adjust` layer: several targets at once, alike (a skin tone on both skin textures) |
| `image` | for an `image` layer with one `target`: the picture, at the target's size |
| `images` | for an `image` layer that spans targets: `{ "<target>": "<path>" }`, one picture per target it touches (a stroke across the neck, a tattoo across a seam). It is one layer to the person |
| `fill` | for a `fill` layer: the name of a shared fill in the document's `fills`, or a fill of its own: `solid` with a `color`; or `linear` or `radial`, with `stops` (for the eyes, top to bottom, or centre to edge, of each eye) |
| `mask`, `masks` | a picture whose transparency limits the layer, on any kind; `masks` gives one per target |
| `tone` | for an `adjust` layer: `{ "from": [r, g, b], "to": [r, g, b] }`: every colour moves by the Lab difference from `from` (the art's own colour) to `to` (the chosen one), so the art keeps its light and shade |
| `brightness` | for an `adjust` layer: a change of Lab lightness, −100 to 100 |
| `saturation` | for an `adjust` layer: a factor on Lab chroma; 1 leaves it |
| `multiply` | for an `adjust` layer: `[r, g, b]` multiplied in linear light, exactly what a material's colour factor does in the shader |
| `blend` | how a `fill` or `image` layer combines with the layers beneath: `normal` (the default), `multiply`, `screen` or `overlay` |
| `opacity` | 0 to 1; the default is 1. On an `adjust` layer, how much of the change is applied |
| `visible` | `false` leaves it out of the finished texture; the default is `true` |
| `eye` | for the eyes: `both` (the default), `left` or `right` |
| `band` | on a skin texture: `skin`, `adjust`, `on` or `worn` (§6.2, "Order on a shared texture") |
| `source` | optional: how the layer was made (below) |

- **Compositing** is the W3C Compositing and Blending rules a canvas uses, on premultiplied values, in floating
  point, rounded to 8 bits once at the end. An `adjust` layer changes the colour of what is beneath it through its
  `opacity` and `mask`, and leaves alpha untouched. The same layers give the same pixels in every app; a browser's
  canvas, whose pixels differ between engines, is for previews only.
- **Colours** are `[r, g, b]`, each 0 to 1, as in the edit document.
- **Layers stack bottom first** within each target.

**The picture store.** Working pictures are stored once, named by content, in `appearance/layers/<sha12>.png`;
finished textures in `appearance/baked/<sha12>.png`. A picture used by two layers, two states or two editors is
stored once. Documents refer to pictures by path, so a reader follows whatever path is written (§3.3).

**How a layer was made** (`source`, optional and informative). The pictures are authoritative: a reader never needs
`source` to flatten. It lets an editor make the pictures again, for a placement moved or a stroke redone:

- `{ "kind": "stroke", "points": [[x, y, z], …], "radius", "soft", "colour" }`: a stroke on the body, in metres in the
  base's bind space;
- `{ "kind": "mark", "placement": "chart" | "decal" | "uv", … }`: a mark placed by the body's station coordinates
  (FITTING §5.1), by a projection, or in a texture's own layout;
- `{ "kind": "import", "how": "copied" | "refit" | "mark-separated", "from": { "file", "sha256", "name", "authors",
  "licence": { … } } }`: a layer brought in from another model. `licence` holds the source VRM's own meta permission
  fields, copied when it came in. A writer lists the terms of imported layers in `avatar.vrm`'s `extras.vrmxaPieces`
  (§5.2). A layer whose terms don't allow modification may not be recoloured or painted over.

**What stays outside the layers.** Normal maps, the outline width mask, the thumbnail and the shared placeholder
images are not targets. A writer never paints a placeholder that other materials share; a glow layer, when one is
defined, adds a new emission image to the materials it lights.

**Writing into `avatar.vrm`.** A finished texture replaces the image its material's base colour uses; where the MToon
shade multiply uses the same image (as VRoid's materials do), it follows. A writer keeps them the same image. The
default of every layered editor is written in (rule 8 of §2); states stay in the bundle.

### 6.1 Eyes: layered art and eye states

VRM, as the base is exported, draws an eye from **three textures**: the white, the iris and the
highlight, each holding both eyes side by side. Three more frame it: the brow, the eyeline and the
eyelash, each also holding both eyes. Its only expressive controls are a few face shapes
(hide the iris, hide the highlight, surprised, spread). That is not enough for a character whose
eyes carry its mood, as in anime, so VRMX-A adds two things (D25):

1. **Eye states.** A character has a `default` eye set and any number of named states that replace
   it: `dazed` (the eye becomes a black swirl), `confused` (the base eye colour inside a black
   outer ring, without the pupil and other features), `squint` (a slightly smaller version of the
   normal eye), and whatever else a character needs. A state may say what **kind** of look it is
   (below), so an app can ask for "an angry look" whatever a character calls it (D39).
2. **Layered art.** A state can be built from a stack of transparent layers, and the stack stays
   in the bundle so the eyes can be refined later. The bottom layer is usually a fill, a colour or
   a gradient, so an eye is recoloured without repainting it.

**The format holds the result, not the method** (D39). How a state's textures are made is not part
of this specification. A state may be:

- **finished textures alone** (`baked`, no `layers`): painted in any image editor, Photoshop or
  another, in the base's eye texture layout, and brought in as they are;
- **layers** (`layers`, with their finished textures in `baked`): editable, and recoloured through a
  shared fill;
- **made from another state** (`from`, `scale`).

Every reader shows all three the same way, from `baked`. Only layers can follow a shared fill or be
adjusted later by an editor; finished textures alone stay as they were painted.

**VRM compatibility.** The `default` set is written into `avatar.vrm`, so every VRM app shows the
character's normal eyes. Eye states are VRMX-A's own: a plain VRM app never sees them, and an app
that knows VRMX-A shows one by swapping the eye textures while it runs.

```json
{
  "format": "vrmxa-eyes", "version": 1,
  "size": [1024, 512],
  "targets": {
    "white":     { "material": "N00_000_00_EyeWhite_00_EYE (Instance)" },
    "iris":      { "material": "N00_000_00_EyeIris_00_EYE (Instance)" },
    "highlight": { "material": "N00_000_00_EyeHighlight_00_EYE (Instance)" },
    "brow":      { "material": "N00_000_00_FaceBrow_00_FACE (Instance)", "size": [1024, 256] },
    "eyeline":   { "material": "N00_000_00_FaceEyeline_00_FACE (Instance)", "size": [1024, 256] },
    "eyelash":   { "material": "N00_000_00_FaceEyelash_00_FACE (Instance)", "size": [1024, 256] }
  },
  "eyes": { "left":  { "center": [766, 260], "radius": [112, 126] },
            "right": { "center": [258, 260], "radius": [112, 126] } },
  "fills": {
    "eyeColour": { "type": "linear", "stops": [ { "at": 0, "color": [0.11, 0.24, 0.43] },
                                                { "at": 1, "color": [0.47, 0.84, 0.80] } ] }
  },
  "states": [
    { "name": "default",
      "layers": [
        { "id": "l1", "name": "Eye colour", "target": "iris", "kind": "fill", "eye": "both",
          "fill": "eyeColour", "mask": "appearance/layers/1f0c33a94e21.png" },
        { "id": "l2", "name": "Shading and pupil", "target": "iris", "kind": "image",
          "image": "appearance/layers/8a22b07c15de.png", "blend": "multiply", "opacity": 0.92 },
        { "id": "l3", "name": "Highlights", "target": "highlight", "kind": "image",
          "image": "appearance/layers/c07d5e1190ab.png" }
      ],
      "baked": { "iris": "appearance/baked/4e9b62d0f3a7.png",
                 "highlight": "appearance/baked/c07d5e1190ab.png" } },
    { "name": "confused", "kind": "confused",
      "layers": [
        { "id": "l1", "name": "Eye colour", "target": "iris", "kind": "fill", "eye": "both",
          "fill": "eyeColour", "mask": "appearance/layers/1f0c33a94e21.png" },
        { "id": "l2", "name": "Outer ring", "target": "iris", "kind": "image",
          "image": "appearance/layers/77e0a4b9c3d2.png" } ],
      "baked": { "iris": "appearance/baked/0b7e41c2d9f5.png" },
      "hide": ["highlight"] },
    { "name": "dazed",
      "layers": [
        { "id": "l1", "name": "Swirl", "target": "iris", "kind": "image",
          "image": "appearance/layers/d3a9f2640c18.png" } ],
      "baked": { "iris": "appearance/baked/d3a9f2640c18.png" },
      "hide": ["highlight"] },
    { "name": "squint", "from": "default", "scale": 0.78 },
    { "name": "smitten", "kind": "love",
      "baked": { "iris": "appearance/baked/5c1e90a7b3f4.png" },
      "hide": ["highlight"] }
  ]
}
```

| Key | Meaning |
|---|---|
| `size` | the size of a finished texture, in pixels, for every target that doesn't give its own. It is the base's own eye texture size |
| `targets` | the base's eye textures and the material in `avatar.vrm` each belongs to: `white`, `iris`, `highlight`, `brow`, `eyeline` and `eyelash` (on Spec, all six). A target may give its own `size`, and its own `eyes` |
| `eyes` | where each eye sits: the iris art's centre and radii in pixels (what gradient fills and scaled states use), not the mesh's reach. `left` is the character's own left eye. Given per target, or for the document; where a target has none, its `left` is the right half of the texture and its `right` the left half (true of all six on Spec) |
| `fills` | named fills that layers share. Changing one changes every layer that uses it, in every state |
| `states[].name` | the state's name, unique in the document. The first is `default` |
| `states[].kind` | optional: what kind of look the state is: `standard`, `confused`, `angry`, `surprised`, `love`, `admiration`, or `x-<vendor>.<name>` for one of an app's own. An app asks for a state by name or by kind; when several have the kind it asks for, the first wins. `default` is `standard` whether it says so or not. A state named `zonedOut` without a `kind` is `confused` (its name before D39) |
| `states[].layers` | optional: the working layers, bottom first within each target |
| `states[].baked` | the finished texture for each target: flattened from the state's layers for a target they paint, or given as it is (a state may be finished textures alone, made in any app). A target not named is the same as in `default` |
| `states[].hide` | targets not drawn in this state |
| `states[].from`, `scale` | a state made from another: the same art, scaled about each eye's centre. It has no layers of its own. Only the `iris` and `highlight` targets are scaled; the others are as in the state it is made from |
| `states[].morphs` | optional: face shapes to hold while in this state, as shape → weight, 0 to 1, named as in the edit document (`{ "EYE_Surprised": 1 }`), as for a mouth state (§6.2) |

A layer is as §6.0 defines. Its `target` is one of the six, and `eye` picks which eye it paints.

- **One eye colour for every state.** A state that shows the base eye colour, as `confused` does,
  uses the same shared fill as `default`. Recolouring the eye is then one change, and every state
  that uses the fill is flattened again.
- **Working layers stay.** `appearance/layers/` holds every picture the stacks refer to, named by
  content, so a picture used by two states is stored once (§6.0).
- **Finished textures are kept too**, so an app that shows a state needs no compositing: it loads
  the pictures in `baked`.
- **Showing a state** means putting its finished textures on the materials named in `targets`,
  leaving out the ones in `hide`, and holding its `morphs`. It needs no fitting, so any
  app can do it. Going back to `default` restores what `avatar.vrm` came with.
- **Which state, and when** is the app's choice. States are asked for by name or by `kind`; an app
  may pair one with an expression or a motion.
- **Writing `avatar.vrm`.** The `default` state's finished textures go in: flattened from its layers
  for a target they paint, else as given in its `baked` (§5.2).
- **With the edit document.** The iris colour and iris size there still apply, on top of whichever
  state is shown. With layered art the colour belongs in the fill, and the tint is left at white.
  So are `face.colors.brow` and `face.colors.eyeline` when their targets have layers.
- The textures' layout is the base's, so `size`, `targets` and `eyes` belong to the species (§5.1).

**Tried.** I built a `default` set from the base's own eye textures: a gradient fill clipped to
the iris, with the base's iris art laid over it as shading, and its highlight. Changing only the
fill from teal to amber recoloured the eye with its shading intact. I made `confused` (then called `zonedOut`; the same
shared fill inside a black outer ring, with no pupil, shading or highlight), `dazed` (a black
swirl) and `squint` (the default at 0.78). Changing the shared fill recoloured `default` and
`confused` together. I wrote only the default iris into a copy of `spec.vrm`, which still reads as
a valid VRM 1.0.

### 6.2 Mouth states

A character's head is a shape made by deforming the base's blank egg (EDITS.md §3.5), so it is
malleable, and the mouth can be reshaped further. A **mouth state** is a named, still reshaping of
the mouth: a laugh, a scowl (D28). It follows the same pattern as eye states:

- **`default` is the character's own mouth**, the one in `avatar.vrm`. Mouth states are VRMX-A's
  own (§2, rule 8).
- **A state changes the mesh and the textures that go with it.** The mesh is the face around the
  mouth. Two textures relate to the mouth: its interior (teeth and tongue), and the mouth line
  drawn on the face's skin.
- **States are still, not animated.** A state is held as it is. It is not blended with another
  state or with motion. Anything that animates the mouth returns it to the default first: speech
  (the five mouth shapes), an expression that moves the mouth, or a motion with expression tracks.
- **The mouth only, for now.** The shape of the eyes is not part of this: eyes have their own
  states (§6.1), and their shape is used less for this kind of expression.

```json
{
  "format": "vrmxa-mouth", "version": 1,
  "mesh": { "name": "Face (merged)(Clone)", "vertices": 4709 },
  "targets": {
    "mouth": { "material": "N00_000_00_FaceMouth_00_FACE (Instance)", "size": [512, 512] },
    "lips":  { "material": "N00_000_00_Face_00_SKIN (Instance)", "size": [1024, 1024],
               "region": [384, 704, 256, 128] }
  },
  "states": [
    { "name": "default" },
    { "name": "laugh",
      "offsets": { "file": "appearance/mouth/shapes/169ea9afe160.bin", "count": 1555,
                   "of": { "edits": "…SHA-256 of edits.json…" } },
      "layers": [
        { "id": "l1", "name": "No mouth line", "target": "lips", "kind": "image",
          "image": "appearance/layers/5b1d09e7a2c4.png" } ],
      "baked": { "lips": "appearance/baked/5b1d09e7a2c4.png",
                 "of": { "skin": "…SHA-256 of skin.json…", "edits": "…SHA-256 of edits.json…" } } },
    { "name": "scowl", "morphs": { "MTH_Angry": 1, "MTH_Down": 0.3 } }
  ]
}
```

| Key | Meaning |
|---|---|
| `mesh` | the face mesh the offsets belong to, by name, and how many vertices it has |
| `targets.mouth` | the mouth's own texture: its interior, teeth and tongue |
| `targets.lips` | a rectangle of the face's skin texture around the mouth, `[x, y, width, height]` in pixels, where the mouth line is drawn. Only this patch is stored for a state |
| `states[].name` | the state's name. The first is `default`, which has nothing else |
| `states[].morphs` | the base's own face shapes to hold, by name as in the edit document, each 0 to 1. The base has 19 mouth shapes and 13 for the teeth |
| `states[].offsets` | a shape sculpted for this character: offsets added to the face mesh's positions |
| `states[].offsets.of` | the edit document the shape was sculpted on. If the head has been reshaped since, the state is flagged for review |
| `states[].layers`, `baked`, `hide` | texture layers (§6.0) and finished textures for `mouth` and `lips`, as for the eyes (§6.1) |
| `states[].baked.of` | for a `lips` patch: the skin document and edit document it was flattened over, by SHA-256 (§6.3). A reader that finds either changed re-flattens the patch (a small region) or, if it can't, shows the state without its lips patch |

- **A state's shape** is the default mouth plus its `morphs` plus its `offsets`. Either may be absent.
- **Offsets** are `count` records, each a 32-bit vertex index followed by three 32-bit floats, in
  order of index, little-endian. They are in the face mesh's own space, and are added to the
  positions as a face shape held at full strength would be. Only the vertices that move are stored.
- **Showing a state** means applying its shape and putting its finished textures on the two
  materials. It needs no fitting, so any app can do it. Leaving the state restores the default.
- **Which state, and when** is the app's choice, as for the eyes. An app may show an eye state and
  a mouth state together.

**Order on a shared texture** (D37). The face skin texture is a target of two editors: the skin's
(§6.3), and the mouth's `lips` region. Worn paint items will add a third. Layers on a skin texture stack
in four bands, set by what the layer is, not by the editor that made it:

| Band | `band` | Layers |
|---|---|---|
| 1. The skin itself | `skin` | the base's art; patches that are skin, such as a mouth state's clean-skin patch over the mouth line; imported skin |
| 2. Global adjustments | `adjust` | tone, brightness, saturation |
| 3. On the skin | `on` | the blush (EDITS §3.7), make-up, marks, paint |
| 4. Worn | `worn` | paint items from the closet, in the closet's order |

- A layer without `band` is in band 2 if it is an `adjust` layer, and band 3 otherwise.
- A mouth state's `lips` layers go into the face skin's stack in their bands while the state is shown. A
  clean-skin patch is band 1, so a change of tone recolours it with the skin; above the tone it would keep
  the base's colour and show.

**Tried.** On the base's face I made `laugh` and `scowl` from its own mouth shapes, stored each as
offsets, and applied them with code that knew nothing of the shapes they came from. `laugh` moved
1,555 of the 3,989 vertices by up to 25.3 mm, in 24.9 KB; `scowl` moved 1,464 by up to 10.1 mm, in
23.4 KB. Both reproduced the shapes they were made from exactly. Drawn from the front, the mouth
opens into a laugh and turns down into a scowl. The textures were not changed in the trial.

### 6.3 Skin layers

The face and body skin textures are built from layers too (D37, closing open issue G23): the base's
skin art, the skin's tone, the blush, make-up, tattoos, marks and paint, and skin or marks brought in
from other models. The flattened skin is written into `avatar.vrm`, so every VRM app shows it, and the
layers stay in the bundle to be changed later.

```json
{
  "format": "vrmxa-skin", "version": 1,
  "targets": {
    "skinFace": { "material": "N00_000_00_Face_00_SKIN (Instance)", "size": [1024, 1024] },
    "skinBody": { "material": "N00_000_00_Body_00_SKIN (Instance)", "size": [1024, 1024] }
  },
  "layers": [
    { "id": "s1", "name": "Spec's skin", "kind": "image", "band": "skin",
      "images": { "skinFace": "appearance/layers/3e9a51c07d22.png", "skinBody": "appearance/layers/a04f6be8d913.png" } },
    { "id": "s2", "name": "Skin tone", "kind": "adjust", "band": "adjust", "targets": ["skinFace", "skinBody"],
      "tone": { "from": [0.98, 0.91, 0.86], "to": [0.59, 0.40, 0.31] } },
    { "id": "s3", "name": "Armband", "kind": "image", "band": "on",
      "images": { "skinBody": "appearance/layers/c51d0e2f8a67.png" },
      "source": { "kind": "mark", "placement": "chart", "segment": "armL", "s": 1, "width": 0.028 } }
  ],
  "baked": { "skinFace": "appearance/baked/7d0e33a1c95b.png", "skinBody": "appearance/baked/0f6a2e91b4c8.png" }
}
```

| Key | Meaning |
|---|---|
| `targets` | `skinFace` and `skinBody`: the base's two skin textures, the material each belongs to, and its size |
| `fills` | named fills that layers share, as for the eyes |
| `layers` | the stack, bottom first, as §6.0 defines, in the bands of §6.2. A layer that spans the face and the body has a picture for each (`images`) |
| `baked` | the flattened textures, as written into `avatar.vrm` before any skin is hidden (§5.2) |

- **The base's art is the bottom layer,** locked. A writer may store the base's own pictures in
  `appearance/layers/` and name them, or leave them implied: every reader has the base (§5.1), so a stack
  with no `skin`-band layer of the base's art starts from the base's own skin textures.
- **The tone is one `adjust` layer on both targets,** so face and body always get the same parameters
  and stay matched at their seam.
- **With the edit document.** When a skin document sets the tone, `face.colors.skin` is left at white. An
  older document's tint converts exactly into an `adjust` layer with `multiply`, which is the colour
  factor's own arithmetic. The blush stays in the edit document (EDITS §3.7) and is drawn first in band 3.
  The edit document's version is unchanged.
- **Skin under worn items** is hidden after every layer, alpha only, by the app that writes `avatar.vrm`
  (§5.2). It is never stored here.
- **The default is the only state.** The skin has no states yet; `baked` is what `avatar.vrm` carries
  (rule 8 of §2).
- **The textures' layout is the base's,** like the eyes'. Painting and placing marks happen on the body,
  through the base's texture layout; how is the app's choice.

**Tried.** In the editor-layers trial (vrmxa-avatar-studio `Docs/trials/editor-layers/`), a tone layer
reached a darker, a lighter and a blue skin from Spec's art while keeping its light and shade, where the
material factor could only darken. A stroke painted through both textures stayed continuous across the
face/body seam and the body's island seams. A clean-skin patch kept its colour match only below the tone.

### 6.4 Expression states

A character shows how it feels through its face, its eyes, its mouth and its voice. An **expression state** names
one feeling for all of them at once, so an app sets one word and every part follows (D42). There are seven:

| State | Face (VRM expression) | Fallback face: VRM's presets, and the base's shapes where named | Eye state asked for, by kind | Voice (audio profile label) | Animation slot |
|---|---|---|---|---|---|
| `default` | preset `neutral` | neutral 1 | `standard` | `neutral` | — |
| `happy` | preset `happy` | happy 1 | — | `happy` | `emote.happy` |
| `angry` | preset `angry` | angry 1 | `angry` | `angry` | `emote.angry` |
| `sad` | preset `sad` | sad 1 | — | `sad` | `emote.sad` |
| `confused` | custom `confused` | neutral 1; on Spec also `BRW_Sorrow` 0.5 and `MTH_Small` 0.3 | `confused` | `confused` | `emote.confused` |
| `love` | custom `love` | happy 0.6 | `love` | none; style `warm` | `emote.love` |
| `scared` | custom `scared` | surprised 0.7, sad 0.3 | `surprised` | `afraid` | `emote.scared` |

**Built on VRM's expressions.** Each state is first a VRM 1.0 expression, and VRMX-A adds only what VRM has no
place for:

- **The face is a VRM expression.** `default`, `happy`, `angry` and `sad` are VRM presets (`default` is VRM's
  `neutral`). `confused`, `love` and `scared` are written into `avatar.vrm` as VRM custom expressions with exactly
  those names, so any VRM app can show all seven faces (rule 8 of §2). VRM's `relaxed` and `surprised` presets stay
  in `avatar.vrm`; they are faces a state may use, not states.
- **Intensity is the expression's weight**, 0 to 1. A state set at 0.3 shows its face at weight 0.3.
- **Blinking, gaze and speech follow VRM.** A state's face carries VRM's `overrideBlink`, `overrideLookAt`,
  `overrideMouth` and `isBinary`, with VRM's meaning (VRM 1.0, *expressions*, "Procedural override").
- **What VRM has no place for** stays VRMX-A's own: the eye state, the mouth state, the blush, the voice and the
  animation slot. A plain VRM app shows the face alone.

**Stored as a folder per state.** `appearance/states/<state>/state.json`, format `vrmxa-state`, says what each part
does in that state. Textures the state brings sit in the same folder, named by content (rule 2 of §2). Every
folder is optional: a state without one shows its fallback face and asks for its eye state by kind, as the table
says.

```json
{
  "format": "vrmxa-state", "version": 1,
  "state": "angry",
  "face": { "expressions": { "angry": 1 }, "morphs": { "BRW_Angry": 0.2 },
            "overrideBlink": "none", "overrideLookAt": "none", "overrideMouth": "blend" },
  "eyes": "glare",
  "mouth": "scowl",
  "blush": 0,
  "voice": { "label": "angry", "intensity": 0.7, "style": "serious" },
  "slot": "emote.angry",
  "bands": {
    "low":  { "eyes": null, "mouth": null, "voice": { "label": "angry", "intensity": 0.3 } },
    "high": { "eyes": { "baked": { "iris": "appearance/states/angry/7d1e0c94b2a6.png" }, "hide": ["highlight"] } }
  }
}
```

| Key | Meaning |
|---|---|
| `state` | one of the seven; the same as the folder's name |
| `face.expressions` | VRM expressions to show, as name → weight: the base's own, a preset (`neutral` for `default`) or a custom expression the base model itself has. Not another state's custom expression, which is itself written from a face |
| `face.morphs` | the base's own face shapes to add, as shape → weight, named as in the edit document (as for an eye state, §6.1) |
| `face.isBinary`, `face.overrideBlink`, `face.overrideLookAt`, `face.overrideMouth` | as VRM 1.0 defines them for an expression. Absent, they are `false` and `none` |
| `eyes` | an eye state from `eyes.json`: its name, or `{ "kind": "<kind>" }` (§6.1). Or the state's own eyes: an eyes document in its folder, `{ "file": "appearance/states/<state>/eyes.json" }` (below, D43), or its finished art alone, `{ "baked": { <target>: <path> }, "hide": [ … ] }`, as an eye state holds it. Absent, the eye state of the table's kind if the character has one, else the default eyes |
| `mouth` | a mouth state from `mouth.json`, by name (§6.2). Or the state's own mouth: a mouth document in its folder, `{ "file": "appearance/states/<state>/mouth.json" }` (below, D44). Absent, none |
| `blush` | how strongly the blush shows, 0 to 1, in the colour and place the edit document gives it (EDITS §3.7; a soft pink, `[1, 0.6, 0.7]`, when it gives none). Absent, as the character is. In `avatar.vrm` a band's own blush isn't written: the state's own is (D45) |
| `voice` | how lines are spoken in this state: the audio profile's emotion (`label`, `description`, `intensity`) and its `style` (the media engine's audio profile: [xocialize/media-engine-spec](https://github.com/xocialize/media-engine-spec), `spec/profiles/audio.md` §2.1). Absent, the table's label |
| `slot` | the animation slot played when the state is set for a moment (§8.2). Absent, the table's |
| `bands.low`, `bands.high` | the state below 0.4 and above 0.75: keys given here replace the state's own, and `null` removes one. *Annoyed* and *furious* can then look different |

**A state's own eyes document** (D43). A state's eyes may be made with the same tools as the character's own, and kept
editable: an eyes document (§6.1, format `vrmxa-eyes` version 1) in the state's folder, which `eyes` (or a band's
`eyes`) names as `{ "file": <path> }`. The state itself usually uses `appearance/states/<state>/eyes.json`, a band
another name in the same folder (`eyes-high.json`).

- It holds **one eye state, `default`**, which is what the state shows: its layers, its finished textures in `baked`,
  what it hides and its `morphs`, as §6.1 says for any eye state. Its `targets`, `size` and `eyes` are the base's, as
  in `eyes.json`, and it has fills of its own.
- **Every picture it names sits in the state's folder**, named by content (rule 2 of §2), so a state is one folder.
- **Showing it** puts its finished textures on the materials its `targets` name. A target it leaves out shows the
  character's own default eyes.
- It is never written into `avatar.vrm`, and `eyes.json` doesn't list it: it belongs to the state.
- A reader that doesn't know this form shows the eye state of the table's kind, as for an `eyes` that names an eye
  state the character doesn't have.

**A state's own mouth document** (D44). In the same way, a state's mouth may be made with the same tools as the
character's own mouth and kept in its folder: a mouth document (§6.2, format `vrmxa-mouth` version 1), which `mouth`
(or a band's `mouth`) names as `{ "file": <path> }`; `appearance/states/<state>/mouth.json` for the state itself, another
name for a band (`mouth-high.json`).

- It holds **two mouth states: `default`, then the state's mouth.** §6.2 keeps the first state for the character's own
  mouth, so the second is what the state shows, by whatever name it has (the editor uses the state's). It is a mouth
  state as §6.2 defines one: face shapes held (`morphs`), a sculpted shape (`offsets`), layers and finished textures.
- **Every file it names sits in the state's folder:** its offsets and its pictures.
- **Showing it** is showing that mouth state (§6.2), with the rules of any mouth state named by a state: it switches
  at 0.5, and it takes the mouth from the face (D42c, D42d). It is never written into `avatar.vrm`, and `mouth.json`
  doesn't list it.
- A reader that doesn't know this form shows no mouth state, as for a `mouth` that names one the character doesn't
  have.

- **Showing a state** means showing its face at its weight, its eye and mouth states, its blush and its slot, and
  passing its voice to whatever speaks. It needs no fitting, so any app can do it. Leaving it puts every part back.
- **Parts that can't blend switch at 0.5** (D42c, proposed). An eye state or a mouth state is either shown or not:
  from a weight above 0.5, as VRM's own `isBinary` does, unless a band says otherwise. The blush goes from the
  character's own to the state's with the weight (D45), as a VRM colour bind does: at weight `w` it is
  `r + (s − r) × w`, with `s` the state's blush and `r` the character's own strength (0 when it has no blush).
- **A mouth state takes the mouth** (D42d, proposed). While a state's mouth state is shown, its face holds only shapes that don't move
  the mouth: on Spec, a whole-face shape `Fcl_ALL_<X>` is shown as its brow and eye parts, `Fcl_BRW_<X>` and
  `Fcl_EYE_<X>` (`neutral` as `Fcl_EYE_Natural`). Speech still returns the mouth to its default first (§6.2), and
  the face stays in that form while the character speaks.
- **An eye state's `morphs` add to the face's**, as VRM adds the binds of expressions shown together.
- **Held or for a moment** is the app's choice. A held state is the character's mood until another is set; the
  persona's `rest_expression` is the mood at rest (§10.1). A state set for a moment plays its slot and returns to
  the mood.
- **Writing `avatar.vrm`.** Each state's face is written as its VRM expression: `face.expressions` resolved to the
  base's own binds times their weights, plus `face.morphs`, with the override fields as given. A writer replaces
  `confused`, `love` and `scared` in `expressions.custom` and leaves other custom expressions alone.
- **The blush in `avatar.vrm`** (D45). When the character has a blush or a state gives one, the writer adds it to the
  face mesh as a primitive of its own, so it follows the face's shapes, its edits and its skin:
  - **The primitive** uses the face skin primitive's own attributes and morph targets, with an index list of only the
    triangles under the blush (those whose texture coordinates meet the box of either ellipse of EDITS §3.7).
  - **Its texture** is the blush colour everywhere, with EDITS §3.7's opacity at strength 1 as its alpha (256 × 256
    texels are enough: the blush is soft).
  - **Its material** takes the face skin's toon settings, so it is lit and shaded as the skin is. It is `BLEND`, has
    no outline, and has render queue offset −9, so lashes, brows and blended hair draw over it. Its base colour's
    alpha is the character's own strength (0 when it has none), and its `extras` has `"vrmxaBlush": true`, so an app
    that draws the blush itself can find it.
  - **Each state that gives a blush** has a `materialColorBinds` entry of type `color` on its expression, with target
    `[1, 1, 1, s]`, so the blush goes from the character's own to the state's with the weight. A preset is written
    for it if the file has none.
  - The blush is not painted into the face skin image as well, so the two never add. A reader that doesn't apply
    colour binds shows the character's own blush and no state's.
- **A reader that doesn't know states** ignores the folders, and a writer keeps them byte for byte (rule 5 of §2).

**Aliases.** People use many more words than seven: *shy*, *furious*, *nervous*. Every such word maps to one state
and an intensity, and may carry a voice label of its own (*disgusted* is angry on the face and "disgusted" in the
voice), or an eye kind of its own (*embarrassed* is love with the standard eyes and the blush; *admiring* asks for
the `admiration` eyes). An alias's eye kind is used when the character has an eye state of that kind; otherwise the
state's own eyes are. The shared table is `vrmx-a/state-aliases.json` (format `vrmxa-state-aliases`), part of this specification.
An app may add words of its own on top of it. A state's own name, and a word that gives no intensity, mean 0.6
(`default` means 0). Aliases are not stored in a bundle: a bundle holds only the seven
states, so it means the same in every app.

| State | Some aliases, with their default intensity |
|---|---|
| `default` | neutral 0, calm, relaxed, content, serene; bored, unimpressed (voice "cold"); sleepy, tired |
| `happy` | glad 0.5, smiling 0.5, cheerful 0.6, beaming 0.8, ecstatic 1; excited (voice "excited"); amazed 0.7 (voice "surprised"); smug, proud |
| `angry` | annoyed 0.3, irritated 0.3, frustrated 0.5, mad 0.6, fuming 0.9, furious 1; disgusted (voice "disgusted"); determined |
| `sad` | wistful 0.3, melancholic 0.4 (voice "melancholic"), disappointed 0.4, tearful 0.8, depressed 0.9, heartbroken 1 |
| `confused` | unsure 0.3, puzzled 0.5, zoned out 0.7, bewildered 0.8, dazed 1 |
| `love` | fond 0.4, affectionate 0.5, adoring 0.7, smitten 0.9; admiring, impressed (voice "admiring"); embarrassed, shy 0.4, flustered 0.8, mortified 1 (voice "embarrassed") |
| `scared` | uneasy 0.2, nervous 0.3, worried 0.3, afraid 0.6, terrified 1; surprised 0.6, startled 0.7, shocked 1 (voice "surprised") |

Voice styles (*whisper*, *gently*, *warmly*) and cues (*laughs*, *sighs*, *gasps*) are not states. They go to the
voice's style and to speech cues and gesture slots.

**Tried.** In a copy of `spec.vrm` I wrote `confused` (`Fcl_ALL_Neutral` 1, `Fcl_BRW_Sorrow` 0.5, `Fcl_MTH_Small`
0.3), `love` (`Fcl_ALL_Joy` 0.6) and `scared` (`Fcl_ALL_Surprised` 0.7, `Fcl_ALL_Sorrow` 0.3) as custom expressions.
A VRM inspector read 17 expressions, the three marked custom, and no problems; plain three-vrm loaded it with all 17.
Shown on the stage, the three faces read as meant and the mesh held together, `scared`'s two whole-face shapes
included. Spec's own presets each drive one shape at weight 1, with every override `none`. Each of Spec's
whole-face shapes is exactly its brow, eye and mouth shapes added together (`Fcl_ALL_Joy` is `Fcl_BRW_Joy` +
`Fcl_EYE_Joy` + `Fcl_MTH_Joy`, to within 0.001 mm on every vertex, for all six), so dropping the mouth part leaves
the rest of the face exactly as the whole shape had it.

### 6.5 Fine-tuned textures

A single texture of the character can be fine-tuned with the layers of §6.0: picked in a texture viewer, worked on
with a pixel editor's layers, and written back flattened. The operator decided that such a texture is a **target with
a layer document of its own** (D46), so the work stays editable, not a finished picture with its layers kept beside it.

**What it covers.** On Spec every base-colour texture is already a target of the eye, mouth or skin document (§6.0's
table), and fine-tuning one of them adds layers to that document, never to this one. This document holds the
textures that arrive with **worn items**: the hair piece now, clothes later. (A base with textures that no document
owns would add a way to list them here when there is one.)

```json
{
  "format": "vrmxa-textures", "version": 1,
  "targets": {
    "hair": { "item": "5d0c9a1e-…", "of": "9b41c07e…", "image": { "index": 2, "name": "Hair_Base" },
              "material": "Hair_Front", "size": [1024, 1024] }
  },
  "layers": [
    { "id": "t1", "name": "Streak", "kind": "image", "target": "hair", "image": "appearance/layers/8e1f02c4a7b9.png" },
    { "id": "t2", "name": "Ends darker", "kind": "adjust", "target": "hair", "brightness": -12,
      "mask": "appearance/layers/c07d5e19b2f4.png" }
  ],
  "baked": { "hair": "appearance/baked/41c9d7e0b2a5.png" }
}
```

| Key | Meaning |
|---|---|
| `targets` | each fine-tuned texture, under a name of the document's choosing: `item`, the closet item it belongs to (its `id`); `of`, that item's `model` hash (§7.4) when the layers were last flattened; `image`, the picture in the item's `model.glb` by `index` and `name`; `material`, a material whose base colour uses it; `size` in pixels |
| `fills` | named fills that layers share, as for the eyes |
| `layers` | the stack, bottom first, as §6.0 defines; `eye` and `band` don't apply |
| `baked` | the flattened textures, by target, as written into `avatar.vrm` |

- **The item's own texture is the bottom layer,** implied and never stored here: the item's file is kept exactly as it
  arrived (§7.1). The fine-tuning belongs to this character, as the fit on this body does (§7.5).
- **Writing into `avatar.vrm`.** When the item is merged into `avatar.vrm` (§5.2), a target's `baked` picture replaces
  the image it names, as §6.0 says for every target. Applying `baked` needs no pixel work, so a writer that can't
  flatten layers can still apply it. A writer that applies none of it writes the item's own texture and keeps this
  document and its pictures unchanged, so the next writer that applies it puts the fine-tuning back.
- **With the hair colour.** The layers flatten on the item's own texture, and the edit document's hair colour (EDITS
  §3.2, the overlay) goes over the result when `avatar.vrm` is written, so `baked` doesn't change when the colour does.
- **A changed item.** Targets follow the item's `id`, as its fit does (CLOSET §5.11). When a new revision's `model`
  differs from `of`, a target whose picture is still there (by `name`, else `index`) at the same size is applied, and
  the next writer that flattens brings `of` up to date. Any other target is kept, not applied, and a reader reports
  it. A writer that makes a recoloured copy of an item (a new `id`) may carry its targets over to the copy.
- **Spares and removal.** A spare item's targets are kept and applied when it is worn. An item taken out of the
  closet takes its targets and their layers with it.
- **Terms.** An item whose licence prohibits modification (`meta.modification` in its closet entry) can't be
  fine-tuned: a target on it is an error. Imported layers follow §6.0's `source` rule.
- **The default is the only state.** Fine-tuned textures have no states; `baked` is what `avatar.vrm` carries (rule 8
  of §2).

**Not built yet.** No app writes this document yet: it is for VRMX Studio's texture fine-tuning editor on the Mac (the
Avatar Editor Mac plan, §0). The reference library reads it, checks it and keeps it when it saves a character.

## 7. Closet

*Outline: tops, bottoms, shoes and accessories fitted to the model, with metadata about the
animation sets that suit an equipped state. Adopt VRMX-W once it's defined.*

### 7.1 What VRMX-A needs from VRMX-W

The item format has its own draft, `vrmx-w/VRMX-W.md`. An item is one `.vrmxw` file: a small ZIP
holding a manifest, the model and, optionally, animations and extension data. The closet relies on
the item to:

| The item | VRMX-W |
|---|---|
| name the base it is fitted to | §4, `base` |
| state its **slot**, **type** and whether it is skinned (`worn`) or pinned to a bone (`pin`) | §5.2, §6 |
| state how it is adjusted to a body | §7 |
| say where it attaches and which **states** it can be in, pinned or skinned | §8 |
| carry its spring bones and colliders | §5.5 |
| carry its **tags** for animation sets (§8.3) | §4, `tags` |
| bring the **animations** that go with it | §9 |
| carry its licence, in VRM's terms, and where it was obtained | §11 |

How an item is added to, put on, taken off and removed from a character is the closet protocol
(`CLOSET.md`, §7.6).

**Closet items are always `.vrmxw`** (D12, decided 2026-11-14). A bare model is never stored in a
closet: without the item's metadata about fitting it would not be portable. A model that arrives
bare is packed as a `.vrmxw` first.

**What is the item's, and what is the character's.** A `.vrmxw` is always based on Spec, and
everything about that relationship is inside it: the Spec-fitted model and its fit rule. A closet
holds the item file exactly as it arrived. What is particular to this character, the optional
fine-tuning of how the item sits on this body, is stored here in the bundle (§7.5). It is the same
arrangement as the body:

| | Base, never changed | What is different for this character | Result |
|---|---|---|---|
| Body | `spec.vrm` | `appearance/edits.json` | `avatar.vrm` |
| Item | the `.vrmxw`, fitted to Spec | the item's `fitting` in `closet/closet.json` | `avatar.vrm`, and optionally `closet/fitted/<id>.bin` |

Two things follow:

- **Items are identified by `id`**, the UUID in the item's own manifest. Outfits, animation sets,
  fine-tuning and apps all refer to items by `id`.
- **The fit of an item is no longer in `edits.json`.** The edit document's `items` (version 5) is
  read from older bundles and moved into `closet.json` (EDITS.md §5).

### 7.2 Slots

Version 3 has 7 slots and the item-studio code has 12 categories. One list for both:

| Slot | Holds | Rule |
|---|---|---|
| `tops` | shirts, jackets | one, unless layered |
| `bottoms` | trousers, shorts, skirts | one |
| `onepiece` | dresses, robes | replaces `bottoms` and the tops of layer 0; a top of a higher layer is worn over it (D50a) |
| `outer` | coats, capes | over everything (item-studio's "Other clothing") |
| `legwear` | what is worn on the legs under a skirt or a dress: leggings, tights, shorts made to be worn under | one; under a skirt or a `onepiece`, which does not replace it; not with trousers (an item of type `pants`) |
| `inner` | what is worn next to the skin, underwear and swimwear alike: a top (a bra, a bikini top, a bandeau), a bottom (briefs, bikini bottoms, boy shorts), or both in one piece (a swimsuit, a body) | a top and a bottom (types `innerTop` and `innerBottom`), or one item alone; under every other slot, which neither replaces it nor is replaced by it (D51) |
| `socks`, `shoes`, `gloves` | | one each |
| `accessory` | hats, glasses, jewellery, belts, tails, held props | any number; placed by `type` and `bone` |
| `hair` | hair pieces | belongs to Appearance, stored the same way |

**Legwear under a skirt or a dress (D48, D48a to D48e; in force since 0.49).** The operator decided on
2026-12-12 that legwear may be worn under a skirt or a dress, and accepted how it is written the same day. Before,
leggings and tights were `bottoms`, so a skirt took their place and a `onepiece` replaced them. Now they have a
slot of their own, the table's `legwear` row, and a worn type of the same name (VRMX-W §6).

The whole rule, read from the closet's entries (their `slot` and `type`): two items are not worn together when

- they share a slot other than `accessory`, except two items in `tops` whose `layer` differs (D49a); or
- one is a `onepiece` and the other is in `bottoms`, or in `tops` with layer 0 (D50a; an entry that records none is
  of layer 0); or
- one is in `legwear` and the other's `type` is `pants` (trousers and legwear take each other's place, D48c); or
- both are in `inner`, unless one's `type` is `innerTop` and the other's `innerBottom` (D51b).

The type named is `pants` and no other. An item in `bottoms` of another type (a skirt, a vendor's type), or one
whose entry records no type, is worn with legwear. (This reading of D48c is the reference library's, for review.)

What can be worn together:

| | Before 0.49 | Now |
|---|---|---|
| leggings or tights with a skirt | no | yes |
| leggings or tights with a dress | no | yes |
| shorts made as legwear, with a skirt or a dress | no | yes |
| trousers, or shorts made as `pants`, with a skirt | no | no |
| leggings with trousers | no | no (D48c) |
| leggings with socks | yes | yes |
| leggings with nothing in `bottoms` | yes | yes |
| two items of legwear | no | no |
| leggings made before (a `pants` item in `bottoms`) with a skirt | no | no, until made again (D48e) |

**Two tops, one layered over the other (D49; in force since 0.51).** The operator decided on 2026-12-14 that a
second top may be worn over a top: a cardigan or a hooded top over a shirt. The table's `tops` row had always said
"one, unless layered", but no rule said what layered means, and the rule took a top off when another went on. Now
(D49a to D49e, §14, accepted as written): one top per `layer` (VRMX-W §4: 0 when an item writes none); the one with
the higher layer is worn over. A top made to be worn over another writes `layer: 1`.

What can be worn together:

| | Before 0.51 | Now |
|---|---|---|
| a shirt and a cardigan written with `layer: 1` | no | yes, the cardigan over |
| a shirt and a T-shirt, both of layer 0 (every top made so far) | no | no |
| two tops of layer 1 | no | no |
| a shirt, a cardigan of layer 1 and a coat in `outer` | no | yes |
| a cardigan of layer 1 and a dress (`onepiece`) | no | yes, since 0.53 (D50) |

**A top over a dress (D50; in force since 0.53).** The operator decided on 2026-12-14 that a top made to go over
another (a cardigan, a hooded top) may be worn over a dress, and accepted how it is written the same day (D50a to
D50d, §14). Before, a `onepiece` replaced every top, whatever its layer. Now it replaces the tops of layer 0 and
`bottoms`; a top of a higher layer is worn with it, over it, and lies out over it.

| | Before 0.53 | Now |
|---|---|---|
| a cardigan of layer 1 and a dress | no | yes, the cardigan over |
| a shirt (layer 0) and a dress | no | no |
| a shirt, a cardigan of layer 1 and a dress | no | no: the shirt and the dress take each other's place |
| a dress, a cardigan of layer 1 and a coat in `outer` | no | yes |

**Underwear and swimwear (D51, D51a to D51f; in force since 0.55).** The operator decided on 2026-12-17 that
underwear and swimwear are one kind of clothing: made alike, worn next to the skin under everything else, with the
look (its colours, pattern and print) saying which it is, and accepted how it is written the same day. Before, no
slot held it: a bra in `tops` took a shirt's place, and briefs in `bottoms` were taken off by trousers or a skirt.
Now it has a slot of its own, the table's `inner` row, and three worn types (VRMX-W §6, W51): `innerTop`,
`innerBottom` and `innerSuit`. Nothing written says whether an item is underwear or swimwear.

What can be worn together:

| | Before 0.55 | Now |
|---|---|---|
| a bra and a shirt | no (both `tops`) | yes, the shirt over |
| briefs and trousers, a skirt or a dress | no | yes, the briefs under |
| a bra and briefs | no | yes |
| a bikini top and bikini bottoms, nothing else | no | yes |
| a swimsuit and a skirt, leggings or a jacket | no | yes, the swimsuit under |
| a swimsuit and a bra, or briefs | no | no (D51b) |
| two bras, or two pairs of briefs | no | no |

### 7.3 What is worn, and outfits

**What is worn** is the character's current equipment: the items it has on, each in one of its
states. It is recorded on its own, as `worn` in `closet.json`, and it is the look in `avatar.vrm`
and `thumbnail.png`. This replaces version 3's per-item `worn` flag and gives the "equipped state"
of §8.3 something to be the state of. Items not worn are spares.

**An outfit is a preset** (D23): a named group of items, with the state each is in, saved so the
whole group can be put on in one step.

- **An outfit holds clothes** (D47). The hair is not part of it (D4), and neither is an item that
  goes with a hair: one whose `origin.withHair` names a hair item (D47a; VRMX-W §11, W36). Such an item is worn with its hair, whatever the clothes. Below, "the clothes"
  are the worn items an outfit can hold.
- **Applying an outfit** takes off the clothes that are worn and puts the outfit's items on, in the
  states it records. It replaces all the clothes, not only the slots the outfit covers. What is
  worn with the hair stays on, in the state it has (D47b). It is an accessory, which the slot rules
  let be worn beside anything; one that sits in a slot the outfit fills comes off (D47e).
- **An outfit is a shortcut, not a lock.** After one is applied, items can be put on and taken off
  freely, by the person or by an engine. That changes what is worn. It does not change the outfit.
- **Saving what is worn as an outfit** makes a new preset, or updates one, from the clothes worn.
- `worn.outfit` names the outfit last applied, as a hint for showing which preset a look came from.
  An app can tell whether the look still matches it by comparing the clothes worn, and their
  states, with the outfit's (D47c). Changing the hair, or what is worn with it, changes no outfit.
- **An outfit that lists an item that goes with a hair** is still a valid file: files written
  before D47 may. An app reads it and ignores that item, and any state the outfit records for it
  (D47b). An app that makes an outfit from a list leaves such an item out, and says so (D47d).

### 7.4 The closet document (`closet/closet.json`)

```json
{
  "format": "vrmxa-closet", "version": 1,
  "hair": "e77a01c4-…",
  "worn": { "items": ["5d0c9a1e-…", "c41f77b2-…"], "states": { "c41f77b2-…": "held" },
            "outfit": "…outfit id…" },
  "items": [
    { "id": "5d0c9a1e-…", "file": "closet/items/tops-5d0c9a1e-….vrmxw", "model": "3f9a0c1d…",
      "name": "Linen shirt", "slot": "tops", "type": "top", "kind": "worn", "bone": null, "layer": 0,
      "base": "81dadc42…", "tags": [],
      "fitting": { "auto": true, "rule": { "ease": "relaxed" },
                   "adjust": { "loose": 0.006, "size": 1.02, "up": 0.004 } },
      "thumbnail": "closet/thumbs/5d0c9a1e-….png", "source": "Elena.vrm",
      "meta": { "version": "1.0", "authors": ["…"], "licenseUrl": "https://vrm.dev/licenses/1.0/",
                "allowRedistribution": true, "creditNotation": "required" },
      "listing": { "url": "https://example.com/items/linen-shirt", "marketplace": "Example Market", "id": "LS-00417" } },
    { "id": "c41f77b2-…", "file": "closet/items/accessory-c41f77b2-….vrmxw", "model": "77b2e410…",
      "name": "Short sword", "slot": "accessory", "type": "handR", "kind": "pin", "bone": "rightHand", "layer": 0,
      "base": "81dadc42…", "tags": ["weapon:sword"],
      "states": [ { "name": "held", "bone": "rightHand", "tags": ["held:sword"] },
                  { "name": "stowed", "bone": "upperChest", "tags": ["stowed:sword"] } ],
      "thumbnail": null, "source": null,
      "meta": { "version": "2.1", "authors": ["…"], "licenseUrl": "https://vrm.dev/licenses/1.0/" }, "listing": null }
  ],
  "outfits": [
    { "id": "…", "name": "Adventurer", "items": ["5d0c9a1e-…", "c41f77b2-…"],
      "states": { "c41f77b2-…": "stowed" }, "thumbnail": null }
  ]
}
```

| Field | Meaning |
|---|---|
| `hair` | `id` of the hair piece worn, or `null`. Chosen once in Appearance, not per outfit (D4) |
| `items[].id` | the item's identity: the `id` in its own manifest (VRMX-W §3) |
| `items[].file` | the item's `.vrmxw` in this bundle |
| `items[].model` | SHA-256 of the item's `model.glb`: the same garment has the same value in every closet |
| `items[].kind`, `bone` | `worn`: skinned to the body. `pin`: rigid, attached to `bone` |
| `items[].layer` | inner items are fitted first (FITTING.md §5.5) |
| `items[].base` | the Spec the item is fitted to; it must equal the manifest's `base.sha256` |
| `items[].tags` | what the item means to animation sets (§8.3) |
| `items[].states` | the item's states, copied from its manifest as names, bones and tags only; absent when it has none |
| `items[].fitting` | optional: this character's fine-tuning of the item (§7.5). Absent: fitted by the item's own rule, nothing adjusted |
| `items[].meta`, `listing` | copies of the item's licence block and of where it was obtained (VRMX-W §11) |
| `items[].origin` | copy of how the item was made and from what (VRMX-W §11); absent when the item has none |
| `items[].source` | the name of the file the item was added from, as the person chose it, or `null`; shown only. The file's hash, when known, is in `origin.sha256` (VRMX-W W22) |
| `items[].thumbnail` | the item's picture in this closet (`closet/thumbs/<id>.png`), or `null` |
| `worn.items` | the `id` of each item the character has on |
| `worn.states` | item `id` → state name, for worn items not in their default (first) state |
| `worn.outfit` | the outfit last applied, or `null`; a hint only |
| `outfits[].id` | a UUID, unique among the closet's outfits; `worn.outfit` names one |
| `outfits[].items` | the `id` of each item in the preset: clothes (§7.3, D47) |
| `outfits[].states` | item `id` → state name the preset puts each item in, where it isn't the default |

The item fields are copies of the item's own manifest (VRMX-W §4), kept here so a closet can be
listed without opening each item. The item file is the authority. `fitting` is the exception: it
is the character's own and exists only here.

### 7.5 Fine-tuning an item on this body

Optional. An item with no `fitting` is fitted by its own rule with nothing adjusted.

| Key | Meaning |
|---|---|
| `auto` | whether the automatic fit is on for this item (default `true`). It steers Spec-fit only: an app fitting by `bones` keeps it and ignores it |
| `method` | the method used, when it isn't the item's own (`bones` while Spec-fit isn't available, for instance) |
| `rule` | this character's overrides of the item's `ease` and `hemAnchor` (FITTING.md §5.4); like `auto`, used by Spec-fit only |
| `adjust` | hand adjustments, applied after the automatic fit: `loose`, `size`, `up`, `forward`, `right`, and the turn, `tilt`, `turn`, `lean` |
| `fitted` | optional: where the item's fitted shape is stored, below |

- **`adjust`** is Outfit > Fit. Its first five controls, their ranges and how they are applied are
  those of the edit document's `items` (EDITS.md §5), which this replaces.
- **The turn** (added in draft 0.39, D41) is three controls in degrees, each from −10 to 10, default 0:
  `tilt` about the model's X axis, `turn` about its Y axis, `lean` about its Z axis, each right-handed
  in VRM 1.0's space (+Y up, +Z forward, +X the character's left). So a positive `tilt` tips the top
  forward, a positive `turn` turns the front toward the character's left, and a positive `lean` tips
  the top toward the character's right. Together they are one rotation, R = Ry(`turn`) · Rx(`tilt`) ·
  Rz(`lean`), about the same centre as `size`. With every control, a point is moved as
  p′ = centre + R · ((p + normal · `loose` − centre) · `size`) + (−`right`, `up`, `forward`). R
  also turns the normals and the morph targets' deltas (which `size` scales).
- **Only the meshes move.** The item's own joints (its spring chains) and colliders stay where the
  automatic fit put them, for the moves as for the turn. That is why the turn is kept small.
- **After the automatic fit** means after all of it: for the hair piece, after it follows the head's
  shape (VRMX-W §7 `head`), so a live view and `avatar.vrm` agree.
- The fine-tuning applies in every state of the item, whenever it is worn and whichever outfit it
  came from.
- **Its centre** (for `size`) is the middle of the bounding box of the meshes the item's current
  state shows, in the model's space; a pinned item's meshes are moved in that space too. So two apps
  give the same `avatar.vrm` for the same closet.
- The hair piece may be fine-tuned like any item, with the same `fitting` block.
- It stays with the character. An item copied out of the closet takes none of it.

**The fitted shape (optional).** A closet-compliant app may store an item's fitted shape for this
body, so it need not be fitted again. This is kept for now and is to be revisited once apps are in
development and its usefulness is known:

```json
"fitted": {
  "file": "closet/fitted/5d0c9a1e-….bin",
  "of": { "edits": "…SHA-256 of edits.json…", "model": "…SHA-256 of the item's model.glb…" },
  "accessors": [
    { "accessor": 3, "attribute": "POSITION", "offset": 0, "count": 2749 },
    { "accessor": 4, "attribute": "NORMAL", "offset": 32988, "count": 2749 }
  ],
  "nodes": { "57": { "translation": [0.012, 1.021, -0.034] } }
}
```

- It is the shape as **offsets from the item's `model.glb`**: for each listed accessor, `count` × 3
  little-endian 32-bit floats in the file at `offset`, to add to that accessor's values. Normals
  are re-normalised after adding. `nodes` gives the item's own bones (spring chain roots) their
  place on this body. The fitted mesh is in the character's bind space, so its inverse bind
  matrices are the inverse of the character's joints at rest, as for any re-skinned mesh.
- Offsets are small (24 bytes a vertex for positions and normals) and repeat nothing the item
  already has.
- It is current while `of.edits` is the bundle's edit document and `of.model` is the item's model.
  When the body or the fine-tuning changes, an app that can fit computes it again; until then a
  reader ignores it.

**Tried.** I put Elena's top (2,749 vertices, a 7.8 MB model) into a closet with fine-tuning and a
stored shape. The item file stayed exactly as it arrived. The stored shape came to 66 KB. A reader
with no fitting code rebuilt the fitted shape by adding the offsets, matching the fitter's result
to within a hundredth of a micron. Changing the fine-tuning changed `closet.json`, which is what
marks `avatar.vrm` out of date. After the body was edited the stored shape was reported stale.
The Outfit > Fit formula stood in for the automatic fit, which isn't built yet.

### 7.6 The closet protocol

`CLOSET.md` states the rules for changing a closet: what is always true of a saved bundle, who may
do what, what an app must implement to be closet-compliant, and each operation step by step. Its
central rule (D13):

> Any app may read a closet and add to it. Changing what a character wears takes an app that
> implements the fitting code.

This holds for game engines too, which is not typical of them: an item a character finds and
equips in a game is fitted like any closet item, becomes part of the closet and travels with the
character.

## 8. Animations

*Outline: swappable sets of VRMA animations (idle, walk, run …), with several sets for different
closet and accessory items that are equipped.*

### 8.1 Clips

- A clip is a `.vrma` file (VRMC_vrm_animation 1.0): humanoid, expression and gaze tracks. It is
  stored once in `animations/clips/` and may be used by several sets.
- `animations.json` records what a player needs before loading it: duration, whether it loops,
  whether it travels or plays in place, its ground speed, the speed it is meant to play at, and its
  source and licence.
- **A corrected clip is a clip of its own.** An editor that changes a clip (feet pinned, the floor
  set again, the loop re-cut, offsets, keys added) bakes the result into a new `.vrma`, and the sets
  play that one. The new clip names the clip it was made from in `derivedFrom`, and may keep its
  changes in an edit document named by `edit`, so they can be altered or taken away later. The
  original stays in `clips` while an edit document refers to it; otherwise `derivedFrom` only
  records where the clip came from, and the original may be removed (D34).
- **The floor holds for one figure.** Where a clip's feet meet the floor depends on the figure it
  was set on: Spec's bare soles, or a character in shoes or with other legs. `groundedFor` records
  that figure. A player whose character differs may set the clip on the floor again for it, or play
  it as stored (D34).
- **Both hands on one thing hold for one figure, too** (D54). A sword with a long hilt or a staff hangs on one hand. The
  other one is there only because the clip bends that arm so, and on arms of another length it lands beside the handle, by
  up to 7 cm. A clip that has both hands on one thing from its first key to its last says so in `bothHands`, by the hand
  that has the thing. A player whose character differs puts the other hand back: where the clip has it, seen from the first
  one, on the clip's own skeleton, and turned as there. It does so by the share of the pose that such clips have, so the hand
  takes hold and lets go as they fade.

### 8.2 Sets and slots

A **set** maps **slots** to clips. A slot may hold several clips with weights (three idles, picked
at random).

| Group | Slots (starting vocabulary) |
|---|---|
| Movement | `idle`, `walk`, `run`, `jump`, `fall`, `land` |
| Posture | `sit`, `sitIdle`, `stand` |
| Conversation | `talk`, `listen`, `think` |
| Gestures | `greet`, `nod`, `shake`, `shrug`, `point`, `laugh`, `bow`, `clap` |
| Emotion | `emote.happy`, `emote.angry`, `emote.sad`, `emote.relaxed`, `emote.surprised`, `emote.confused`, `emote.love`, `emote.scared` |
| Item use | `equip`, `unequip`, `use` |
| App's own | `x-<vendor>.<name>` |

- One set is the **default**. It must fill `idle`; everything else is optional. The one exception: a
  character whose only sets were brought by items has no default set until it makes one, and the
  brought sets play over the player's own idle. A reader warns about it rather than refusing.
- This list is the starting vocabulary (D6, decided). New slots begin as `x-` names, and the ones
  that stick are promoted into it. `emote.confused`, `emote.love` and `emote.scared` came in with the expression
  states (§6.4, D42).
- **A reader ignores a slot it doesn't know** (neither in this list nor an `x-` name), and may warn.

### 8.3 Choosing a set from what is equipped

- Each closet item carries **tags** (`held:sword`, `held:staff`, `footwear:heels`, `skirt:long`).
  A tag is `namespace:value`, and each part matches `[a-z0-9][a-z0-9._-]*`.
- The **equipped state** is the set of tags of every item worn, plus the tags of the state each of
  those items is in.
- A set lists the tags it **requires**. It is active when all of them are in the equipped state.
- For each slot, the player takes the clips from the active set with the highest `priority`, and
  falls back to the default set. So a "sword" set holds only the slots that differ (`idle`, `walk`,
  `run`, `use`) and everything else comes from the default.

Items and sets meet through tags, so one sword set works for every sword.

**Sets an item brings.** An item may carry its own clips and sets (VRMX-W §9). When it is added to
the character they are copied here, and each set is marked `"from": "<item id>"` so it can be
removed with the item. When two active sets have the same priority, the character's own set wins
over one an item brought; between two of the same kind, the one listed first in `sets` wins. Editing a brought set clears its `from`: it is the character's now.

### 8.4 The animations document (`animations/animations.json`)

```json
{
  "format": "vrmxa-animations", "version": 1,
  "clips": [
    { "sha256": "c1a0…", "file": "animations/clips/c1a04e77d201.vrma", "name": "Idle, breathing",
      "duration": 4.0, "loops": true, "rootMotion": "inPlace", "speed": null,
      "tracks": ["humanoid"], "source": "made in VRMXA Avatar Studio", "licence": null },
    { "sha256": "c3f1…", "file": "animations/clips/c3f19b0052aa.vrma", "name": "Walk",
      "duration": 1.1, "loops": true, "rootMotion": "inPlace", "speed": 1.3,
      "tracks": ["humanoid"], "source": "walk.bvh", "licence": "CC0" },
    { "sha256": "c7b2…", "file": "animations/clips/c7b2d81e09f4.vrma", "name": "Walk",
      "duration": 1.1, "loops": true, "rootMotion": "inPlace", "speed": 1.3, "rate": 1,
      "tracks": ["humanoid"], "source": "walk.bvh", "licence": "CC0",
      "derivedFrom": "c3f1…", "edit": "animations/edits/c7b2d81e09f4.json",
      "groundedFor": { "base": "81dadc42…", "lift": 0.031, "edits": "…" } },
    { "sha256": "c2d9…", "file": "animations/clips/c2d93a6610fe.vrma", "name": "Idle, sword ready",
      "duration": 4.0, "loops": true, "rootMotion": "inPlace", "speed": null,
      "tracks": ["humanoid"], "source": "made in VRMXA Avatar Studio", "licence": null }
  ],
  "sets": [
    { "id": "…", "name": "Default", "default": true, "priority": 0, "requires": [],
      "slots": { "idle": [ { "clip": "c1a0…", "weight": 1 } ],
                 "walk": [ { "clip": "c7b2…", "rate": 1, "blendIn": 0.25 } ] } },
    { "id": "…", "name": "Sword", "default": false, "priority": 10, "requires": ["held:sword"],
      "from": "c41f77b2-…",
      "slots": { "idle": [ { "clip": "c2d9…" } ] } }
  ]
}
```

| Field | Meaning |
|---|---|
| `clips[].duration`, `loops`, `rootMotion`, `speed` | may be `null` when unknown, as for a clip brought from a version 4 bundle. A reader can compute `duration` from the clip |
| `clips[].rootMotion` | `inPlace`: the clip does not travel over the floor; over a cycle its hips return to where they started, and they may sway in between. `travel`: the clip moves the character |
| `clips[].speed` | ground speed in metres per second on Spec, for walk and run, so a player can match feet to ground: in a clip in place, the speed at which the planted feet move under it; in one that travels, how fast its hips travel. A player scales it by the character's hips height over Spec's |
| `clips[].rate` | the playback speed the clip is meant for (default 1). A slot's `rate` multiplies it |
| `clips[].derivedFrom` | `sha256` of the clip this one was made from (§8.1). It need not be in `clips` unless `edit` is set |
| `clips[].edit` | an editable document beside the clip: `animations/edits/<sha12>.json` (the clip's own `<sha12>`), format `vrmxa-motion-edit`, version 1. Its contents are the writing app's until the format is specified (OPEN-ISSUES G18). Apps that only play ignore it; other writers keep it byte for byte (rule 5) |
| `clips[].groundedFor` | the figure the clip's floor contact was set for: `base` (the base's sha256), `lift` (metres the figure stands above that base's bare soles: shoes and the body's own lift, FITTING §9) and `edits` (sha256 of the edit document whose body it was, or `null` for the base unedited). Absent means the base's bare feet |
| `clips[].bothHands` | `rightHand` or `leftHand`: both hands are on what this one holds, all through the clip (§8.1, D54). Absent: they aren't, or nobody has said |
| `clips[].source`, `licence` | where the clip came from (text), and its licence: a licence block in VRM's terms (`authors`, `licenseUrl`, `allowRedistribution`, `modification`, `commercialUsage`, `creditNotation`, as an item's `meta`, VRMX-W §11), or text as before. A reader accepts both and shows text as it is; only a block can be honoured (§2 rule 6) |
| `clips[].tracks` | which of `humanoid`, `expressions`, `lookAt` the clip drives |
| `clips[].from`, `sets[].from` | `id` of the item that brought the clip or set; absent for the character's own |
| `slots.<slot>[].weight` | chance among the slot's clips (default 1) |
| `slots.<slot>[].rate`, `blendIn` | playback speed (default 1), multiplying the clip's own `rate`, and blend-in seconds (default 0.25) |

## 9. Voice

*Outline: sound files and metadata so the voice can be cloned by models that support it, plus the
origin of designed voices: the model, the prompt and the seed.*

- **A voice** is one or more reference clips with their exact transcripts, except a `preset` voice,
  which may have none and names its engine and preset under `engines`.
- **Styles.** Several clips of the same voice in different styles (`neutral`, `happy`, `whisper`)
  let an engine that copies delivery from the reference match the reply's emotion. Most of the
  engines below set emotion separately from the voice, so one neutral clip is enough to start.
- **Origin** is one of:

  | `origin` | Meaning | Recorded |
  |---|---|---|
  | `designed` | made by a voice-design model | model, version, description, seed, the words spoken, other settings |
  | `recorded` | a real person recorded for this character | who, and how they agreed (§9.3) |
  | `imported` | a clip from elsewhere | its source (`source`, §9.2) |
  | `preset` | a model's built-in speaker | engine and preset name, under `engines` |

- The `design` block exists so a voice can be **made again**. Its keys follow the media engine
  spec's `audio.design_voice`: `description` and `text` are that operation's inputs, and `seed` is
  the seed of the sample that was kept (the request's seed plus the sample's index).
- **Engines that can't clone** use `engines.<engine>.preset` as a stand-in.
- Engine-specific baked voices (speaker embeddings, cached prompts) are not stored. They belong in
  the app's own cache, keyed by clip hash and engine.

### 9.1 The reference clip format

Voice will most likely be built on six models. What each needs from a reference clip, from the
documentation of its Gaea plugin or Swift package (read 2026-11-13; ZONOS3 added 2026-11-17):

| Model | Clip length | The clip's transcript | Speaks at | Designs voices |
|---|---|---|---|---|
| IndexTTS 2.5 | 1 to 20 s; longer is trimmed | not used | 22.05 kHz | no |
| Gepard | any; resampled to 22.05 kHz | not used | 22.05 kHz | no |
| Qwen3-TTS | 3 to 30 s; longer is trimmed | optional. With it the clone is much closer (in context); without it, from the speaker embedding alone | 24 kHz | yes |
| VoxCPM2 | 1 to 20 s; longer is trimmed | optional. With it the clip is continued, the closest clone | 48 kHz | yes |
| AuK | up to 30 s, and the clip and the speech made from it share one 30 s budget | optional; used to judge the length | 24 kHz | yes |
| ZONOS3-Mini | any; only the first 60 s is used | not used | 44.1 kHz | no |

ZONOS3-Mini is the in-process voice for live speech, such as a talking head: its first audio arrives in
under 100 ms and it returns word timings for lip-sync from the same decode. Its clone is less close
than VoxCPM2's, so a voice made for a recorded take is better served by the others.

All six take a mono clip, resample it themselves and mix stereo down. The media engine spec
requires every engine to accept WAV (PCM) and FLAC.

So there is a common format, and this is the standard (**D8, decided**):

| | Rule | Why |
|---|---|---|
| Encoding | **WAV, 16-bit PCM, mono** | every engine and every fixture already uses it; nothing to decode |
| Sample rate | the source's own rate, **never upsampled**; 24 kHz or higher; 48 kHz for recordings | the best engine speaks at 48 kHz, and a designed voice arrives at its model's rate |
| Length | **3 to 20 s**; 5 to 15 s is best | inside every model's range, so no engine trims it; short enough to leave AuK room to speak |
| Transcript | **required**, exact | two of the five clone noticeably better with it, and it costs nothing to keep |
| Content | one speaker, natural speech, no music or noise | noise is cloned with the voice |

- Writers write WAV. Readers also accept FLAC, the other format every engine must take.
- A clip outside 3 to 20 s is still valid; an app warns, because some engines will trim or refuse it.

### 9.2 The voices document (`voice/voices.json`)

```json
{
  "format": "vrmxa-voices", "version": 1,
  "default": "…voice id…",
  "voices": [
    { "id": "…", "name": "Elena", "language": "en", "origin": "designed",
      "design": { "model": "…model id…", "version": "…checkpoint…",
                  "description": "A calm woman in her thirties, low and a little dry.",
                  "seed": 421337, "text": "The words the sample speaks.", "params": {} },
      "madeWith": [ { "model": "…model id…", "version": "…checkpoint…",
                      "license": { "spdx": "Apache-2.0", "commercialUse": true,
                                   "termsUrl": "https://…", "notice": null, "attribution": null },
                      "seed": 421337, "prompt": "A calm woman in her thirties, low and a little dry.",
                      "input": null } ],
      "source": null,
      "realPerson": false, "speaker": null, "consent": null,
      "meta": { "authors": ["…"], "licenseUrl": "https://vrm.dev/licenses/1.0/",
                "avatarPermission": "everyone", "commercialUsage": "corporation",
                "creditNotation": "unnecessary", "allowRedistribution": true,
                "modification": "allowModificationRedistribution" },
      "listing": null,
      "created": "2026-11-13T15:38:00.000Z",
      "clips": [
        { "sha256": "e4b7…", "file": "voice/clips/e4b70c93a1d5.wav", "transcript": "The words the sample speaks.",
          "language": "en", "duration": 12.4, "sampleRate": 48000, "style": "neutral", "primary": true,
          "timings": "voice/clips/e4b70c93a1d5.timings.json" }
      ],
      "engines": { "…engine id…": { "preset": "…built-in speaker…", "params": { "speed": 1.0 } } } }
  ]
}
```

| Field | Meaning |
|---|---|
| `language` | BCP 47 (`en`, `ja`, `en-GB`) |
| `design` | present when `origin` is `designed`; otherwise `null`. `description` is the words given to the model; `seed` made this sample; `text` is what it says |
| `madeWith` | the models that made the voice and on what terms: one entry per model, with `model`, `version`, `license` (`spdx`, `commercialUse`, `termsUrl`, `notice`, `attribution`, as the engine stated them), `seed`, `prompt` and `input` (sha256 of an input clip or picture, or `null`). Optional; written when the engine states its terms. Kept when the voice is edited, never with local paths. A required `notice` or `attribution` is shown wherever the voice is credited. `design` says how to make the voice again; `madeWith` says on what terms (OPEN-ISSUES G21) |
| `source` | what an imported voice was made from: a file name or a tool; optional, text. Where it was obtained from a marketplace is `listing` |
| `realPerson` | whether the voice is a real person's; required |
| `speaker`, `consent` | whose voice it is and how they agreed; required when `realPerson` is true (§9.3) |
| `meta` | who made the voice and what they allow, in VRM's own terms; required (§9.3) |
| `listing` | where the voice was obtained: `url`, `marketplace`, `id`; optional |
| `clips[].file`, `sha256` | the clip's path in the bundle and its hash; required |
| `clips[].transcript` | the exact words in the clip; required |
| `clips[].language`, `duration`, `sampleRate`, `style` | optional |
| `clips[].primary` | the clip to clone from by default |
| `clips[].timings` | optional: the path of the clip's word timings, a file beside it, `voice/clips/<sha12>.timings.json` (the clip's own `<sha12>`), format `vrmxa-word-timings`, version 1 (below) (D40) |

**Word timings** (D40). A clip may carry when each of its words is spoken, so an app can move the
character's mouth with it (lip sync) without aligning the clip again:

```json
{ "format": "vrmxa-word-timings", "version": 1,
  "text": "The words the sample speaks.",
  "words": [ { "text": "The", "start": 0.30, "duration": 0.12 },
             { "text": "words", "start": 0.42, "duration": 0.31 } ],
  "offset": 0.03,
  "source": "Kokoro-82M af_heart (join_timestamps)" }
```

| Field | Meaning |
|---|---|
| `text` | the words the clip speaks |
| `words` | each word in order: its `text`, and its `start` and `duration` in seconds from the clip's first sample. This is the word-timing shape speech engines already return (ZONOS3, Kokoro's `join_timestamps`, Qwen3-ForcedAligner) |
| `offset` | optional: seconds added to every word's `start`, to correct a timing source (Kokoro's own durations run about 30 ms early against a forced aligner) |
| `source` | how the timings were made: a forced aligner, or a speech model's own durations, with its model and version, so a reader can trust them or make them again |

- **Optional.** A reader that doesn't lip-sync ignores the file. A clip without one means "align it
  yourself or estimate".
- **A named file is there.** A clip whose `timings` names a file has that file in the bundle, and it
  is a `vrmxa-word-timings` document. It is listed in the manifest's `files` as every entry is (§3.5),
  and goes with its clip: removing the clip removes it.

### 9.3 Licence and consent

A voice in a bundle is a clip that speech models can clone, so sharing a character shares a
clonable voice. A voice therefore says what it is and what is allowed, as a model and an item do
(D19, closing open issue G3).

**`meta`** uses the field names and values of VRM 1.0's own metadata, as an item's does (VRMX-W §11):

| Field | Required | Meaning for a voice |
|---|---|---|
| `authors` | yes | who made or recorded the voice |
| `licenseUrl` | yes | the licence it is under |
| `avatarPermission` | no | who may speak with this voice: `onlyAuthor` (the default), `onlySeparatelyLicensedPerson` or `everyone` |
| `commercialUsage` | no | default `personalNonProfit` |
| `allowRedistribution` | no | whether the voice may be passed on with the character; default `false` |
| `modification` | no | whether the clips may be altered; default `prohibited` |
| `creditNotation`, the four usage flags, `copyrightInformation`, `contactInformation`, `otherLicenseUrl`, `thirdPartyLicenses`, `version` | no | as in VRM |

**A real person's voice** adds:

```json
"realPerson": true,
"speaker": "Name, or how they wish to be described",
"consent": { "given": true, "date": "2026-11-02",
             "scope": "This character only. Not to be passed on. Non-commercial.",
             "record": "https://example.com/consent/1234" }
```

| Field | Meaning |
|---|---|
| `speaker` | whose voice it is |
| `consent.given` | whether they agreed to their voice being cloned for this character |
| `consent.date`, `scope` | when, and to what, in words |
| `consent.record` | where the agreement is kept; optional |

- With VRM's defaults a voice is the most restricted it can be: only its author may use it, and
  it may not be passed on. A writer sets the permissions its maker actually gave.
- **Stated and carried, not enforced.** As with every licence here, honouring it is the app's
  responsibility (§5.3). An app that honours it leaves a voice out of a shared copy when
  `allowRedistribution` is `false`, and doesn't clone a real person's voice without `consent.given`.

## 10. Persona

*Outline ("Personality"): details that give the model a personality, with what a persona needs.*

**Persona** is the specification's word for this section. It is split in two (D11, decided):

| | Core persona | App persona |
|---|---|---|
| What | who the character is, wherever it goes: name, age, personality | what one app or game makes of it: backstory, levels, in-game relationships |
| Where | in the bundle, `character.sqlite` (§12) | in the app's own data, linked by the character's UUID |
| Travels | yes | no |
| Standard | yes: every compliant app reads and writes it the same way | no: it is the app's own |

### 10.1 Core persona

One `persona` row and its example exchanges:

| Field | Holds |
|---|---|
| `name` | what the character is called |
| `age` | as text, so it can be "27", "mid-twenties" or "ageless" |
| `summary` | who they are, in a line |
| `description` | how they look and carry themselves |
| `personality`, `traits` | how they behave, in prose and as a short list |
| `speech_style`, `languages` | how they talk |
| `persona_example` rows | short exchanges that show the voice on the page |
| `rest_expression`, `allowed_expressions` | the mood at rest and the states a reply may carry (§6.4) |
| `voice_id` | the voice in `voices.json` this persona speaks with |

- **Text only.** The persona shapes what the language model writes. It is never sent to a speech
  model: the voice is the reference clip (§9). ML[X]-Audio-Studio already works this way.
- **Emotion vocabulary.** A reply may carry one expression state from `allowed_expressions`, and
  `rest_expression` is the mood at rest: the seven states of §6.4, which every compliant app can show.
  `default` is always allowed, listed or not, since it is where a character returns. Each state names its
  voice label, so the same word goes to the speech engine. Gestures are asked for by animation slot name
  (§8.2).
- **Earlier names still read.** Before D42 these fields held VRM's preset names. A reader takes
  `neutral` and `relaxed` as `default` and `surprised` as `scared`; `happy`, `angry` and `sad` are
  unchanged. The database keeps its schema 1 defaults (§12, D29): `rest_expression` `neutral` reads as
  `default`, and an `allowed_expressions` that is exactly the old default list, the five presets, reads as
  all seven states, since it meant everything a character could show when it was written (D42i, proposed).
  Writers write state names.
- **Exchange form.** The same fields written as one JSON object are how a core persona is imported,
  exported or handed to an app with no SQLite: `{ "format": "vrmxa-persona", "version": 1, …the
  persona row's fields…, "examples": [ { "user": "…", "character": "…" } ], "updated": "…" }`.
  `traits`, `languages`, `allowed_expressions`, `tags` and `extensions` are JSON values, not text;
  `examples` are the `persona_example` rows in order. `schemas/vrmxa-persona.schema.json` describes it.

### 10.2 App persona

Anything an app or game adds or overrides stays with that app:

| Kind | Examples |
|---|---|
| Story | backstory, the scene a conversation opens in, opening lines, world knowledge (lore) |
| Game state | level, class, stats, inventory positions, quest flags |
| Relationships | how this character stands with others in that app or game |
| Framing | the app's own system prompt and rules |
| Memory | conversations, what it has learned about a person (§11) |
| Overrides | a different name, age or personality for use inside that app only |

- **The link is the character's UUID**, the manifest's `id`. It is made once, kept on every save,
  and is how an app recognises a character it has seen before.
- **An override never changes the bundle.** Inside the app, the persona in effect is the core
  persona with the app's overrides laid over it. Another app sees only the core.
- **Memory is app data too.** What the character remembers about the people it has talked to
  stays in the app, like everything else here (§11).
- **A copy keeps the id** (§4.1). A shared file and its original have the same `id`, so app data
  keyed by it attaches to both unless the app also keys by user.
- **App data is not in the bundle.** If it is lost, the character still opens, with its core
  persona. A bundle is the blank character; an app extends it.
- `persona.extensions` remains for data that is meant to travel with the character. App-specific
  data does not go there.

### 10.3 Character cards

Keeping the fields aligned with the community Character Card V2 format is decided (D7). With the
split, a card divides on import:

| Card field | Goes to |
|---|---|
| `name`, `personality`, `mes_example`, `tags`, `creator` | core persona (`mes_example` becomes the example rows) |
| `description` | core `description` for looks and manner; any background in it is story, for the app |
| `scenario`, `first_mes`, `alternate_greetings`, `group_only_greetings`, `character_book`, `system_prompt`, `post_history_instructions` | the importing app's persona |
| `creator_notes`, `creator_notes_multilingual`, `nickname`, `source`, `assets`, `creation_date`, `modification_date`, `character_version` | not persona: left out |

- The field names are those of the published Character Card V2 and V3 specifications (checked
  2026-11-17); V3 adds `group_only_greetings`, `nickname`, `creator_notes_multilingual`, `source`,
  `assets` and the two dates.
- **An app with no persona of its own** (an editor) leaves the app-side fields out of the bundle
  (§10.2), says which, and may let the person keep them in a file beside it.
- Exporting a card puts the two back together: the core persona, and the app-side fields where the
  app has them.

## 11. Memory

*Outline: standard memory so a character remembers manually entered user data, recent
conversations and important history.*

**Memory does not travel** (D15, decided 2026-11-14, reversing the earlier drafts). What a
character remembers about a person is too sensitive to move with a file, so it lives in the app.

- **A bundle holds no memory.** No conversations, no facts a user entered about themselves, nothing
  learned about a person, no embeddings. A writer does not put them anywhere in a bundle,
  `persona.extensions` and `setting` included.
- **Each app keeps its own**, linked by the character's `id` and, where an app has more than one
  user, by user as well (§4.1).
- **A swapped character gets its experience back.** Because memory is keyed by `id`, choosing a
  character an app has seen before restores what that character and that user have been through.
- **The format defines no memory tables**, no sharing procedure and no encryption. How an app
  stores and protects memory is its own design. A companion app holds more sensitive detail than
  a game and should protect it accordingly.

What an app puts in front of a language model, in this order: the core persona (§10.1) with the
app's own persona laid over it (§10.2), what the app remembers, then the conversation in hand.

| Kind of app | From the bundle | The app's own |
|---|---|---|
| Companion | the character's look, voice and core persona | every interaction with its user |
| Spokesmodel (a site's support avatar, a museum kiosk) | the same | what it knows about the products or exhibits, and its visitors' conversations |
| Game | the same, and the closet | progress, relationships, what items can do |

## 12. The database (`character.sqlite`, schema 1)

- **The schema is exact.** Schema 1 is exactly the tables and columns below, and their indexes. A
  reader refuses a schema 1 database that holds anything else (§3.5). Adding a table or a column is
  a new schema version; an app's own data goes in `setting` under `x-<vendor>.` keys.
- **The schema is the persona section's version.** The manifest's `database.schema`, the
  database's `user_version` and `sections.persona.version` are the same number. A reader that
  meets a newer one skips the database under rule 4 of §2: the character opens without its
  persona, origin and settings, the reader says why, and a writer keeps the file byte for byte
  (rule 5).
- **It is optional.** A bundle with no persona, origin or settings has none (§3.3).

```sql
PRAGMA application_id = 0x56525841;
PRAGMA user_version = 1;

-- Persona (§10) ---------------------------------------------------------------------------
CREATE TABLE persona (
  id                  INTEGER PRIMARY KEY CHECK (id = 1),   -- one row
  name                TEXT NOT NULL,
  age                 TEXT,                                 -- "27", "mid-twenties", "ageless"
  summary             TEXT,
  description         TEXT,                                 -- looks and manner; backstory is the app's (§10.2)
  personality         TEXT,
  traits              TEXT NOT NULL DEFAULT '[]',           -- JSON array of strings
  speech_style        TEXT,
  languages           TEXT NOT NULL DEFAULT '[]',           -- JSON array of BCP 47 tags
  rest_expression     TEXT NOT NULL DEFAULT 'neutral',
  allowed_expressions TEXT NOT NULL DEFAULT '["happy","angry","sad","relaxed","surprised"]',
  voice_id            TEXT,                                 -- a voice id in voice/voices.json
  creator             TEXT,
  tags                TEXT NOT NULL DEFAULT '[]',
  extensions          TEXT NOT NULL DEFAULT '{}',           -- JSON: data meant to travel with the character (§10.2)
  updated             TEXT NOT NULL
);
CREATE TABLE persona_example (
  id             TEXT PRIMARY KEY,
  seq            INTEGER NOT NULL,
  user_text      TEXT NOT NULL,
  character_text TEXT NOT NULL
);

-- Origin (§5.3) ---------------------------------------------------------------------------
CREATE TABLE listing (
  id          INTEGER PRIMARY KEY CHECK (id = 1),           -- one row
  url         TEXT,                                         -- where the character was obtained
  marketplace TEXT,                                         -- the marketplace's name
  listing_id  TEXT                                          -- the id that marketplace gave its listing
);

-- Settings --------------------------------------------------------------------------------
CREATE TABLE setting (
  key   TEXT PRIMARY KEY,                       -- character-level settings; others' as x-<vendor>.<name>
  value TEXT NOT NULL
);
```

Settings that belong to the character and should follow it between apps go in `setting`. Settings
that describe a section's assets stay in that section's JSON document. An app's own preferences
(window layout, last camera) stay in the app.

## 13. Environment and reader levels

### 13.1 The suggested environment

- **three.js in a browser** (with `@pixiv/three-vrm`) is the environment this specification
  expects for showing a character and for fitting its clothes.
- **A native app wraps a web view around that engine.** An iPhone app uses WebKit; the same holds
  on any platform.
- **Reference implementations will run in a browser.** To begin with they are the yardstick: an
  app is closet-compliant when its results match theirs (`CLOSET.md` §4). Automated validation
  tools may follow.
- **VRM 1.0 is the version VRMX-A is defined against.** It is the current version of VRM. The model
  in every bundle is a VRM 1.0, and so are the base and what an export writes. If VRM is updated,
  whether to support the newer version is evaluated then (D27). Older VRM 0.x models are converted
  to 1.0 when they are brought in.
- **three.js is used as provided.** The reference implementations do not modify three.js: it is
  far too large to carry changes in. VRMX-A's support is built on top of it, in libraries of our own.
- **The VRM libraries will be vendored and extended.** VRMX-A's additions (eye states, item
  states, changing what is worn while an app runs) go beyond what the VRM libraries do, so the
  reference implementations will most likely carry their own copy of those libraries, extended to
  support them. A plain VRM must still load in them unchanged. That the copy will drift from the
  libraries' own development is an accepted risk.
- **Other engines** (Unity, Unreal, Godot) may adopt the formats. How they do so is outside this
  specification.

### 13.2 Reader levels

Not every app needs the whole format. Three levels keep the cost of adoption low:

| Level | Can | Must implement | Needs Spec |
|---|---|---|---|
| **1. Player** | show and voice the character: `avatar.vrm`, persona, voice, default animation set. Add items to the closet as spares | ZIP, manifest, a VRM 1.0 runtime, SQLite (for the persona) | no |
| **2. Closet-compliant** | also change what the character wears: put on, take off, change state, apply an outfit, fine-tune, change hair | the closet protocol, `CLOSET.md` §4: the edit document, the fitting code, VRMX-W, and writing `avatar.vrm` | yes |
| **3. Editor** | also change the body, face and the other sections (VRMXA Avatar Studio) | rule 5 of §2; everything Level 2 does | yes |

A Level 1 app that only talks can skip the model entirely and read the database and `voices.json`.

An app need not export. One that only takes bundles in, to seed its own characters, is a reader
at whichever level it implements. One that writes bundles writes them to this specification.

## 14. Decisions

**Decided 2026-11-13**

| | Decision | Outcome |
|---|---|---|
| **D1** | What goes in SQLite? | The persona, and the fields VRM's own metadata can't hold; more are added by a new schema version (D29). Appearance, closet, animations and voice are JSON documents beside their files (§2.3). Conversation history, the other original reason for the database, no longer travels (D15). |
| **D2** | Include a finished VRM? | Yes, always: `avatar.vrm` is the last configured version written by the app (§5.2). |
| **D3** | Where does `spec.vrm` live? | In the app, and in this repository under `assets/spec/`. Bundles name it by hash (§5.1). |
| **D4** | Is hair chosen once in Appearance, or per outfit? | Once, in Appearance, and fitted onto `avatar.vrm`. Other hair may travel in the bundle as spares, but changing hair takes an app that can fit it (§6). |
| **D5** | Can one item have states (a sword stowed on the back, or held in the hand)? | Yes (VRMX-W §8). What is worn records each item's state (§7.4), and state tags count toward the equipped state (§8.3). Items may also bring their own animation sets (§8.3). |
| **D6** | The animation slot list (§8.2). | Accepted as the starting vocabulary; add through `x-` names and promote the ones that stick. |
| **D7** | Keep the persona fields aligned with Character Card V2? | Yes. **Persona** is the standard section (§10.3 for how a card divides). |
| **D8** | Voice clip format. | WAV, 16-bit PCM, mono, at the source's own rate (24 kHz or higher), 3 to 20 s, with its exact transcript. From a review of IndexTTS 2.5, Gepard, Qwen3-TTS, VoxCPM2 and AuK (§9.1); ZONOS3-Mini, added later, fits it unchanged. |
| **D9** | Encrypt memory at rest? | Superseded by D15: memory is not in the bundle, so each app stores and protects it as it sees fit. |
| **D10** | The gender-neutral base. | Adopted 2026-11-13: the first Spec with its shape modified, in `assets/spec/spec.vrm`. It carries the same licence terms as the Twist sample: the VRM Public License 1.0 with the same usage flags (§5.1). |
| **D12** | What form do closet items take, and where is their fit kept? | Always `.vrmxw` (decided 2026-11-14). An item is always based on Spec and what it holds is internal to that. The optional fine-tuning of an item on this body is stored in the bundle, in `closet.json`, because it is specific to this character (§7.1, §7.5). The bundle may also store an item's fitted shape for this body, as a cache for closet-compliant apps; kept for now and to be revisited once apps are in development (§7.5). Items are identified by `id`. |
| **D14** | Male and female versions of Spec? | **Replaced by D52 on 2026-12-23.** Until then: none in the specification (decided 2026-11-14). `spec.vrm` is provided only as the baseline for measurements. Male and female figures are left to the editor apps. |
| **D13** | Who may change what a character wears? | Only an app that implements the fitting code (decided 2026-11-14, closing open issue G1). Any app may read a closet and add to it. Formalised as the closet protocol, `CLOSET.md`. `avatar.vrm` is therefore never left out of date. This holds for game engines: an item equipped in a game is fitted like any closet item and becomes part of the closet. |
| **D15** | Does memory travel? | No (decided 2026-11-14, reversing the earlier drafts). It is too sensitive to move with a file. Each app keeps its own, linked by the character's `id` (§11). |
| **D16** | One identifier or two? | Two: `id` for the character and `fileId` for the file. Different files of one character share the `id`; a clone gets a new one; an `id` can be regenerated (§4.1). |
| **D17** | Licences, details and origin. | A character's details and licence are in `avatar.vrm`'s own VRM metadata. Its origin (a URL, the marketplace and its listing id; no price) is in the database. Licences are stated and carried, never stripped; enforcing them is left to apps, as with VRM (§5.3). Items carry the same (VRMX-W §11). |
| **D28** | How is the mouth made more expressive? | Mouth states (decided 2026-11-16): named, still reshapings of the mouth such as a laugh or a scowl, changing the mesh and the textures that go with it. They are not animated, and anything that animates the mouth returns it to the default. Limited to the mouth for now. The default mouth is in `avatar.vrm`; the states are VRMX-A's own (§6.2). |
| **D27** | Which version of VRM? | VRM 1.0, the current version (decided 2026-11-16). If VRM is updated, support for the newer version is evaluated then. Drift of the vendored VRM libraries from their upstream is an accepted risk (§13.1). |
| **D26** | Does a plain VRM export stay viable as features are added? | Yes, by rule (decided 2026-11-16): every addition to VRMX-A defines a default that can be written into `avatar.vrm` (§2, rule 8). The reference implementations will most likely vendor and extend the VRM libraries to support the additions, on a three.js that is used as provided and not modified (§13.1). |
| **D25** | How are a character's eyes made more expressive? | Eye states and layered art (decided 2026-11-16). A character has a `default` eye set and named states (dazed, zoned out, squint and others). Each is built from transparent layers kept in the bundle, on a fill base that can be recoloured. The default set is written into `avatar.vrm` for VRM compatibility; the states are VRMX-A's own (§6.1). |
| **D24** | How will other humanoid types be supported? | A `species` key on every base, character and item, for the specification to key off when it is extended (decided 2026-11-14). `human` is the only value now and the default. Each type will have a base of its own; what differs per type is future work (§5.1). |
| **D23** | How are groups of items swapped quickly? | Outfits are presets (decided 2026-11-14): a named group of items and their states that can be put on in one step. What is worn is recorded separately, so after an outfit is applied items can still be put on and taken off, by a person or an engine, without changing the preset. Applying an outfit replaces everything worn, not only the slots it covers (§7.3). *Narrowed by D47 (2026-12-11): all the clothes worn; what is worn with the hair stays.* |
| **D22** | Which version number? | 5 (decided 2026-11-14, closing open issue G17). The tools that came before already write version 4, as version 3 plus animations, so the new layout takes the next number. Versions 2 to 4 are read as earlier forms (§1). |
| **D21** | How is a character moved to a changed base? | Out of scope for the specification (decided 2026-11-14, closing open issue G9). The app accommodates and corrects for a changed base, and fine-tuning will probably need revisiting. To be noted in the reference app (§5.1). |
| **D20** | How is a bundle from elsewhere treated? | As untrusted input (decided 2026-11-14, closing open issue G5): entry names and sizes are checked, the database is opened defensively and may hold only the specified tables, models are self-contained, nothing is run, links aren't followed, and text is content, not instruction (§3.5). |
| **D19** | What does a voice say about itself? | A `meta` block in VRM's own terms, as items have, and for a real person's voice who it is and how they agreed. With VRM's defaults a voice may not be passed on. Stated and carried; honouring it is left to apps (decided 2026-11-14, closing open issue G3; §9.3). |
| **D18** | Which environment? | three.js in a browser is the suggested environment; native apps wrap a web view. Browser reference implementations are the yardstick for compliance to begin with. Other engines are outside the specification. Exporting is optional (§13). |
| **D11** | Where does persona data live? | The **core persona** (name, age, personality and the rest of §10.1) travels in the bundle. **App-specific** additions and overrides (backstory, levels, in-game relationships) stay in the app, linked by the character's UUID (§10.2). |

**Decided 2026-11-16, from building the file layer** (`vrmxa-avatar-studio/packages/vrmxa-core/SPEC-QUESTIONS.md`)

| | Decision | Outcome |
|---|---|---|
| **D29** | Can the database grow, and what does a reader do with a newer one? | The schema is exact: anything beyond its tables and columns is refused, and adding to it is a new schema version. App data goes in `setting` under `x-<vendor>.` keys. The schema number is the persona section's version, and a newer one is skipped under rule 4, not refused: the character opens without its persona and the file is kept (§12, §3.5). |
| **D30** | Are the database and the thumbnail required? | The database is optional: present when there is a persona, an origin or settings, otherwise `database` is `null`. The thumbnail is expected: a reader warns when it is missing (§3.3). |
| **D31** | What size ceilings does a reader apply? | Shared defaults, so two apps agree about the same file: an entry 1 GB, a bundle 2 GB, 10,000 entries, textures 8192 × 8192, and no entry over 1 MB unpacking to more than 500 times its size. An app may change them (§3.5). |
| **D32** | What may an `avatar.vrm` leave out, and what marks it? | One made without the worn items (by an app that can't fit them) has `avatar.of.closet` `null`, and readers warn it is out of date. A tool that can't render keeps the old thumbnail (§5.2). Decided 2026-11-16 from building the reference library's edit layer (SPEC-QUESTIONS #26, #27). |
| **D33** | The closet's remaining details, from building it on the bones fallback | A character whose only animation sets came with items has no default set until it makes one (§8.2). Each merged piece's licence goes into `avatar.vrm` as a list in the glTF root's `extras.vrmxaPieces` (§5.2). `auto` and `rule` steer Spec-fit only. Fine-tuning's centre is the middle of the meshes the current state shows, and the hair piece can be fine-tuned (§7.5). Decided 2026-11-16 (SPEC-QUESTIONS #29–#31, #32, #35). |
| **D34** | Corrected clips and how a clip is meant to play, from building animation sets and clip correction | A corrected clip is a new clip naming its original (`derivedFrom`), with its changes in an optional edit document (`edit`); the original stays while an edit document refers to it (§8.1, OPEN-ISSUES G18). A clip's own playback speed is `rate`, which a slot's `rate` multiplies. "In place" means no travel over a cycle, the hips free to sway; `speed` is found from the planted feet, on Spec, and scaled by hips height. Between two sets of the same kind and priority, the one listed first wins (§8.3). `groundedFor` records the figure a clip's floor was set for (§8.1, §8.4). Decided 2026-11-17 (SPEC-QUESTIONS #64–#68). |
| **D35** | Voices' terms and sources, character cards, shared copies, and which parts limit a character's permissions, from building voice, persona, details and licences | A designed voice records the models that made it and their terms in `madeWith`, and an imported one its `source` (§9.2; OPEN-ISSUES G21 decided for voices). A clip's `licence` may be a licence block in VRM's terms (§8.4). A card's app-side fields never enter the bundle; an editor may keep them in a file beside it (§10.3, checked against cards V2 and V3). A copy changed for sharing keeps the `id` unless given a new identity, and gets a new `fileId` (§4.1). The parts that limit a character's permissions are the base and the merged pieces; putting a piece on tightens what it must, with the person told, and nothing is loosened on its own (§5.3). Decided 2026-11-17 (SPEC-QUESTIONS #69–#74). |
| **D36** | Details found by writing the schemas, fixtures and conformance kit | `revision` counts saves from 1 (§4); an outfit's `id` is a UUID unique in the closet (§7.4); a `preset` voice may have no clip, and a clip's record has `file`, `sha256` and `transcript` (§9, §9.2); the persona's exchange form is `vrmxa-persona` version 1 (§10.1); an eye state's `morphs` are shape → weight, as a mouth state's (§6.1); a reader ignores a slot it doesn't know and may warn (§8.2). The schemas in `schemas/` follow this draft. Decided 2026-11-18 (SPEC-QUESTIONS #75–#79, #83). |
| **D37** | How the appearance editors' layers reach the base's textures; layered skin; skin under worn items; how the files are identified | The eye, mouth and skin editors share one layer definition (§6.0): `fill`, `image` and `adjust` layers, a picture per target, masks on any layer, an optional `source`, one picture store (`appearance/layers/`, `appearance/baked/`; `appearance/textures/` withdrawn, §3.3). The eyes have the base's six eye textures as targets, each with its own size; a scaled state scales the iris and highlight only (§6.1). Layers on a skin texture stack in four bands, and a mouth state's lips patch records the skin it was flattened over (§6.2). The skin has a document of its own, `vrmxa-skin` (§6.3); its tone is an `adjust` layer on both skin textures, and the edit document's skin tint is then left at white. Imported layers keep their source and terms, which travel into `avatar.vrm` (§6.0, §5.2). Skin under worn items may be hidden in `avatar.vrm` only, by alpha, and is recorded there (§5.2). Each file has a MIME type and a type identifier; `.vrm` is `org.vrm-consortium.vrm`, imported (§3.6; OPEN-ISSUES G14, G23). Decided 2026-11-18 (SPEC-QUESTIONS #86–#98). |
| **D38** | What a missing or low version means; our own grounds for a few editing rules | A missing `version` means version 1; a version below 1, or not a whole number, is reported and read as 1 (§2 rule 4). The `blendIn` default of 0.25 s is this format's own choice (§8). In EDITS.md, Slender is exactly its table's rule, the hair colour is the W3C overlay blend, and the cross sections' names are this format's own; notes naming another app's internal parameters are gone. Decided 2026-11-26 (SPEC-QUESTIONS #102–#107). |
| **D39** | How eye states are named, asked for and made | The starter state `zonedOut` is called `confused`, and a reader treats a `zonedOut` without a `kind` as `confused`. A state may carry `kind` (`standard`, `confused`, `angry`, `surprised`, `love`, `admiration`, or `x-<vendor>.<name>`); an app asks for a state by name or by kind, the first of a kind winning, and `default` is `standard`. The format holds a state's textures, not how they were made: a state may be finished textures alone in `baked` (painted in any app), layers with their finished textures, or made from another; every reader shows them from `baked`, and `avatar.vrm` takes `default`'s (§6.1). Decided 2026-11-27 (SPEC-QUESTIONS #108). |
| **D40** | Word timings beside a voice clip, for lip sync | A clip may name, in `timings`, a file beside it, `voice/clips/<sha12>.timings.json`, format `vrmxa-word-timings` version 1: the clip's `text`, its `words` with `start` and `duration` in seconds from the clip's first sample, an optional `offset` added to every word, and the timings' `source`. A reader that doesn't lip-sync ignores it; without one, an app aligns the clip itself or estimates. A named file must be in the bundle and valid (§3.3, §9.2). Decided 2026-11-30 (AB-A-0307; SPEC-QUESTIONS #114). |

The same review clarified, without changing the format: the key of the old edit document's `items`
(EDITS.md §5), file naming (§2 rule 2), zeroed timestamps and folder entries (§3.2), more entry-name
rules (§3.5), `author`, `database` and the object form of section documents (§4), bringing earlier
bundles forward (§1), the closet entry's `origin`, `source` and `thumbnail` (§7.4), tag characters
(§8.3), clips' unknown fields (§8.4), and the face mesh's vertex count in the mouth example (§6.2).

**Decided 2026-12-06, from building the Avatar Editor's fit gizmo** (phase 1 plan, step 6)

| | Decision | Outcome |
|---|---|---|
| **D41** | How is an item turned on this body? | Three more `adjust` controls, `tilt`, `turn` and `lean`, in degrees from −10 to 10: one rotation about the fine-tuning's centre, after `size` and before the moves, turning the normals and morph deltas too. The item's joints and colliders don't move with the hand adjustments, so the range stays small. The hand adjustments come after the whole automatic fit, the hair's head follow included (§7.5). |

**Decided 2026-12-06 by the operator, from the expressions proposal** (VRMX Studio's Avatar Editor work)

| | Decision | Outcome |
|---|---|---|
| **D42** | How does a character show a feeling, and what is it called? | Seven **expression states**: `default`, `happy`, `angry`, `sad`, `confused`, `love` and `scared`, each a folder in the bundle holding its config and textures (§6.4). Every other word is an **alias** of one state with an intensity (*furious* is angry at 1; *embarrassed* and *shy* are love; *surprised* is scared, *amazed* happy; *relaxed* and *calm* are the calm side of default); aliases live in this specification and in apps, not in bundles. **Extend VRM rather than invent:** each state's face is a VRM expression, `confused`, `love` and `scared` are written into `avatar.vrm` as custom expressions, and VRM's weight, override fields and 0.5 threshold are used as VRM defines them. Closes OPEN-ISSUES G12 for still faces and G20's one-look-for-several-parts. |

| **D43** | Where does a state keep eyes made for it, so they stay editable? | In the state's folder, as an eyes document: the state's eyes made with the same tools as the character's (presets, colours, layers) are written to `appearance/states/<state>/eyes.json`, format `vrmxa-eyes`, with its pictures beside it, and the state names it as `eyes: { "file": … }` (§6.4). The editor sets a state, then uses its usual tools, and what they make is saved into that state's folder. Eye states in `eyes.json`, by name or by kind, and `{ baked, hide }` still read. Decided 2026-12-06 by the operator ("Yes, eyes.json there"). |
| **D44** | Where does a state keep a mouth made for it? | As for the eyes (D43): in the state's folder, as a mouth document, `appearance/states/<state>/mouth.json` (`mouth-<band>.json` for a band), named as `mouth: { "file": … }` (§6.4). It holds `default` and then the state's mouth, since §6.2 keeps the first state for the character's own mouth. The editor's Mouth panel, with a state set, makes it with the same shapes as the character's mouth. Mouth states in `mouth.json`, by name, still read. Decided 2026-12-06 by the operator, choosing "mouth.json in its folder" for the Mouth panel's state context. |
| **D45** | How is a state's blush written into `avatar.vrm`, so that plain VRM apps show it? | As a primitive of the face mesh with a blended material of its own, turned on by a VRM colour bind on each state's expression that raises its alpha to the state's blush (§6.4). The character's own blush is that material's own alpha, no longer painted into the face skin image, so a state's blush replaces it rather than adding to it. Between weights 0 and 1 the blush goes from the character's own to the state's, as the bind does. Tried first in three-vrm (VRMX Studio's blush spike: within one colour level of the painted blush). Decided 2026-12-06 by the operator ("Yes, build it"), accepting D42e with these three points. |

**Decided 2026-12-06 by the operator, from the Avatar Editor Mac plan** (its question 6)

| | Decision | Outcome |
|---|---|---|
| **D46** | Where does a fine-tuned texture live, so it stays editable? | As a layer target with a layer document of its own (§6.0), not as a finished picture with its layers kept beside it. The document is §6.5's; how it is written is D46a–e below, proposed and then accepted by the operator the same day |

**Decided 2026-12-11 by the operator, from the clothing plan's open questions** (what a saved outfit holds:
"Clothes only", put to them as: the hair and what goes with it are left out, and changing the hair never marks an
outfit as changed)

| | Decision | Outcome |
|---|---|---|
| **D47** | What does an outfit hold? | Clothes only: not the hair (apart already, D4) and not what is worn with it. Changing the hair, or what is worn with it, never marks an outfit as changed (§7.3). No file changes; the closet protocol's §5.5 and §5.12 say the same (CLOSET.md 0.7) |

**Accepted by the operator, 2026-12-12** (how D47 is written: proposed for review, then accepted as written; the
last column names what was not taken)

| | Decision | Not taken |
|---|---|---|
| D47a | "What is worn with the hair" is an item whose `origin.withHair` names a hair item (VRMX-W §11, W36) | a list on the hair's own closet entry |
| D47b | Applying an outfit leaves such an item on, in the state it has. An outfit written earlier that lists one stays valid, and the item is ignored along with any state the outfit records for it | put on what the earlier outfit lists, in its state, as before D47; an outfit would then wear differently from one written now |
| D47c | Whether a look still matches an outfit is read from the clothes and their states | from the clothes alone, so that a garment moved to another state does not mark the outfit changed |
| D47d | Making an outfit from a list leaves such an item out, and the app says so | refuse the list, as a hair piece in it is refused |
| D47e | Such an item that sits in a slot the outfit fills comes off when the outfit is applied, so the slot rules hold (W36 describes an accessory, which no outfit's item displaces) | refuse to apply the outfit |

**Decided 2026-12-12 by the operator, from the review of the clothing plan's open points** (legwear under a skirt
or a dress: "Yes, propose and build", put to them as: the slot change is written here for review, then built)

| | Decision | Outcome |
|---|---|---|
| **D48** | May legwear be worn under a skirt or a dress? | Yes (§7.2). How it is written is D48a–e below, accepted as written and in force since 0.49: the slot table, the schemas, the closet protocol (CLOSET.md C4, §5.2) and the fitting order (FITTING.md §5.5) |

**Proposed for review 2026-12-12, and accepted by the operator as written the same day** ("Accept as written"; how
D48 is written; each has the alternative that was named; in force since 0.49)

| | Proposal | Alternative |
|---|---|---|
| D48a | A slot of its own, `legwear`: one item, worn under `bottoms` and under a `onepiece`, which does not replace it. Whether two items can be worn together is still read from the closet's entries alone. Its cost: a new slot name changes the schema's list and every reader's, and a reader made before reports such an item's slot as an error | (i) no new slot: two items share a slot when their `layer` differs, a reading of "one, unless layered" that the `tops` row has never been given. It would carry a second top over a top as well. But `layer` also orders the fit across slots (FITTING.md §5.5), the reference library's builder writes none, and makers would have to agree on a scale. (ii) tights in the `socks` slot: nothing in the format changes, but no socks over tights and no shorts under a skirt |
| D48b | A worn type for it, of the same name, `legwear` (VRMX-W §6, W44), as `socks`, `shoes` and `gloves` are named; fitted as `pants` are. A maker writes a garment meant to go under a skirt or a dress as this type, whatever its cut: leggings, tights, shorts made to be worn under | other names (`leggings` or `tights` for the type; `hosiery` for the slot); or no new type, and a `pants` item may name either slot |
| D48c | Trousers and legwear take each other's place: an item of type `pants` and an item in `legwear` are not worn together. The decision was for a skirt and a dress, and putting trousers on goes on taking leggings off, as it does now | they are worn together, as socks go under trousers, which also lets shorts be worn over tights. Leggings then stay on, unseen, when trousers are put on |
| D48d | Fitting order (FITTING.md §5.5): `legwear` first, then socks and gloves, then the rest as now, so what is worn over legwear is fitted after it. `layer` is not used for it | a negative `layer` on every such item |
| D48e | Items made before are left as they are: leggings written as `pants` in `bottoms` stay valid and go on taking a skirt's place. Made again from their source they are `legwear` | read a `pants` item as legwear by its shape or by a tag |

**Decided 2026-12-14 by the operator** (A3 of the clothing plan, a second top over a top: "Two tops, by layer", put
to them as: make "one, unless layered" a rule, proposed here for review first)

| | Decision | Outcome |
|---|---|---|
| **D49** | May two tops be worn together, a cardigan or a hooded top over a shirt? | Yes, when one is layered over the other (§7.2). How it is written is D49a–e below, accepted as written and in force since 0.51: the slot rule, the closet protocol (CLOSET.md C4), the fitting order (FITTING.md §5.5) |

**Proposed for review 2026-12-14, and accepted by the operator as written the same day** ("Accept as written"; how
D49 is written; each has the alternative that was named; in force since 0.51)

| | Proposal | Alternative |
|---|---|---|
| D49a | Two items in `tops` are worn together when their `layer` differs; the one with the higher layer is worn over. One top per layer: two of the same layer take each other's place, as every two tops do now. Whether two items can be worn together is still read from the closet's entries alone (the entry copies `layer`, VRMX-W §12) | at most two tops, the second known by a new worn type (`overtop`) and not by `layer`; or a slot of its own between `tops` and `outer` (offered to the operator and not chosen) |
| D49b | What a maker writes: a top made to be worn over another top writes `layer: 1`; every other top writes none (0). Only the order of two tops' layers is read, so makers need agree on no scale beyond it. The reference editor writes it from a choice on the top ("Over a top") | any higher number; or the layer read from the outfit the top was made in, so a top made alone could not be worn over one |
| D49c | Fitting order (FITTING.md §5.5): by slot first, then by `layer` within a slot. A top of layer 1 is then fitted after the top under it and before a coat. Today `layer` comes first, so a cardigan of layer 1 would be fitted after a coat of layer 0 and cleared over it. Items that write no layer, all made so far by the reference library, are fitted in the order they are now | `layer` first, as now; a coat to go over a cardigan then writes `layer: 2` |
| D49d | Putting on (CLOSET.md C4): a top put on takes off the worn top of the same layer only. A closet that wears two tops of one layer is the error it is now | putting on any top takes off every top, and a second one is put on by a step of its own |
| D49e | Items made before are left as they are: every top made so far is of layer 0, so two of them still take each other's place. A reader made before this reads a closet that wears two tops as two items in one slot, an error, as it reads one that wears legwear (D48) | read a top as layered by its shape or by a tag |

**Decided 2026-12-14 by the operator** (from A3 of the clothing plan: "Yes, propose it", put to them as: a top made
to go over another, wearable over a dress, written as a proposal for review first)

| | Decision | Outcome |
|---|---|---|
| **D50** | May a top made to go over another (a cardigan, a hooded top) be worn over a dress? | Yes (§7.2). How it is written is D50a–d below, accepted as written and in force since 0.53 |

**Proposed for review 2026-12-14, and accepted by the operator as written the same day** ("Accept as written"; how
D50 is written; each has the alternative named; in force since 0.53)

| | Proposal | Alternative |
|---|---|---|
| D50a | The slot rule (§7.2): two items are not worn together when one is a `onepiece` and the other is in `bottoms`, or in `tops` with layer 0 (an entry that records none). A top of a higher layer is worn with a `onepiece`. Still read from the closet's entries alone | a dress writes a layer of its own and the rule compares layers; or a new worn type for a dress worn under a top |
| D50b | What lies over what: a top of a higher layer lies over the `onepiece`. The fitting order needs no change: by slot, one-pieces are fitted before tops (FITTING.md §5.5, D49c) | the list's order decides |
| D50c | Putting on (CLOSET.md §5.2): a dress put on takes off `bottoms` and the tops of layer 0 only, and keeps a top of a higher layer; a top of a higher layer put on keeps the dress; a top of layer 0 put on takes off the dress, as now | a dress put on takes off every top, as now, and the cardigan is put on again after |
| D50d | Items made before are left as they are: no item changes. A reader made before this reads a closet that wears a dress with a top of layer 1 as a `onepiece` with tops, an error, as D49e says for two tops | none: the rule cannot change without older readers seeing a closet they refuse |

**Decided 2026-12-17 by the operator** (asked for a new category of clothing for underwear and swimwear: "similar
in construction", and "let textures decide if they are swimwear or underwear")

| | Decision | Outcome |
|---|---|---|
| **D51** | Underwear and swimwear: a kind of clothing of its own? | Yes, one kind for both, made alike; the look says which (§7.2). How it is written is D51a–f below, accepted as written the same day |

**Accepted 2026-12-17 by the operator as written** (how D51 is written, proposed the same day; in force since 0.55)

| | Proposal | Alternative |
|---|---|---|
| D51a | A slot of its own, `inner`, under every other slot: an item in it neither replaces nor is replaced by an item in any other slot. Whether two items can be worn together is still read from the closet's entries alone. Its cost, as D48a's: a new slot name changes the schema's list and every reader's, and a reader made before reports such an item's slot as an error | (i) two slots, one for a top and one for a bottom, with a one-piece in one of them taking the other's place, a rule across two slots as `onepiece` has; (ii) `tops` and `bottoms` with a layer under 0, which the schema refuses and which would still let a skirt take briefs off |
| D51b | Three worn types (VRMX-W §6, W51): `innerTop`, `innerBottom` and `innerSuit`. In `inner`, an `innerTop` and an `innerBottom` are worn together; any other two items are not: two tops, two bottoms, a suit with anything else in the slot. An item that records no type, or another type, in `inner` is worn alone in it. Whether it is underwear or swimwear is never written: the look says it | one type, `inner`, the part read from where the item lies on Spec; or `underwear` and `swimwear` as types, which D51 rules out |
| D51c | Fitting order (FITTING.md §5.5): `inner` first, before legwear; within the slot by `layer`, then in the order put on. Everything worn with it is fitted after it, so over it | `layer` under 0 on every such item |
| D51d | What lies over what among items built again from their sources (FITTING.md §5.8): an item in `inner` lies under every other garment, whenever it was put on, as legwear under a skirt does | the list's order decides |
| D51e | Putting on (CLOSET.md §5.2): an item put on in `inner` takes off only what it clashes with in `inner` (D51b); an item put on in another slot takes nothing off `inner` | a one-piece put on (a dress) takes the `inner` items off, as it takes `bottoms` |
| D51f | Items made before are left as they are: none is in `inner`. A reader made before this reads a closet with an item in `inner` as an error, as D48a says for `legwear` | none: a new slot cannot be added without older readers refusing it |

**Decided 2026-12-23 by the operator** (so that sewing patterns made elsewhere fit better: "I would be ok with spec
(android) spec-f (Female) and spec-m (Male)", and "It would be important to retain the head style since we are anime
first in our apps")

| | Decision | Outcome |
|---|---|---|
| **D52** | Male and female figures of Spec? (D14 again) | Yes: Spec, Spec-F and Spec-M (§5.1), all with Spec's head. How they are made and written is D52a–f below |

**Ours, in force since 0.56, open to review** (how D52 is written. The operator, the same day: "You are authorized to
proceed for any changes recommended for garments to our spec", and "We can also decide on defaults based on fit
findings". Each has the alternative named)

| | What we chose | Alternative |
|---|---|---|
| D52a | Spec-F and Spec-M are shapes of Spec, written as `body` values, not bases. Every item stays based on Spec (D12), no item is made three times, and a character can go from one figure to another | a base of its own for each, with its own SHA-256: a body modelled freely, but every item belongs to one figure, or has to be moved between them |
| D52b | Three new sliders: Upper Body Length, Chest Size, Hip Size; and Waist Size to 2. No older slider reaches those shapes: Spec's back is 26.5 cm from neck to waist where a figure of her size that patterns are drawn for has 31.8, and Waist Length at its end gives 27.3 | leave the sliders and accept the nearest figure they reach. Sewn on that, a close-fitting pattern was strained as much as on Spec, or more |
| D52c | Spec-F has the proportions of a published female figure at 0.866 of its size, but keeps Spec's legs, which are longer. The operator chose the legs. Her upper body's length is what makes such patterns sit better; her hips follow the figure and made no difference to the fit. | legs as short as the figure's: 160 cm tall instead of 167 |
| D52d | Spec-M is `provisional`. His chest, waist and hips are those of a published male figure at the same 0.866; his lengths, neck and arms are our estimate | hold him back until a male figure with all its measurements is at hand |
| D52e | The figures' values and measurements are one list, `assets/spec/figures.json` (`vrmxa-figures`, version 1), apart from `bases.json` | a `figures` key in `bases.json`, which older readers would skip |
| D52f | The edit document stays version 7 (EDITS.md §1). An older editor ignores the three keys, reports them, and shows his Waist Size as 1; `avatar.vrm` shows the right body everywhere | version 8, and an older editor opens such a character without any of its edits |

**Ours, in force since 0.57, open to review** (found with ready-made hats on ready-made hair; the operator asked on
2026-12-25 for hair that doesn't come through)

| | What we chose | Alternative |
|---|---|---|
| D53 | The hair under a hat is pressed down in `avatar.vrm` at each write (§5.2). The hat stays an item of its own, which goes with any hair, and the hair piece is not changed | hats made as ornaments of one hairstyle, each fitted to it by hand: right once, and wrong with the next hair; or the hidden hair left out, which leaves the cut ends of its locks to be seen below a close hat |
| D53a | What closes over the head is a hat, told from its shape | by its type or slot: a raised hood is part of a top, and a headband is `headwear` as a hat is |

**Proposed 2026-12-25 for review**, from the VRMX Engine and the Animation Studio, where characters of every size take up
poses that were made on Spec

| | Proposal | Alternative |
|---|---|---|
| D54 | A clip says that both hands are on one thing, and which one holds it (`clips[].bothHands`, §8.1, §8.4). Where the other hand belongs is read from the clip itself | the place itself in the record, as numbers beside the clip that could say something else than the clip; or a player that guesses it from two hands being close together: folded hands would count, and a staff held wide wouldn't |

**Ours, in force since 0.59, open to review** (found on 2026-12-26 on characters that agents had dressed: a spot of skin
beside a hoodie's collar, and skin through the back of a dress as she walked)

| | What we chose | Alternative |
|---|---|---|
| D55 | Skin that has come out through a garment is hidden up to its edge (§5.2) | leave the 1.5 cm at every edge as they were: they keep a band of skin at an opening, which nobody misses where the skin already lies outside the cloth; or fit every garment looser, which moves its shape on every body |
| D55a | Cloth that swings hides the skin under it from 15 cm above its hem | hide nothing under it, as before: her seat came through a dress at each step; or hide everything under it, and a skirt that flies up shows a gap in her legs |

**Ours, in force since 0.60, open to review** (found on 2026-12-26 on a hoodie worn by Spec-M: one saw through the neck,
a gap of 2 cm² beside the hood. Of 75 characters measured, nearly all had lost some skin that way, most of all under the
collars of shirts and jackets)

| | What we chose | Alternative |
|---|---|---|
| D56 | Covered skin near an opening stays where it can be seen past the clothes, asked by looking from all round (§5.2) | a wider band at every opening: more skin that can come through where cloth lies close, and still too little beside a hood; or a band that widens with the cloth's distance from the skin: right at a straight edge, but a hood's edge runs slantwise round the neck: it saved from a tenth to two fifths of the loss there, and kept more skin everywhere else |

**Ours, in force since 0.61, open to review** (found on 2026-12-28 on a sewn cardigan and an open jacket: with every step
a patch of the shirt came out in front of the armpit)

| | What we chose | Alternative |
|---|---|---|
| D57 | What of a garment lies unseen under another one, round the shoulders and along the arms, is left out of `avatar.vrm` (§5.2) | weights that make the two fold alike: what keeps a shirt in with the arms down brings it out with the arms up, and the best of those tried left a quarter to all of it; or looser garments over, which hang badly; or leaving out all that is covered anywhere, which shows gaps at every hem that lifts |

**Ours, in force since 0.62, open to review** (found on 2026-12-28 on a blouse with short puffed sleeves: with every step
up to 17 cm² of her skin showed in front of the sleeve)

| | What we chose | Alternative |
|---|---|---|
| D58 | Skin that comes out through a garment only as the arms hang is hidden, asked by hanging them (§5.2) | smaller distances to an opening for all covered skin: they cured the blouse too, but with the arms up one looked into a T-shirt's sleeve at up to 8 cm² of missing skin; or telling a close cuff from a wide one by its distance from the arm: a puffed sleeve's cuff stands 26 to 44 mm off under the arm, a robe's wide sleeve 21, so that doesn't tell them apart |

**Ours, in force since 0.63, open to review** (found on 2026-12-31 on sewn cardigans and jackets made longer: in a stride up to
300 cm² of the skirt came out through the coat)

| | What we chose | Alternative |
|---|---|---|
| D59 | What of a skirt lies unseen under a long coat is left out of `avatar.vrm` below the hip joints (§5.2) | more room between the two: what comes out comes out farther; or weights: hanging both from the same spring chains cures a pleated skirt, not a plain one; or leaving it out round an open front as well, where one sees the cut edge even as she stands |

**Ours, in force since 0.64, open to review** (found on 2027-01-01 on shirts from drafted patterns, whose pockets are pieces of
their own: up to 11 cm² of her skin came through the shirt beside a pocket as she moved)

| | What we chose | Alternative |
|---|---|---|
| D60 | An edge that lies on its own garment is no opening, unless the cloth swings or bare skin is within 6 cm (§5.2) | without the 6 cm: a sliver of her neck was missing behind every collar, seen from above; or every free edge an opening, as until 0.63: a band of skin stays under each pocket, amid the cloth |

**Proposed for review** (how D42 is written; each has the alternative named)

| | Proposal | Alternative |
|---|---|---|
| D42a | The path `appearance/states/<state>/state.json`, listed in the manifest as `appearance.states.<state>` | one `appearance/states/states.json` for all seven, with only textures in the folders |
| D42b | `state.json`'s face names VRM expressions and face shapes by name, with VRM's override fields; the writer resolves them to `avatar.vrm`'s binds | VRM's own `morphTargetBinds` (node and morph indices), which change whenever `avatar.vrm` is written again |
| D42c | Two bands, below 0.4 and above 0.75, that replace keys | a list of thresholds of the author's choosing |
| D42d | A mouth state takes the mouth: the face drops to its brow and eye shapes | the mouth state laid over the whole face, which §6.2 rules out |
| D42e | The blush is not written into `avatar.vrm` yet. When it is: a small cheek mesh with its own MToon material, made visible by a VRM colour bind on `love` | leave it out of `avatar.vrm` for good; plain VRM apps show love without a blush. *The operator settled it: D45* |
| D42f | `emote.confused`, `emote.love` and `emote.scared` enter the slot list directly, since the states are decided | `x-` names first, as D6 has new slots begin |
| D42g | The alias table's intensities, voice labels and eye kinds as `vrmx-a/state-aliases.json` gives them | — (each row may be changed) |
| D42h | Eye states stay in `eyes.json` as the library a state picks from; a state's own eye art may also sit in its folder | every state's eye art moves into its folder. *The operator settled how a state's own eyes are kept: D43* |
| D42i | The database's old default list of five presets reads as all seven states | read it literally: happy, angry, sad, default and scared, so `confused` and `love` must be listed to be used |

**Accepted by the operator, 2026-12-06** (how D46 is written: proposed for review, then accepted as written; the
last column names what was not taken)

| | Decision | Not taken |
|---|---|---|
| D46a | The document `appearance/tuned/textures.json`, format `vrmxa-textures`, listed as `appearance.textures`; its pictures go in `appearance/layers/` and `appearance/baked/` with every other layered document's | `appearance/textures/`, the folder earlier drafts reserved for painted skin and withdrew (§3.3), which would need that note rewritten |
| D46b | Its targets are worn items' textures only; fine-tuning an eye, mouth or skin texture adds layers to that document | one document that may target any texture, laid over the other documents' finished textures, so a skin texture would have two stacks |
| D46c | A target follows the item's `id`, with the item's `model` hash in `of`; a new revision keeps it, applied while the picture's name and size match | follow the `model` hash, so any change to the item (an edit in the hair designer, a recolour) drops the fine-tuning |
| D46d | An item whose terms prohibit modification can't be fine-tuned | allow it on this character only, since the item's own file never changes |
| D46e | The layers flatten on the item's own texture, and the hair colour's overlay goes over the result | the hair colour under the layers, so a painted streak keeps its exact colour but `baked` changes with every colour change |

**Open:** none in this draft. The item format's open items are in `vrmx-w/VRMX-W.md` §15.

## 15. Suggested order of work

1. Done: the gender-neutral Spec is in `assets/spec/`, measured and listed in `bases.json` (D10).
2. Build the VRMX-W reader, writer and validator (`vrmx-w/VRMX-W.md` §16), then freeze
   `closet.json`'s item fields against the item manifest.
3. Bundle version 5 reader and writer in VRMXA Avatar Studio, including `avatar.vrm` on every save, an
   opener for versions 2 to 4 and a round-trip test (pack, unpack, compare byte for byte, as
   `scripts/test-vrmxa.mjs` does for version 3).
4. Closet with outfits, then animation sets, since sets depend on item tags.
5. Voice and persona, which are independent of the model work.
6. Reference implementations that run in a browser (§13.1). They are what compliance is measured
   against, and the reference apps build on them.
