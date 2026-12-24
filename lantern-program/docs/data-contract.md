# Lantern Program: DOM, state and data contract

[Component](../README.md) · [Implementation](../lantern-program.js) · [Interaction test](../tests/interaction.cjs)

## State model

The source holds a four-element activity array. Placement removes the chosen activity and inserts it at the requested zero-based position. Display times are computed from the final index as 18:00 through 21:00. This is a stable move (intervening activities shift), not a literal two-way swap. No activity is duplicated by the operation.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#activity` | Activity / select | Paper exhibition; choices: Paper exhibition (`Paper exhibition`), Tea table (`Tea table`), Garden songs (`Garden songs`), Lantern display (`Lantern display`) |
| `#slot` | Slot / select | 0; choices: 1 (`0`), 2 (`1`), 3 (`2`), 4 (`3`) |
| `#move` | Place activity / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#program` — div
- `#status` — p, role=`status`

Slots displayed 1–4 have internal values 0–3. A move to the current position leaves the ordering equivalent. Count stays 4 ACTIVITIES and there is no addition, removal, time entry or real event scheduling. Reload returns to the original fictional schedule.

## Observable contract

Initial fixture summary: `4 ACTIVITIES`. After the [sample actions](../examples/scenario.json), `#program .card:first-child` has the exact text `18:00 · Lantern display`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
