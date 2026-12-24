# Folio Bookmarks: DOM, state and data contract

[Component](../README.md) · [Implementation](../folio-bookmarks.js) · [Interaction test](../tests/interaction.cjs)

## State model

Bookmarks occupy a Map keyed by integer page number. The value is the trimmed, nonblank label, so saving an existing page replaces its label instead of creating a second bookmark. Rendering sorts Map entries numerically by page; keys and labels live only in page memory.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#page` | Page / input | 12; range 1–200 |
| `#label` | Label / input | Garden entry |
| `#save` | Save bookmark / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#marks` — div
- `#status` — p, role=`status`

Valid pages are integers 1 through 200 and a trimmed nonempty label is required despite the existing compact catalog description referring to optional labels. Blank, decimal, zero or 201 is rejected with Enter a page and label. There is no undo stack or file export; removal is recoverable only by re-adding known information.

## Observable contract

Initial fixture summary: `0 BOOKMARKS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `2 BOOKMARKS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
