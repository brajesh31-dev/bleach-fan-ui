# Scroll Tags: data and state

Apply one or more distinct category tags to an imaginary archive case and export the tag list.

Initial summary: **0 TAGS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#tag` (select, Case tag); options: Garden, School, Lantern, Paper
- `#add` (button, Add tag)
- `#export` (button, Export tags)

## Application outputs

- `#summary` (span)
- `#tags` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 TAGS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
