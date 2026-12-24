# Courtyard Tea Tray: data and state

Reserve fictional cup-shaped tiles on a paper courtyard tea tray and display occupied places.

Initial summary: **0/6 CUPS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#color` (select, Decoration); options: Ink, Lavender, Ivory, Empty
- `#clear` (button, Clear arrangement)

## Application outputs

- `#summary` (span)
- `#tray` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/6 CUPS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
