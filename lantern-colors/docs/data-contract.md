# Lantern Colors: data and state

Design an original stylized paper lantern with selectable paper color, trim and decorative label.

Initial summary: **#AD92C4 PAPER**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#paper` (input, Paper)
- `#trim` (input, Trim)
- `#label` (input, Label)

## Application outputs

- `#summary` (span)
- `#lantern` (svg)
- `#status` (p, role=status)

The executable example expects `#lantern text` to become `Iris`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
