# Origami Supply Count: DOM, state and data contract

[Component](../README.md) · [Implementation](../origami-supply-count.js) · [Interaction test](../tests/interaction.cjs)

## State model

The model initializes Ivory paper 6, Lavender paper 4 and Red paper 3 available. A separate maximum object preserves each starting cap. The selected supply determines whether Reserve is disabled at zero, or Return is disabled at the cap. Total is the sum of all three available counts.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

The UI disables Reserve at zero and Return at the original stock cap; click handlers themselves simply decrement/increment without a second bounds guard. Do not re-enable or invoke disabled controls. Returning an item always increments the currently selected supply, not a separate reservation history. Refresh restores simulated inventory; this is no real stock reservation service.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#item` | Supply / select | Ivory paper; choices: Ivory paper (`Ivory paper`), Lavender paper (`Lavender paper`), Red paper (`Red paper`) |
| `#reserve` | Reserve sheet / button | — |
| `#return` | Return sheet / button | —; initially disabled |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#supply` — div
- `#status` — p, role=`status`

Counts are independent across supply types and bounded by the original per-item maxima in normal UI use. Switching selected supply only recomputes button availability. There is no procurement, payment or inventory synchronization with the real world; the demo state resets on reload.

## Observable contract

Initial fixture summary: `13 AVAILABLE`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `12 AVAILABLE`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
