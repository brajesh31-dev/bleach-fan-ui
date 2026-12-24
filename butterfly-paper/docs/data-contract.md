# Butterfly Paper: data and state

Select the original geometric paper butterfly colors and display symmetrical wing shapes. No living insects or real-world instructions.

Initial summary: **75 DRAWING UNITS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#upper` (input, Upper wings)
- `#lower` (input, Lower wings)
- `#spread` (input, Wing spread)

## Application outputs

- `#summary` (span)
- `#butterfly` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `90 DRAWING UNITS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
