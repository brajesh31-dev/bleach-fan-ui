# Ink Panel Collage: data and state

Layer three original decorative paper rectangles in a collage; reorder their stacking sequence and adjust opacity.

Initial summary: **INK → IVORY → LAVENDER**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#panel` (select, Bring panel forward); options: Ink, Ivory, Lavender
- `#front` (button, Bring to front)
- `#alpha` (input, Panel opacity)

## Application outputs

- `#summary` (span)
- `#collage` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `IVORY → LAVENDER → INK`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
