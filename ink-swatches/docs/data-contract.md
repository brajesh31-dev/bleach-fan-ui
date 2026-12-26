# Ink Swatches: DOM, state and data contract

[Component](../README.md) · [Implementation](../ink-swatches.js) · [Interaction test](../tests/interaction.cjs)

## State model

Three native color values are read by IDs a, b and c. The renderer creates a card for each with its hex text and a child swatch using the selected background. A common #alpha range from 10–100 is divided by 100 for CSS opacity; the text labels remain unaffected.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

Opacity changes the three child swatch elements uniformly, not the hex labels. It is the CSS opacity fraction against the host background, rather than an ink mixing model or a measurement of an actual material. Rebuilding cards preserves the three input nodes and range focus. It does not compute accessible contrast ratios or color-space conversions.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#a` | Ink A / input | #22202b |
| `#b` | Ink B / input | #a93235 |
| `#c` | Ink C / input | #9b79b6 |
| `#alpha` | Opacity / input | 80; range 10–100 |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#swatches` — div
- `#status` — p, role=`status`

Opacity is shared across three colors, not per-color. This is a screen preview over its actual background; no new blended color values or printer calibration data are derived, and nothing is exported. Slider value is a percentage, while CSS opacity is fractional.

## Observable contract

Initial fixture summary: `80% OPACITY`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `35% OPACITY`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
