# Classroom Desk Map: data and state

Assign fictional students to empty desks in a classroom chart, ensuring each student occupies at most one seat.

Initial summary: **0/6 OCCUPIED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#student` (select, Student); options: Ichigo, Uryu, Chad, Orihime, Rukia, Empty
- `#desk` (select, Desk); options: 1, 2, 3, 4, 5, 6
- `#assign` (button, Assign desk)

## Application outputs

- `#summary` (span)
- `#desks` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/6 OCCUPIED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
