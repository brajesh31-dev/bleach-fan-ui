# School Bulletin: data and state

Compose a sample classroom notice with title, message and date and preview the printed notice.

Initial summary: **NOTICE READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Title)
- `#body` (textarea, Message)
- `#date` (input, Date)

## Application outputs

- `#summary` (span)
- `#paper` (div)
- `#title-out` (h3)
- `#body-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

The executable example expects `#summary` to become `INCOMPLETE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
