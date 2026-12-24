# Archive Exhibit Poster: data and state

Compose a peaceful fictional archive exhibit poster with a title, date, stamp and ink theme.

Initial summary: **POSTER READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Exhibit title)
- `#date` (input, Date)
- `#symbol` (select, Stamp); options: ✦, ◈, ○
- `#theme` (select, Theme); options: Rice paper, Ink

## Application outputs

- `#summary` (span)
- `#poster` (div)
- `#stamp` (div)
- `#title-out` (h3)
- `#date-out` (p)
- `#status` (p, role=status)

The executable example expects `#stamp` to become `◈`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
