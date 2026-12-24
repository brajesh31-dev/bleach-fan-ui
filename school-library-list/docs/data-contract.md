# School Library List: data and state

Track fictional school library reading list progress, filtering by completion state.

Initial summary: **0/4 READ**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#filter` (select, Filter); options: All, Read, Unread
- `#clear` (button, Reset reading list)

## Application outputs

- `#summary` (span)
- `#books` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 READ`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
