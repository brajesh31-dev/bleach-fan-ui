# Archive Curator: DOM, state and data contract

[Component](../README.md) · [Implementation](../archive-curator.js) · [Interaction test](../tests/interaction.cjs)

## State model

Five reader indices 0–4 represent Ichigo, Rukia, Uryu, Orihime and Renji. The five desk slots initially contain null. The renderer maps indices to names and uses the matching crop from the portrait strip. Moving a reader already assigned swaps the prior and target seat contents; selecting an unassigned reader for an occupied desk replaces its former occupant. The selected reader and the checked flag are independent of the desk array. Undo retains snapshots of assignments, not the selected-reader control.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#desk` | Desk / select | 0; choices: Moonlit ink (`0`), School records (`1`), Festival lanterns (`2`), Garden folios (`3`), Paper geometry (`4`) |
| `#assign` | Assign reader / button | — |
| `#check` | Check clues / button | — |
| `#undo` | Undo assignment / button | —; initially disabled |
| `#reset` | Reset puzzle / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#readers` — div
- `#desks` — div
- `#clues` — div
- `#status` — p, role=`status`

A repeated assignment to the same desk makes no new history entry and shows Reader already at this desk. Correctness feedback becomes pending after an assignment or undo. The uniqueness invariant is the number of distinct non-null reader indices, not the number of clicks. There is no export or persistent progress.

## Observable contract

Initial fixture summary: `0/5 ASSIGNED`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1/5 ASSIGNED`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
