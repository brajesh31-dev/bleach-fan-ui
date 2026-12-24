# Archive Loan Desk: data and state

Track fictional folio loans and returns with a one-copy availability limit for each title.

Initial summary: **0 ON LOAN**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#folio` (select, Folio); options: Moon archive, Garden record, Festival log
- `#person` (select, Borrower); options: Ichigo, Rukia, Orihime
- `#loan` (button, Loan folio)

## Application outputs

- `#summary` (span)
- `#loans` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 ON LOAN`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
