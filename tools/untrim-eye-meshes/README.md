# untrim-eye-meshes

Gives Spec VRoid's full eye meshes. Used once, on 2026-11-16, to make the third Spec
(`assets/spec/README.md`, "The eye meshes").

| File | What it does |
|---|---|
| `build.py` | Checks that Spec's face and a second export's face are the same, then writes Spec with the full iris, highlight, brow and eyeline meshes and an eyelash mesh. Existing vertices keep their index and data. |
| `verify.py` | Compares the result with the Spec it came from, without using `build.py`: what is byte-identical, what was appended, which blend shapes changed. |
| `face-shots.mjs` | Pictures of a VRM's face in headless Chrome with three-vrm: rest, expressions, and a test pattern on the eye meshes. |

## Inputs

1. **The Spec to change.** For the third Spec this was the second, SHA-256 `d8c29d44…4519` (in this
   repository's history).
2. **An export of the same face with nothing trimmed.** In VRoid Studio: Create New, the feminine
   base, change nothing; Export as VRM; under Reduce Polygons turn **Delete Transparent Meshes**
   off; VRM 1.0. The one used is kept as `reference/EyeMeshSource.vrm` (VRoid Studio 2.16.0), which
   git ignores.

## Run

Python 3 with numpy and scipy (Pillow for the picture sheets).

```bash
python3 build.py OLD_SPEC.vrm EyeMeshSource.vrm NEW_SPEC.vrm --report report.json
```

```bash
python3 verify.py OLD_SPEC.vrm NEW_SPEC.vrm
```

`build.py` stops if any face part differs between the two inputs. `--keep-empty-joy` leaves
`Fcl_EYE_Joy` as VRoid Studio 2.13.0 wrote it (empty); the default takes the working shape.
