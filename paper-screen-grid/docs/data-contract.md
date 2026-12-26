# Paper Screen Grid: DOM, state and data contract

[Component](../README.md) · [Implementation](../paper-screen-grid.js) · [Interaction test](../tests/interaction.cjs)

## State model

Rows and Columns are native ranges bounded 2–8; initial values 4 and 5. The SVG begins with one 300 by 190 decorative frame and then draws r-1 horizontal lines and c-1 vertical lines spaced proportionally. Summary is r*c PAPER PANELS. Frame color controls stroke, not geometry.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

The two range values define a decorative rectangular subdivision. The number of internal lines is rows minus one plus columns minus one; the single outer rect is not counted as another panel. Stroke widths do not reduce the mathematical panel count. Coordinates are SVG viewBox units, not physical dimensions or construction instructions.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#rows` | Rows / input | 4; range 2–8 |
| `#cols` | Columns / input | 5; range 2–8 |
| `#color` | Frame color / input | #22202b |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#screen` — svg
- `#status` — p, role=`status`

The grid is a decorative SVG preview, not measured architecture or construction guidance. The native ranges limit input to 2–8 in normal use. Line count is r+c-2; cell count is r*c. Colors are drawn from native input, and no diagram export is provided.

## Observable contract

Initial fixture summary: `20 PAPER PANELS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `30 PAPER PANELS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
