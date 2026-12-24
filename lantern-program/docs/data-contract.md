# Lantern Program: data and state

Arrange an imaginary courtyard festival program in a sequence and preview the time slots.

Initial summary: **4 ACTIVITIES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#activity` (select, Activity); options: Paper exhibition, Tea table, Garden songs, Lantern display
- `#slot` (select, Slot); options: 1, 2, 3, 4
- `#move` (button, Place activity)

## Application outputs

- `#summary` (span)
- `#program` (div)
- `#status` (p, role=status)

The executable example expects `#program .card:first-child` to become `18:00 · Lantern display`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
