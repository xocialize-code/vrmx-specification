# The conformance kit

Run your app's output through this and compare it with the reference library's ([CLOSET.md §4](../vrmx-a/CLOSET.md#4-what-compliance-requires),
"Compliance tests"; VRMXA Avatar Studio PRD REF-2). To begin with, the reference implementation is the yardstick: an
app is closet-compliant when its results match it.

1. Read [`cases.json`](cases.json). Each case gives its inputs (paths in this repository; `file#entry` is one entry of
   a bundle), the operation to do, and the files to write. `node tools/check/vrmxa-spec.mjs kit` checks the kit is well
   formed.
2. Run your app on each case you support. Write each case's files into `<your-output>/<case id>/`.
3. Compare:

   ```
   node tools/check/vrmxa-spec.mjs conformance <your-output>
   ```

   Each case is reported as passing or failing, check by check, or as not run when there is no folder for it.

| Case | What it covers | Compared |
|---|---|---|
| `reader-verdicts` | a reader opens the valid fixtures and refuses the invalid ones (VRMX-A §3.5, VRMX-W §13) | each verdict |
| `edits-apply` | the edit document applied to Spec (EDITS.md) | bones 0.5 mm, sampled vertices of Spec's face and body 1 mm |
| `measure` | the edited body measured (FITTING §4) | lengths and girths 1 mm, joints 0.5 mm |
| `closet-operations` | eight closet operations in order, one of them refused (CLOSET.md §5, C1–C8) | what is worn, states, hair, items, outfits, `avatar.of`, the refusal |
| `avatar-write` | `avatar.vrm` for the saved look: fitted garments, the sword's state, the boots' lift, licences carried (VRMX-A §5.2) | meta and pieces exactly, bones 0.5 mm, extent 2 mm |
| `specfit` | a top and trousers Spec-fitted onto four bodies (FITTING §5, §8) | on Spec 1e-6 m; elsewhere 2 mm, RMS 0.5 mm |
| `licence-questions` | what to ask before wearing a restricted piece (the reference app's practice, PRD HON-1) | the terms and the tightening |
| `licence-tighten` | a piece put on tightens the character's permissions (VRMX-A §5.3, D35) | the permissions and pieces in `avatar.vrm` |
| `share-copy` | a copy and a VRM to share leave out what may not be passed on (VRMX-A §4.1, §9.3) | same `id`, new `fileId`, voices, closet, pieces |
| `clip-ground` | a clip set on the floor for a figure in 2 cm boots (VRMX-A §8.1, §8.4) | the hips' track 2 mm at 30 fps, `groundedFor`, `derivedFrom` |
| `memory-rule` | a card carrying chats and app-side fields brought in; nothing remembered reaches the bundle (VRMX-A §11) | planted strings absent, the core persona kept |

[`expected/`](expected/) holds, for each case, the reference library's summary of its own output, made the same way the
runner summarises yours. The reference library's `scripts/make-conformance.mjs` writes it, and the library's tests
check that it passes its own kit.

The reference app's command-line tool runs the same comparison and then also opens every bundle and item you wrote with
the reference library's checker (`vrmxa conformance <your-output>`). `vrmxa conformance run <dir>` writes the
reference's own output, for comparing file by file.
