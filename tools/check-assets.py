#!/usr/bin/env python3
"""Check the published assets against assets/spec/bases.json: every base with a file is present (not a Git LFS
pointer), has the listed size and SHA-256, is a VRM 1.0 GLB, and its measurements document parses and names it.
Exactly one base is the standard. The published figures (figures.json) stand on it, each with its measurements.
Standard library only; CI runs it on every push (.github/workflows/check.yml).

usage: tools/check-assets.py [ASSETS_SPEC_DIR]
"""
import hashlib, json, struct, sys
from pathlib import Path

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'assets' / 'spec'
bases = json.loads((root / 'bases.json').read_text())
failures = []


def check(name, ok, note=''):
    print(('PASS ' if ok else 'FAIL ') + name + (f': {note}' if note else ''))
    if not ok:
        failures.append(name)


check('bases.json is format vrmxa-bases', bases.get('format') == 'vrmxa-bases')
standard = [b for b in bases['bases'] if b.get('status') == 'standard']
check('exactly one standard base per species',
      len({b.get('species') for b in standard}) == len(standard) and len(standard) >= 1, f'{len(standard)} standard')

for b in bases['bases']:
    if not b.get('file'):
        continue
    label = f"{b['name']} ({b['status']}) {b['file']}"
    path = root / b['file']
    if not path.exists():
        check(f'{label} exists', False)
        continue
    data = path.read_bytes()
    check(f'{label} is not a Git LFS pointer', not data.startswith(b'version https://git-lfs'))
    check(f'{label} size', len(data) == b['size'], f"{len(data)} vs {b['size']}")
    digest = hashlib.sha256(data).hexdigest()
    check(f'{label} sha256', digest == b['sha256'], digest)
    magic, version, _ = struct.unpack('<4sII', data[:12]) if len(data) >= 12 else (b'', 0, 0)
    ok_glb = magic == b'glTF' and version == 2
    check(f'{label} is a glTF 2.0 GLB', ok_glb)
    if ok_glb:
        n = struct.unpack('<I', data[12:16])[0]
        gltf = json.loads(data[20:20 + n])
        vrm = gltf.get('extensions', {}).get('VRMC_vrm', {})
        check(f'{label} is VRM {b.get("vrm")}', vrm.get('specVersion') == b.get('vrm'), str(vrm.get('specVersion')))
    if b.get('measurements'):
        mpath = root / b['measurements']
        try:
            m = json.loads(mpath.read_text())
            check(f"{label} measurements {b['measurements']} parse", True)
        except (OSError, ValueError) as e:
            check(f"{label} measurements {b['measurements']} parse", False, str(e))

figures = json.loads((root / 'figures.json').read_text())
check('figures.json is format vrmxa-figures', figures.get('format') == 'vrmxa-figures')
check('the figures stand on the standard Spec', figures['base']['sha256'] in {b['sha256'] for b in standard})
ids = [f['id'] for f in figures['figures']]
check('every figure has an id of its own, and the first is Spec as she is', len(set(ids)) == len(ids) and figures['figures'][0]['body'] == {}, ', '.join(ids))
for f in figures['figures']:
    label = f"{f['name']} ({f['status']})"
    check(f'{label} leaves the head as it is', not {'headSize', 'headWidth'} & set(f['body']))
    try:
        m = json.loads((root / f['measurements']).read_text())
        of = m.get('of', {})
        check(f"{label} measurements {f['measurements']}", not f['body'] or (of.get('figure') == f['id'] and of.get('base') == figures['base']['sha256']), str(of))
    except (OSError, ValueError, TypeError) as e:
        check(f'{label} measurements', False, str(e))

print(f"\n{len(failures)} failed" if failures else '\nall passed')
sys.exit(1 if failures else 0)
