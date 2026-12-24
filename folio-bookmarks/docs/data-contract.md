# Folio Bookmarks: data and state

Save distinct numbered folio bookmarks with optional labels and sort them in page order.

Initial summary: **0 BOOKMARKS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#page` (input, Page)
- `#label` (input, Label)
- `#save` (button, Save bookmark)

## Application outputs

- `#summary` (span)
- `#marks` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 BOOKMARKS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
