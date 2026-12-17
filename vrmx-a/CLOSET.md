# The closet protocol

**Part of:** the VRMX family of specifications ([README](../README.md)). Rules shared by every format are listed in [VRMX.md](../VRMX.md). Brought over from the VRMXA specification at commit `bde6964` on 2026-12-02 with the formats renamed in prose; the normative text is unchanged.

**Status:** draft 0.12 (2026-12-17). 0.12: underwear and swimwear in the slot `inner`, a top and a bottom worn together, under everything (C4, §5.2; VRMX-A §7.2, D51a to D51f, accepted by the operator 2026-12-17). 0.11: a `onepiece` is worn under a top of a higher layer (C4, §5.2; VRMX-A §7.2, D50a to D50d, accepted by the operator 2026-12-14). 0.10: two tops are worn together when their `layer` differs, the higher over (C4, §5.2; VRMX-A §7.2, D49a to D49e, accepted by the operator 2026-12-14). 0.9: legwear is worn under a skirt or a dress and not with trousers (C4, §5.2; VRMX-A §7.2, D48a to D48e, accepted by the operator 2026-12-12). 0.8: Revised after the first use cases; C6's one exception added (VRMX-A D32); details settled from building the closet (§4, §5.1, §5.11). 0.7: an outfit holds clothes only (§5.5, §5.12; VRMX-A D47, decided by the operator; how it is written is D47a to D47e, proposed for review). 0.8: D47a to D47e are accepted by the operator as written; nothing in the protocol changes.
**Builds on:** `vrmx-a/VRMX-A.md` §7 (the closet in a character), `vrmx-w/VRMX-W.md` (items),
`FITTING.md` (the fitting code) and `EDITS.md` (the body).

The closet protocol is the set of rules for changing what a character has and what it wears. Its
central rule (decided 2026-11-14, closing open issue G1):

> **Any app may read a closet and add to it. Changing what a character wears takes an app that
> implements the fitting code.**

An app that does is **closet-compliant**. An app that isn't shows the character as it was saved.

**This includes game engines, which is not typical of them.** An item a character finds and
equips in a game is fitted like any other closet item. It becomes part of the character's closet
and travels with the character from then on. A game that can't fit can still add the item to the
closet as a spare (§5.1); it can't put it on.

---

## 1. Terms

| Term | Meaning |
|---|---|
| **Closet** | the items a character has: the `closet/` section of its `.vrmxa`, described by `closet/closet.json` |
| **Item** | one `.vrmxw` file. In a closet it is exactly the file that arrived |
| **Spare** | an item in the closet that the character doesn't have on |
| **Worn** | the items the character has on now, each in one of its states (`worn` in `closet.json`) |
| **Outfit** | a preset: a named group of items, with the state each is in, saved so the whole group can be put on in one step. Applying one doesn't tie the character to it |
| **State** | which of an item's states it is in: recorded for each worn item, and for each item in an outfit (VRMX-W §8) |
| **Fine-tuning** | the character's optional settings for how one item sits on its body (VRMX-A §7.5) |
| **Fitted shape** | an item's shape on this body, optionally stored as offsets from the item's model (VRMX-A §7.5) |
| **Saved look** | the hair, what is worn, each worn item's state and each worn item's fine-tuning, as recorded in `closet.json`. `avatar.vrm` is its picture. Outfits are not part of it |
| **Closet-compliant app** | an app that implements §4 |

## 2. What is always true of a saved bundle

A bundle at rest satisfies all of these. Every operation in §5 keeps them.

| | Invariant |
|---|---|
| **C1** | Every closet item is a valid `.vrmxw` (VRMX-W §13), byte for byte as it was added or last updated (§5.11). Wearing and fitting never change it. |
| **C2** | Every item names the bundle's base, and so is of the character's species. |
| **C3** | `closet.json` lists exactly the item files present, each once, by `id`. |
| **C4** | What is worn, and every outfit, lists only items in the closet and obeys the slot rules (VRMX-A §7.2): one item per slot except `accessory`, and in `tops` one per `layer` (D49a); a `onepiece` with no `bottoms` and no top of layer 0 (a top of a higher layer is worn over it, D50a); an item in `legwear` with no item of type `pants`; in `inner`, one item, or an `innerTop` with an `innerBottom` (D51b). |
| **C5** | Every state recorded, for a worn item or in an outfit, is one the item has. If `worn` names an outfit, the outfit exists. |
| **C6** | **`avatar.vrm` shows the saved look.** It is never left out of date, except that one made without the worn items says so: `avatar.of.closet` is `null` (VRMX-A §5.2, D32). |
| **C7** | Every animation clip and set marked as brought by an item belongs to an item in the closet. |
| **C8** | A stored fitted shape may be out of date, and says what it was made from. Nothing depends on it being current. |

C6 is what the central rule protects. Only a closet-compliant app can change the saved look,
because only it can redraw `avatar.vrm`. An app that edits the body without the fitting code can't
redraw the worn items on the new body: it writes `avatar.vrm` without them and marks it, and the next
closet-compliant app redraws it.

## 3. Who may do what

| Operation | Changes the saved look | Any app | Closet-compliant app |
|---|---|---|---|
| Read the closet, outfits and fine-tuning | no | yes | yes |
| Add an item (§5.1) | no | yes | yes |
| Remove a spare (§5.8) | no | yes | yes |
| Copy an item out (§5.9) | no | yes | yes |
| Make, rename, change or delete an outfit (§5.12) | no | yes | yes |
| Save what is worn as an outfit (§5.12) | no | yes | yes |
| Fine-tune an item that isn't worn | no | yes | yes |
| Update a spare to a newer revision of itself (§5.11) | no | yes | yes |
| **Put an item on** (§5.2) | **yes** | no | yes |
| **Take an item off** (§5.3) | **yes** | no | yes |
| **Change a worn item's state** (§5.4) | **yes** | no | yes |
| **Apply an outfit** (§5.5) | **yes** | no | yes |
| **Fine-tune a worn item** (§5.6) | **yes** | no | yes |
| **Change hair** (§5.7) | **yes** | no | yes |
| **Update a worn item to a newer revision** (§5.11) | **yes** | no | yes |
| Store a fitted shape (§5.10) | no | no | yes |

## 4. What compliance requires

A closet-compliant app can do all of the following. To begin with, the yardstick is the browser
reference implementation (VRMX-A §13.1): an app complies when its results match it, and the
reference checks (FITTING.md §8; VRMX-W §13). Automated validation tools may follow.

| | Requirement | Defined in |
|---|---|---|
| 1 | Hold the bundle's base, Spec, by its SHA-256 | VRMX-A §5.1 |
| 2 | Build the body: apply the edit document to Spec | EDITS.md |
| 3 | Measure the body | FITTING.md §4 |
| 4 | Fit an item by each method: `spec-fit`, `bones`, `head`, `pin` | VRMX-W §7; FITTING.md §5 |
| 5 | Apply the character's fine-tuning after the fit | VRMX-A §7.5 |
| 6 | Apply an item's state: placement, shown meshes, morph targets | VRMX-W §8 |
| 7 | Fit in layer order, inner items first, each clearing the one beneath | FITTING.md §5.5 |
| 8 | Raise the figure by the lift of the shoes it wears | VRMX-W §7.1 |
| 9 | Carry each item's licence details into `avatar.vrm` (in `extras.vrmxaPieces`, VRMX-A §5.2), never dropping or weakening them. Whether to refuse an item on its terms is the app's own decision | VRMX-W §11; VRMX-A §5.3 |
| 10 | Write `avatar.vrm`: the body, hair and worn items merged, their springs and colliders with them | VRMX-A §5.2 |
| 11 | Update `closet.json`, `avatar.of`, the thumbnail and the bundle's `revision` together | VRMX-A §4, §7.4 |
| 12 | Keep what it doesn't understand | VRMX-A §2, rule 5 |

Until Spec-fit is complete (FITTING.md §10 lists step 1 of 5 as built), an app fits by `bones`
where `spec-fit` is asked for, and records that in the item's fine-tuning as `"method": "bones"`.

## 5. Operations

Every operation is all or nothing. If a step fails (the base doesn't match, the fit can't be
made, the app declines an item on its licence), the bundle is left as it was.

### 5.1 Add an item — any app

1. Check the item is a valid `.vrmxw` (VRMX-W §13). A bare model is packed as a `.vrmxw` first
   (VRMX-W §14); a closet never holds anything else.
2. Keep its licence details with it (VRMX-W §11). The format states them; whether to decline an
   item on its terms is the app's decision.
3. Check that its base is the character's. If it isn't, it has to be moved to that base first
   (FITTING.md §7), which takes a closet-compliant app.
4. Copy the file into `closet/items/` unchanged and add its entry to `closet.json`.
5. Copy the clips and sets it brings into the character's animations, marked as from this item
   (VRMX-W §9). If the character had no sets of its own, it now has sets and no default set; that is
   allowed until it makes one (VRMX-A §8.2).

The item is a spare. The saved look hasn't changed.

### 5.2 Put an item on — closet-compliant

1. Take off whatever its slot rules replace: the item already in its slot (for a top, the worn top of the same
   `layer` only, D49d); `bottoms` and the tops of layer 0 for
   a `onepiece` (a top of a higher layer stays on over it, D50c); a `onepiece` for a top of layer 0 or `bottoms`; an item of type `pants` for an item in `legwear`,
   and an item in `legwear` for an item of type `pants` (VRMX-A §7.2). Legwear stays on under a skirt and
   under a `onepiece`. In `inner`, an `innerTop` takes off the worn `innerTop` only and an `innerBottom` the worn
   `innerBottom` only; any other item there takes off everything in `inner`, and is taken off by whatever is put on
   there (D51b). An item put on in another slot takes nothing off `inner`, nor the other way (D51e).
2. Add it to what is worn, in its default state.
3. Fit it to the body (§4), in layer order with the other worn items. A current stored fitted shape
   may be used in place of fitting again.
4. Rewrite `avatar.vrm`, the thumbnail and `avatar.of`.

Its tags now count toward the equipped state, so the animation sets that require them become
active (VRMX-A §8.3).

### 5.3 Take an item off — closet-compliant

1. Remove it from what is worn.
2. Fit again any worn item that was clearing it (an outer layer over it).
3. If it was the shoes, the figure comes down by their lift.
4. Rewrite `avatar.vrm`, the thumbnail and `avatar.of`.

### 5.4 Change a worn item's state — closet-compliant

1. Record the state in what is worn.
2. Apply it: placement for a pinned item; shown meshes and morph targets for either kind.
3. Rewrite `avatar.vrm`, the thumbnail and `avatar.of`.

### 5.5 Apply an outfit — closet-compliant

An outfit is a shortcut for a quick change. It holds clothes: not the hair, and not an item that
goes with a hair (VRMX-A §7.3, D47).

1. Take off the clothes that are worn and put on the outfit's items, each in the state the outfit
   records. What is worn with the hair stays on, in the state it has. An item the outfit lists that
   goes with a hair (an outfit written before D47) is not put on, and a state recorded for it is not
   used.
   An item that goes with a hair is an accessory, so the slot rules (C4) never set it against the
   outfit's items. An app that meets one in a slot the outfit fills takes it off: the outfit's
   clothes win.
2. Record the outfit's `id` in `worn.outfit`, as a hint of where the look came from.
3. Fit every item, in layer order.
4. Rewrite `avatar.vrm`, the thumbnail and `avatar.of`.

The character is not tied to the outfit. Items can be put on and taken off afterwards (§5.2, §5.3),
by a person or an engine. That changes what is worn and leaves the outfit as it was.

### 5.6 Fine-tune a worn item — closet-compliant

1. Write the item's `fitting` in `closet.json`.
2. Fit it again, and any worn item layered over it.
3. Rewrite `avatar.vrm`, the thumbnail and `avatar.of`.

Fine-tuning a spare is step 1 only, and any app may do it.

### 5.7 Change hair — closet-compliant

As putting an item on, with `hair` in `closet.json` in place of what is worn (VRMX-A §6). Applying
an outfit doesn't change the hair.

### 5.8 Remove an item from the closet — any app, if it is a spare

1. If it is worn, take it off first (§5.3), which takes a closet-compliant app.
2. Take it out of every outfit.
3. Delete the animation sets it brought, then any clip it brought that no remaining set uses. A
   set the user has edited is the character's own and stays.
4. Delete its `closet.json` entry (its fine-tuning goes with the entry), its stored fitted shape,
   its thumbnail and its file.

### 5.9 Copy an item out — any app

Copy the file. It was never changed in the closet, so it leaves exactly as it arrived. The
fine-tuning stays behind with the character.

### 5.10 Store a fitted shape — closet-compliant

Fit an item to the body, worn or spare, and store the result as offsets (VRMX-A §7.5). This
changes nothing about the saved look. It saves fitting the item again, and is to be revisited
once apps are in development and its usefulness is known.

### 5.11 Update an item — any app, if it is a spare

An item can be changed and stay the same item: recoloured, say (VRMX-W §3). Its `id` is the same,
its `revision` higher.

1. Check the new file is a valid `.vrmxw` with the same `id` and the character's base.
2. Replace the file and refresh the item's entry in `closet.json`. Its fine-tuning is kept. A
   stored fitted shape is now out of date. A state the new revision no longer has falls back to the
   item's default state, in what is worn and in every outfit that records it, so C5 holds; the app
   tells the person which outfits changed.
3. If the item is worn, fit it again and rewrite `avatar.vrm`, the thumbnail and `avatar.of`. This
   takes a closet-compliant app.

The earlier version is gone from this closet. A character that wants a red bag and a black bag has
two items.

### 5.12 Make, change and save outfits — any app

Outfits are presets, so none of this changes the saved look:

- **Save what is worn as an outfit:** copy the clothes worn and their states into a new outfit, or
  over an existing one. What is worn with the hair is not copied (VRMX-A §7.3, D47).
- **Make or change an outfit** by listing items and states directly. It must obey the slot rules.
  An item that goes with a hair is left out of it, and the app says so.
- **Rename or delete an outfit.** Deleting the one named in `worn.outfit` clears that hint and
  leaves what is worn alone.

## 6. Copies, clones and games

| | |
|---|---|
| **One file per character at a time** | An app loads one bundle per character `id` and works on that copy (VRMX-A §4.1). |
| **Copies don't merge** | Each copy's closet holds only what that copy contains. An item picked up in one copy isn't in another. Bringing two closets together is done by hand in an editor: copy the items out of one (§5.9) and add them to the other (§5.1). |
| **Clones** | A game may clone a character, giving it a new `id`, and dress the clone differently, for the characters a user doesn't play. The clone's closet is its own from then on. |
| **What a game adds to an item** | What an item can do in a game does not go into the closet or the item. It is the game's own data, linked by the item's `id` (VRMX-W §10). |
| **A game that can't fit** | adds found items to the closet as spares and shows the character as saved. Putting them on waits for a closet-compliant app. |

## 7. Checked

I ran the operations of §5 as a simulation against the invariants of §2: an app without the
fitting code and one with it, on a closet of a top, trousers, a dress, shoes and a sword, over 32
steps.

- After every step, C1 and C3 to C7 held. (C2, the base check, was not part of the simulation.)
- The 12 operations done by the app without the fitting code all left the saved look unchanged.
  They included saving what was worn as an outfit, making, changing and deleting outfits.
- The 7 attempts by that app to change the saved look were all refused: putting on, taking off,
  applying an outfit, changing a state, fine-tuning a worn item, updating a worn item and removing
  a worn item.
- **An outfit is a shortcut, not a lock.** After the "Evening" outfit was applied, a sword was put
  on. What was worn changed and the outfit did not.
- Applying an outfit that records the sword as stowed put the sword on stowed.
- Putting on the dress took off the top and trousers. Putting the top back on took off the dress,
  and left the character without trousers: the protocol doesn't put back what a swap removed.
- Removing the sword was refused while it was worn and allowed once it had been taken off. It left
  the outfits that listed it, and its animation set went with it.
- Deleting the outfit last applied left what was worn alone.
- Updating a spare to a recoloured revision was allowed to either app. Updating the worn top took
  the app with the fitting code, and the top kept its fine-tuning.
- Copying the sword out left the bundle untouched.

The simulation checks the rules against each other. It does not fit anything: the fitting code is
the part still to be built.

## 8. Still to settle

| | |
|---|---|
| **Compliance tests** | A set of bundles and items with expected results, so an app can prove §4 against the browser reference implementation (open issues P1 and P2). |
| **Until Spec-fit exists** | §4 lets an app fall back to `bones`. Whether two apps' fallbacks must agree is open. |
| **Outfit pictures** | Each outfit has a `thumbnail`; whether a closet-compliant app must draw one for each outfit. |
