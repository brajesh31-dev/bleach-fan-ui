# School Library List: DOM, state and data contract

[Component](../README.md) · [Implementation](../school-library-list.js) · [Interaction test](../tests/interaction.cjs)

## State model

Four fixed fictional titles are Moon stories, Paper folios, Garden notebook and Spring sketches. A Set stores completed titles. The Filter value maps to all, read or unread; new rows are generated from the filtered subset and each checkbox derives checked from the Set. Summary counts all completed titles over four, even while filtering.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

Clear empties the completion Set but preserves the selected filter. Under Read, this can intentionally leave an empty list. Summary continues to count all four titles. Unchecking under Read or checking under Unread removes that row immediately; there is no explicit focus restoration when the checkbox DOM is rebuilt. Select All to recover the full list.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#filter` | Filter / select | All; choices: All (`All`), Read (`Read`), Unread (`Unread`) |
| `#clear` | Reset reading list / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#books` — div
- `#status` — p, role=`status`

The filter hides or shows rows without deleting titles or completion state. With Read selected and all state reset, no titles are rendered; switch to All to revisit the source list. There is no account, persistence or import/export.

## Observable contract

Initial fixture summary: `0/4 READ`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1/4 READ`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
