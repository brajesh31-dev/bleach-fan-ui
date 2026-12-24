# Reflection Journal: data and state

Save dated imaginary school journal entries by theme, search local reflections and export the full journal.

Initial summary: **0/0 REFLECTIONS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#date` (input, Date)
- `#note` (textarea, Reflection)
- `#theme` (select, Theme); options: School, Friendship, Art
- `#save` (button, Save reflection)
- `#search` (input, Search)
- `#export` (button, Export journal)

## Application outputs

- `#summary` (span)
- `#entries` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `0/1 REFLECTIONS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
