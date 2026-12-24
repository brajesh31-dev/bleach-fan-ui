# Courtyard Layout: DOM, state and data contract

[Component](../README.md) · [Implementation](../courtyard-layout.js) · [Interaction test](../tests/interaction.cjs)

## State model

Nine spaces form a zero-initialized array. Values 0 (empty), 1 (lavender), and 2 (vermilion) are assigned from Pattern each time a space is activated. The renderer derives the glyph, data-color and accessible name from the same array cell; filled count excludes zero.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#pattern` | Pattern / select | 1; choices: Lavender (`1`), Vermilion (`2`), Empty (`0`) |
| `#clear` | Reset diagram / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#layout` — div
- `#status` — p, role=`status`

Each space contains one selected value. Recoloring a filled slot changes color but not occupied count. Reset does not provide an undo stack, and the array is ephemeral. It is a fictional decorative diagram, not a seating or fire-safety plan.

## Observable contract

Initial fixture summary: `0/9 FILLED`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `2/9 FILLED`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
