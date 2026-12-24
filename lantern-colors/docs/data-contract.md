# Lantern Colors: DOM, state and data contract

[Component](../README.md) · [Implementation](../lantern-colors.js) · [Interaction test](../tests/interaction.cjs)

## State model

Every change redraws an SVG with a paper-filled ellipse, trim-colored rectangular caps and horizontal rules, and one centered text node. Paper and trim come from native color inputs; label is assigned via textContent. The summary is the uppercase paper hex value followed by PAPER.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#paper` | Paper / input | #ad92c4 |
| `#trim` | Trim / input | #a93235 |
| `#label` | Label / input | Moon |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#lantern` — svg
- `#status` — p, role=`status`

Changes are drawn on input, not stored to a backend or exported. Arbitrary text remains text, and there is no guarantee a very long label will fit inside the drawing. Colors are native input values, not arbitrary CSS expressions.

## Observable contract

Initial fixture summary: `#AD92C4 PAPER`. After the [sample actions](../examples/scenario.json), `#lantern text` has the exact text `Iris`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
