# Calligraphy Card: data and state

Compose original vertical or horizontal calligraphy text on a rice-paper card with decorative border choice.

Initial summary: **VERTICAL CARD**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#phrase` (input, Short phrase)
- `#dir` (select, Orientation); options: Vertical, Horizontal
- `#color` (input, Ink)

## Application outputs

- `#summary` (span)
- `#card` (div)
- `#ink` (div)
- `#status` (p, role=status)

The executable example expects `#ink` to become `Garden`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
