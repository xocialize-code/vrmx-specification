# Scene fixtures (VRMX-S)

Test files for VRMX-S 0.2 ([`vrmx-s/VRMX-S.md`](../vrmx-s/VRMX-S.md)): scenes in both forms, and files a reader must
refuse, each breaking one rule of [VRMX-S §12](../vrmx-s/VRMX-S.md#12-checks).
[`expected.json`](expected.json) says, for every file, what it is, the sections it covers, and what a checker reports.
It has the same form as [`fixtures/expected.json`](../fixtures/expected.json).

| File | What |
|---|---|
| `scenes/small-room.vrmxs` | a container: walls, two stools from one file, a locked door, a switch that opens it, a sword to take, light, sky and an entrance |
| `scenes/two-pairs.vrmxs` | a container with a scene placed twice in it, once with an override |
| `scenes/project.vrmxs` | the project form: a JSON document with paths into its project, a node type nobody knows, and a place overhead |
| `invalid/` | 23 files. Their names say what is wrong; `expected.json` has the rule |

**What stands in them** are the items of [`fixtures-vrmxi/`](../fixtures-vrmxi/), byte for byte, and the model of its plain
prop as the walls. Nothing is third-party art.

**Repeatable.** Ids and times are fixed, ZIP timestamps are zeroed and every entry is stored, so running
[`tools/make-vrmxs-fixtures/make.mjs`](../tools/make-vrmxs-fixtures/make.mjs) again gives the same bytes. Change the
script, never the files.

**Size.** About 1 MB in all, kept in Git LFS.

**Licence.** The models are under the VRM Public License 1.0, as the other fixtures are; `expected.json` and this README
are under CC-BY-4.0 ([`LICENSE.md`](../LICENSE.md)).

```
node tools/make-vrmxs-fixtures/make.mjs --check                        # the files are what the script makes
node tools/check/vrmxa-spec.mjs fixtures --dir fixtures-vrmxs          # the checker says what expected.json says
```
