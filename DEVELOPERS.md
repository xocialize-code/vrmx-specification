# Building an app that reads VRMX-A

For developers of apps that take in characters (`.vrmxa`) and items (`.vrmxw`): what to read, what to keep, what
is yours to decide, and how to check your work. It points at the drafts rather than repeating them; where this
guide and a draft differ, the draft wins.

**Status:** written 2026-11-18 against [`vrmx-a/VRMX-A.md`](vrmx-a/VRMX-A.md) 0.35,
[`vrmx-w/VRMX-W.md`](vrmx-w/VRMX-W.md) 0.17, [`CLOSET.md`](vrmx-a/CLOSET.md) 0.6, [`FITTING.md`](shared/FITTING.md) 0.6 and
[`EDITS.md`](vrmx-a/EDITS.md) version 7. The drafts are working documents and will change.

## 1. Decide how much you need

Most apps don't need the whole format ([VRMX-A §13.2](vrmx-a/VRMX-A.md#132-reader-levels)):

| Level | You can | You need | Spec (`assets/spec/spec.vrm`) |
|---|---|---|---|
| **Player** | show and voice the character; add items to its closet as spares | ZIP, the manifest, a VRM 1.0 runtime, SQLite for the persona | no |
| **Closet-compliant** | also change what it wears | the closet protocol ([CLOSET.md §4](vrmx-a/CLOSET.md#4-what-compliance-requires)): the edit document, the fitting code, writing `avatar.vrm` | yes |
| **Editor** | also change its body, face and the other sections | everything above, and keeping what you don't understand | yes |

A companion app that only talks can read `character.sqlite` and `voice/voices.json` and never parse a model. An
app that only takes characters in, to seed its own, never has to write one.

## 2. Reading a character

A `.vrmxa` is a ZIP ([§3](vrmx-a/VRMX-A.md#3-container)). Treat it as a file from a stranger
([§3.5](vrmx-a/VRMX-A.md#35-a-bundle-is-untrusted-input)): check every entry name, check sizes before you unpack,
check each entry's SHA-256 against the manifest, open the database defensively, run nothing, fetch no link, and
escape any text you show. A file that breaks a rule is refused whole.

1. Read `vrmxa.json`, the first entry ([§4](vrmx-a/VRMX-A.md#4-manifest-vrmxajson)). `id` is the character, `fileId`
   is this file ([§4.1](vrmx-a/VRMX-A.md#41-two-identifiers)).
2. Show `avatar.vrm`: a plain VRM 1.0 of the character as last saved, with its details and permissions in its own
   `meta` ([§5.2](vrmx-a/VRMX-A.md#52-the-last-configured-character-avatarvrm),
   [§5.3](vrmx-a/VRMX-A.md#53-the-characters-details-and-origin)). The licence of every piece merged into it is in the
   glTF root's `extras.vrmxaPieces`.
3. Read the sections you use. Each has its own `version`; one newer than you know is opened without, and you say why
   ([§2 rule 4](vrmx-a/VRMX-A.md#2-rules-that-apply-to-every-section)). Never apply part of a section.
   - the persona, origin and settings: `character.sqlite` ([§12](vrmx-a/VRMX-A.md#12-the-database-charactersqlite-schema-1)), which may be absent
   - voices: `voice/voices.json` ([§9](vrmx-a/VRMX-A.md#9-voice))
   - animation sets: `animations/animations.json`; pick each slot's clip from what is worn ([§8.3](vrmx-a/VRMX-A.md#83-choosing-a-set-from-what-is-equipped))
   - the closet: `closet/closet.json` ([§7.4](vrmx-a/VRMX-A.md#74-the-closet-document-closetclosetjson))
   - eye and mouth states, which any app can show by swapping textures and holding shapes ([§6.1](vrmx-a/VRMX-A.md#61-eyes-layered-art-and-eye-states), [§6.2](vrmx-a/VRMX-A.md#62-mouth-states))
4. Check `avatar.of` against the hashes of the base, `edits.json` and `closet.json`. If they differ, `avatar.vrm` may
   not show the character as described; a closet-compliant app redraws it. `avatar.of.closet` is `null` when it was
   made without the worn items ([§4](vrmx-a/VRMX-A.md#4-manifest-vrmxajson), D32).

## 3. Reading an item

A `.vrmxw` is a small ZIP: `vrmxw.json`, then `model.glb`, fitted to Spec
([VRMX-W §3–§5](vrmx-w/VRMX-W.md#3-container)). The same untrusted-input rules apply.

- `id` is the item, kept through every edit; `revision` counts saves, from 1 ([§3](vrmx-w/VRMX-W.md#3-container)).
- `slot`, `type` and `kind` (`worn`, skinned; or `pin`, on one bone) say how it is worn ([§5.2](vrmx-w/VRMX-W.md#52-two-kinds-of-item), [§6](vrmx-w/VRMX-W.md#6-slots-and-types)).
- Match bones through `rig.humanBones`, never by node name ([§5.3](vrmx-w/VRMX-W.md#53-rules-for-worn-items)).
- A worn item's own nodes may carry `VRMC_node_constraint`, each to a humanoid bone, so that cloth hangs from a leg's turn: run the constraints before the springs ([§5.5](vrmx-w/VRMX-W.md#55-parts-that-swing), W41, for review).
- `fit` says how to move it onto a body; shoes carry `fit.lift`, which raises the wearer (0 to 0.3 m, 0 when they add none; [§7](vrmx-w/VRMX-W.md#7-fit), [§7.1](vrmx-w/VRMX-W.md#71-shoes-raise-the-body)).
- Copied into a closet, a pinned item's `attach.bone` becomes the entry's `bone` ([§12](vrmx-w/VRMX-W.md#12-transfer-into-a-character), W28).
- `states` name the ways it can be worn; the first is the default ([§8](vrmx-w/VRMX-W.md#8-attachment-and-states)).
- `meta` is who made it and what they allow, in VRM's terms ([§11](vrmx-w/VRMX-W.md#11-licence-and-origin)).
- A file is a valid item when it passes [VRMX-W §13](vrmx-w/VRMX-W.md#13-checks).

## 4. What a writer must keep

**Rule 5: keep what you don't understand** ([§2](vrmx-a/VRMX-A.md#2-rules-that-apply-to-every-section)). An app
that edits only the persona writes back the voice, the closet and every entry it doesn't know byte for byte. The
same holds for unknown keys in an item's manifest ([VRMX-W §4](vrmx-w/VRMX-W.md#4-manifest-vrmxwjson)) and its
extensions ([§10](vrmx-w/VRMX-W.md#10-what-apps-add)), and for a corrected clip's edit document
([§8.4](vrmx-a/VRMX-A.md#84-the-animations-document-animationsanimationsjson)).

Also keep:

- **Licences, never weakened** ([§2 rule 6](vrmx-a/VRMX-A.md#2-rules-that-apply-to-every-section)): the character's,
  each item's, each clip's and each voice's.
- **Closet items exactly as they arrived** ([CLOSET.md C1](vrmx-a/CLOSET.md#2-what-is-always-true-of-a-saved-bundle)). The
  character's fine-tuning of an item lives in `closet.json`, never in the item.
- **The `id`** on every save. Give a new `fileId` to another file of the same character, and a new `id` only to a clone.

## 4.1 Declaring the file types

Declare the identifiers of [VRMX-A §3.6](vrmx-a/VRMX-A.md#36-file-identity) so a file browser, a server and a
sharing sheet agree with other apps: `com.xocialize.vrmxa` and `application/vnd.xocialize.vrmxa+zip` for a packed
character, `com.xocialize.vrmxa-folder` for the open folder form, `com.xocialize.vrmxw` and
`application/vnd.xocialize.vrmxw+zip` for an item.

**For `.vrm`, use `org.vrm-consortium.vrm`**, conforming to `org.khronos.glb` and `public.data`, extension `vrm`, MIME
type `model/gltf-binary`. The format belongs to the VRM Consortium (vrm-consortium.org), not to VRMX-A, so declare it as
a type your app **imports**, never one it exports. This is the identifier VRMX-A apps use until the consortium names one
of its own; using the same one means two apps on one Mac don't make Finder see two kinds of `.vrm`. `.vrma` animations
would follow as `org.vrm-consortium.vrma`.

## 5. When to rewrite `avatar.vrm`

`avatar.vrm` is never left out of date ([CLOSET.md C6](vrmx-a/CLOSET.md#2-what-is-always-true-of-a-saved-bundle)). Rewrite it,
with `avatar.of`, whenever the base, the edits, the hair or what is worn changes: putting an item on or taking it off,
changing a worn item's state, applying an outfit, fine-tuning a worn item, changing hair
([CLOSET.md §3](vrmx-a/CLOSET.md#3-who-may-do-what)). Those take an app that implements the fitting code. Adding a spare,
editing outfits or fine-tuning a spare doesn't change the look: write the new `closet.json` hash into `avatar.of` and
keep `avatar.vrm`.

An app that edits the body but can't fit writes `avatar.vrm` without the worn items and sets `avatar.of.closet` to
`null` ([§5.2](vrmx-a/VRMX-A.md#52-the-last-configured-character-avatarvrm)). A tool that can't render keeps the old
thumbnail.

## 6. What the format leaves to you

The format states things and carries them. These are yours to handle, and to tell your users about
([OPEN-ISSUES §5](OPEN-ISSUES.md#5-notes-for-the-reference-apps)):

| | What to do |
|---|---|
| **R1. A changed base** | When a bundle or an item names another Spec than yours, bring it across and correct for it. Fine-tuning made on the old base will probably need revisiting: offer that ([§5.1](vrmx-a/VRMX-A.md#51-spec-base), D21). |
| **R2. Key your data by user and character together** | Two people can hold copies of one character with the same `id`. Keyed by `id` alone, their data would mix ([§4.1](vrmx-a/VRMX-A.md#41-two-identifiers)). |
| **R3. Memory is yours** | What a character remembers never goes in a bundle: not in `persona.extensions`, not in `setting` ([§11](vrmx-a/VRMX-A.md#11-memory)). Store it yourself, and protect it as its sensitivity calls for: a companion more than a game. |
| **R4. Honour licences and consent** | For characters, items, clips and voices: leave a voice out of a shared copy when it may not be passed on, and don't clone a real person's voice without their recorded consent ([§5.3](vrmx-a/VRMX-A.md#53-the-characters-details-and-origin), [§9.3](vrmx-a/VRMX-A.md#93-licence-and-consent)). When a piece is put on, tighten the character's permissions to what it allows and tell the person first; never loosen them on your own (D35). |
| **R5. One file per character at a time** | Load one bundle per `id`. Copies don't merge: say so when a second copy of a character already loaded comes in ([§4.1](vrmx-a/VRMX-A.md#41-two-identifiers)). |
| **R6. A swap doesn't restore** | Putting a top back on after a dress leaves the character without trousers. Offer to put them back ([CLOSET.md §7](vrmx-a/CLOSET.md#7-checked)). |

## 7. Voices

A voice is one or more reference clips with exact transcripts (a `preset` voice, a model's built-in speaker, may have
none); each clip's record has its `file`, `sha256` and `transcript` ([§9.2](vrmx-a/VRMX-A.md#92-the-voices-document-voicevoicesjson), D36). The clip is WAV, 16-bit PCM, mono, at the clip's own rate (24 kHz
or more, never upsampled), 3 to 20 s ([§9.1](vrmx-a/VRMX-A.md#91-the-reference-clip-format), D8). That format is
made for six engines: IndexTTS 2.5, Gepard, Qwen3-TTS, VoxCPM2, AuK and ZONOS3-Mini. Each resamples and trims the clip
itself. Speaker embeddings and other per-engine data don't go in the bundle: cache them yourself, keyed by the
clip's hash and the engine ([§9](vrmx-a/VRMX-A.md#9-voice)).

Check `realPerson`, `consent` and `meta` before you clone ([§9.3](vrmx-a/VRMX-A.md#93-licence-and-consent)).
`madeWith` lists the models that designed a voice and their terms; show any `notice` or `attribution` it asks for
([§9.2](vrmx-a/VRMX-A.md#92-the-voices-document-voicevoicesjson)).

## 8. Checking your work

Everything here runs with Node 20 or later, from `tools/check` (`npm ci` there first). It needs no reference app.

**Schemas** ([`schemas/`](schemas/)). JSON Schema 2020-12, one per manifest and section document. Any 2020-12
validator can use them. Each node may say which rule it checks (`x-rule`), where the drafts state it (`x-section`), and
how a breach is reported (`x-severity`: absent means it is an error; `warning` and `info` mark what a reader is told to
accept and report, such as an edit value it clamps).

**The checker.** It checks a file against the container rules, the schemas, the cross-references between documents
(such as the closet's invariants), and an item's model ([VRMX-W §13](vrmx-w/VRMX-W.md#13-checks)). It doesn't open
`character.sqlite`.

```
node tools/check/vrmxa-spec.mjs validate my-character.vrmxa my-item.vrmxw
```

**Fixtures** ([`fixtures/`](fixtures/)). These are real files to build against: a minimal and a full character, an
item of each kind, and one invalid file for each rule a checker must enforce. Open the valid ones; your reader should
refuse every invalid one. [`fixtures/README.md`](fixtures/README.md) lists what each file covers.

```
node tools/check/vrmxa-spec.mjs fixtures
```

**The conformance kit** ([`conformance/`](conformance/)). Each case gives you inputs and an operation, and says what
to write: apply an edit document, the closet operations, Spec-fit on four bodies, write `avatar.vrm`, ground a clip,
the licence rules, a shared copy, the memory rule. Run your app on each case, put each output in a folder named after
the case, and compare it with the reference library's results. Tolerances apply where geometry is involved.

```
node tools/check/vrmxa-spec.mjs conformance path/to/your-output
```

A case your app doesn't do is reported as not run. To begin with, an app is closet-compliant when its results match
the reference implementation's ([CLOSET.md §4](vrmx-a/CLOSET.md#4-what-compliance-requires)).
