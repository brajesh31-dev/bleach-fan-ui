# Archive Loan Desk: DOM, state and data contract

[Component](../README.md) · [Implementation](../archive-loan-desk.js) · [Interaction test](../tests/interaction.cjs)

## State model

The stock object maps Moon archive, Garden record and Festival log to either null or one fictional borrower value. A row displays Available when null and the borrower otherwise. The existing illustrated HTML offers three named fictional borrower options, but the script reads selected borrower text without a separate whitelist. Do not infer a runtime validation API from native select options. The named HTML and fixtures remain source-only; a compatible eligible code-only consumer supplies authorized neutral borrower options. Counts are the number of truthy assignments, not a transaction tally.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#folio` | Folio / select | Moon archive; choices: Moon archive (`Moon archive`), Garden record (`Garden record`), Festival log (`Festival log`) |
| `#person` | Borrower / select | Ichigo; choices: Ichigo (`Ichigo`), Rukia (`Rukia`), Orihime (`Orihime`) |
| `#loan` | Loan folio / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#loans` — div
- `#status` — p, role=`status`

An occupied folio cannot be reassigned until returned; repeated requests leave total active loans unchanged. Return sets that key to null. This fictional one-copy demonstration has no real loan dates, borrowing history, checkout service, or export.

## Observable contract

Initial fixture summary: `0 ON LOAN`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1 ON LOAN`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
