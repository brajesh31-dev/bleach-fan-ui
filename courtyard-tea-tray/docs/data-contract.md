# Courtyard Tea Tray: DOM, state and data contract

[Component](../README.md) · [Implementation](../courtyard-tea-tray.js) · [Interaction test](../tests/interaction.cjs)

## State model

Six zero-initialized places each hold a decoration code: 0 empty, 1 ink, 2 lavender, 3 ivory. Activation overwrites the selected index from Decoration; filled places display the 茶 glyph and a data-color value. The count measures nonzero cells, not how often they were clicked.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#color` | Decoration / select | 1; choices: Ink (`1`), Lavender (`2`), Ivory (`3`), Empty (`0`) |
| `#clear` | Clear arrangement / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#tray` — div
- `#status` — p, role=`status`

The tray is a fictional ornament, not an order form, inventory of actual cups or drink preparation advice. Choosing a decoration without activating a slot does nothing. One cup token per slot; clearing the arrangement is not undoable within the UI.

## Observable contract

Initial fixture summary: `0/6 CUPS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `2/6 CUPS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
