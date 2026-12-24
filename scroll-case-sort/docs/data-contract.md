# Scroll Case Sort: DOM, state and data contract

[Component](../README.md) · [Implementation](../scroll-case-sort.js) · [Interaction test](../tests/interaction.cjs)

## State model

The three sample tuples are S-3 Lotus 13, S-1 Moon 31 and S-2 Bamboo 20. The sort selector chooses the tuple column: reference, title, or page count. The draw routine clones the array before sorting, compares numeric page counts numerically and string columns with localeCompare, then reverses the result if requested.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#sort` | Sort / select | 0; choices: Reference (`0`), Title (`1`), Page count (`2`) |
| `#reverse` | (see enclosing visible label) / input | unchecked |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#cases` — div
- `#status` — p, role=`status`

Sorting changes presentation only. References and page counts do not change and no items are discarded. A reverse toggle is not a new sort column. The three immutable fictional records provide a deterministic regression case; no remote catalog or item editing is exposed.

## Observable contract

Initial fixture summary: `3 CASES`. After the [sample actions](../examples/scenario.json), `#cases .card:first-child` has the exact text `S-3 · Lotus · 13 pages`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
