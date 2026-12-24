# Scroll Index: data and state

Search a fictional collection of archive scroll records, filtering by archive section and reference number.

Initial summary: **4 SCROLLS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#search` (input, Search scrolls)
- `#section` (select, Section); options: All, Garden, School, Lantern

## Application outputs

- `#summary` (span)
- `#records` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 SCROLLS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
