# Paper Screen Grid: data and state

Preview a decorative paper-screen lattice with selectable row and column divisions and frame tone.

Initial summary: **20 PAPER PANELS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#rows` (input, Rows)
- `#cols` (input, Columns)
- `#color` (input, Frame color)

## Application outputs

- `#summary` (span)
- `#screen` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `30 PAPER PANELS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
