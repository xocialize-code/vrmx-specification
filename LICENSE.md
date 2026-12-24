# Licences

Copyright © 2026 Xocialize LLC.

## Specification text

The specification text in this repository is licensed under the **Creative Commons Attribution 4.0
International** licence (CC-BY-4.0): <https://creativecommons.org/licenses/by/4.0/legalcode>.

That covers every Markdown document in this repository (the family README and `VRMX.md`, the drafts under `vrmx-a/`, `vrmx-w/`, `vrmx-i/`, `vrmx-s/` and `shared/`, `OPEN-ISSUES.md`, `DEVELOPERS.md` and the READMEs under `assets/`, `schemas/`, `fixtures/`, `fixtures-vrmxi/`, `fixtures-vrmxs/` and `conformance/`), the JSON and SQL examples
inside them, the data files `assets/spec/bases.json` and `assets/spec/spec.measurements.json`, the JSON Schemas
in `schemas/`, `fixtures/expected.json`, `fixtures-vrmxi/expected.json`, `fixtures-vrmxs/expected.json`, and the conformance kit's JSON under `conformance/`.

You may copy, share and adapt it, including commercially, as long as you give credit, link to the
licence and say if you changed it.

## The base model

`assets/spec/spec.vrm` is licensed under the **VRM Public License 1.0**:
<https://vrm.dev/licenses/1.0/>. Its permissions are stated in the model's own `meta` and listed in
[`assets/spec/README.md`](assets/spec/README.md).

## The checker

The code in `tools/check/`, `tools/make-vrmxi-fixtures/` and `tools/make-vrmxs-fixtures/` is licensed under the **MIT License**:

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
> documentation files (the "Software"), to deal in the Software without restriction, including without limitation
> the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
> permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of
> the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
> WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
> COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
> OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Its dependency, `@cfworker/json-schema`, is under its own MIT licence.

## The test files

The models inside the fixtures (`fixtures/**/*.vrmxa` and `fixtures/**/*.vrmxw`) are made from Spec and are licensed under the **VRM Public License 1.0**, as Spec is. Each one's
permissions are stated in its own `meta`. They hold no third-party art and no real person's voice.

The items in `fixtures-vrmxi/` (`*.vrmxi`, `*.vrmxw`) are simple shapes made by `tools/make-vrmxi-fixtures/make.mjs`,
and the `.vrmxw` ones are `fixtures/items/states-pinned.vrmxw` with a world form added. They are under the **VRM Public License 1.0** too, and each one's
permissions are stated in its own `meta`. The scenes in `fixtures-vrmxs/` (`*.vrmxs`) are made of these by `tools/make-vrmxs-fixtures/make.mjs`, and
under the same licence.

Decided 2026-11-18 (SPEC-QUESTIONS #85).

