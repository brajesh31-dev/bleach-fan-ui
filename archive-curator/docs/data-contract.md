# Archive Curator: data and state

Solve a five-character illustrated archive categorization puzzle by assigning each reader to a unique folio desk. Check clues, undo assignments, and reset.

Initial summary: **0/5 ASSIGNED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#desk` (select, Desk); options: Moonlit ink, School records, Festival lanterns, Garden folios, Paper geometry
- `#assign` (button, Assign reader)
- `#check` (button, Check clues)
- `#undo` (button, Undo assignment)
- `#reset` (button, Reset puzzle)

## Application outputs

- `#summary` (span)
- `#readers` (div)
- `#desks` (div)
- `#clues` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/5 ASSIGNED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
