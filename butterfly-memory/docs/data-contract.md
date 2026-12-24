# Butterfly Memory: data and state

Match four pairs of original decorative archive motifs with keyboard controls and move counting.

Initial summary: **0/4 MATCHES · 0 MOVES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reset` (button, Reset puzzle)

## Application outputs

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 MATCHES · 1 MOVES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
