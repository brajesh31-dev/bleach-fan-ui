# Butterfly Paper: DOM, state and data contract

[Component](../README.md) · [Implementation](../butterfly-paper.js) · [Interaction test](../tests/interaction.cjs)

## State model

The SVG uses four mirrored polygons around x=125 and a center body rectangle. Spread is a drawing-coordinate value from 45 to 105, applied symmetrically to the horizontal wing endpoints. Upper and lower wings are colored separately with the two native color inputs. Each input event reconstructs the geometry.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#upper` | Upper wings / input | #9b79b6 |
| `#lower` | Lower wings / input | #a93235 |
| `#spread` | Wing spread / input | 75; range 45–105 |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#butterfly` — svg
- `#status` — p, role=`status`

The spread range is a bounded ornamental drawing control, not a measurement of a living creature. The renderer does not generate instructions, animate wing motion or export SVG. Color changes preserve geometry and spread changes preserve the selected color values.

## Observable contract

Initial fixture summary: `75 DRAWING UNITS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `90 DRAWING UNITS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
