# Scroll Case Sort: data and state

Order fictional scroll cases by title, reference number or displayed page count.

Initial summary: **3 CASES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#sort` (select, Sort); options: Reference, Title, Page count
- `#reverse` (input, unlabeled visual button)

## Application outputs

- `#summary` (span)
- `#cases` (div)
- `#status` (p, role=status)

The executable example expects `#cases .card:first-child` to become `S-3 · Lotus · 13 pages`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
