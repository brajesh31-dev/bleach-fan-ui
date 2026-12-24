# Courtyard Layout: data and state

Place decorative lantern tokens across nine fictional exhibition spaces, remove tokens and count filled spaces. This is a paper diagram, not real event logistics.

Initial summary: **0/9 FILLED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#pattern` (select, Pattern); options: Lavender, Vermilion, Empty
- `#clear` (button, Reset diagram)

## Application outputs

- `#summary` (span)
- `#layout` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/9 FILLED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
