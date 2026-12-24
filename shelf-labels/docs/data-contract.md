# Shelf Labels: data and state

Design a local set of printable shelf labels with prefix, quantity and separator choices.

Initial summary: **4 LABELS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#prefix` (input, Prefix)
- `#count` (input, Count)
- `#sep` (select, Separator); options: -, ·, /

## Application outputs

- `#summary` (span)
- `#labels` (div)
- `#status` (p, role=status)

The executable example expects `#labels .card:first-child` to become `FOLIO/01`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
