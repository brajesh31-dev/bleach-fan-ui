# Scroll Tags: DOM, state and data contract

[Component](../README.md) · [Implementation](../scroll-tags.js) · [Interaction test](../tests/interaction.cjs)

## State model

The tag set starts empty. Available values are Garden, School, Lantern and Paper. Add inserts the selected string into a Set and renders a removable row for every value in insertion order. Export serializes the set to an array of strings; it is not a JSON object with a case ID or timestamp.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#tag` | Case tag / select | Garden; choices: Garden (`Garden`), School (`School`), Lantern (`Lantern`), Paper (`Paper`) |
| `#add` | Add tag / button | — |
| `#export` | Export tags / button | —; initially disabled |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#tags` — div
- `#status` — p, role=`status`

Duplicate insertion is rejected rather than incrementing a counter. Removing a tag does not remove the allowed option, and re-adding places it at the end of the current sequence. Export is disabled on an empty set and never sends anything to a server.

## Observable contract

Initial fixture summary: `0 TAGS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1 TAGS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
