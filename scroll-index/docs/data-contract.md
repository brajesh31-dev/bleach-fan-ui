# Scroll Index: DOM, state and data contract

[Component](../README.md) · [Implementation](../scroll-index.js) · [Interaction test](../tests/interaction.cjs)

## State model

A fixed source array contains A01 Moon Garden (Garden), A02 School Register (School), A03 Lantern Notes (Lantern), A04 Iris Garden (Garden). The input is trimmed and lowercased and compared to the combined reference/title/section text for each row. The section predicate is applied in addition to the text predicate. Filtered matches retain source order; the master list is not mutated.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#search` | Search scrolls / input | — |
| `#section` | Section / select | All; choices: All (`All`), Garden (`Garden`), School (`School`), Lantern (`Lantern`) |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#records` — div
- `#status` — p, role=`status`

An empty query matches every row within the chosen section; leading and trailing spaces are ignored. A query found in a different section returns zero because predicates intersect. Matching is substring-based; it is not a fuzzy search, and there is no paginated network request or download.

## Observable contract

Initial fixture summary: `4 SCROLLS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1 SCROLLS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
