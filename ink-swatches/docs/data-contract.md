# Ink Swatches: data and state

Design three transparent decorative ink swatches with an adjustable common opacity and editable colors.

Initial summary: **80% OPACITY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#a` (input, Ink A)
- `#b` (input, Ink B)
- `#c` (input, Ink C)
- `#alpha` (input, Opacity)

## Application outputs

- `#summary` (span)
- `#swatches` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `35% OPACITY`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
