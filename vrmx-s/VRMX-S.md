# VRMX-S — outline

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in
[VRMX.md](../VRMX.md).

**Status:** not drafted (2026-12-02). This is an outline of what the scene format is for, taken from the VRMX Studio
product notes. Nothing here is decided; the draft will be written as VRMX Studio's scene editor and the engine
need it.

## What it is for

A `.vrmxs` extends a three.js scene with the context apps and games need to use it. A saloon or a guild hall would
carry the scene's name, audio for its ambient sound, and the other data that lets a game run on its own rules
without building the scene itself. It is a building block: the starting point for a game or an app.

VRMX Studio's scene editor makes them: placing items, adding particles and scene animations.

## What it will need to settle

These come from the other drafts, which already point at the scene format:

| | Question | Raised by |
|---|---|---|
| **S1** | How a scene places VRMX-I items, VRMX-W items with a world form, and VRMX-A characters: by embedding the file, or by `id` and hash with the file beside it | [VRMX.md §1](../VRMX.md#1-the-formats); [VRMX-W §5.6](../vrmx-w/VRMX-W.md#56-the-world-form-worldglb) |
| **S2** | Whether an item instance may be scaled, and what happens to its joints, motors and seat points | [VRMX-I §16](../vrmx-i/VRMX-I.md#16-open-questions) Q9 (proposed: uniform scale only) |
| **S3** | How a scene wires items to each other (a switch to a door) and where sounds live | VRMX-I §1, Q4 |
| **S4** | Spawn points and what a scene says about where characters enter | [VRMX-I §8.3](../vrmx-i/VRMX-I.md#83-spawn-points-spawn) |
| **S5** | Ambient audio, lighting and environment, and which of them are glTF's own and which the scene's | the product notes |
| **S6** | File identity: MIME type and type identifier, as the other formats have | [VRMX.md](../VRMX.md) F3 |
