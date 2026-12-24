# Classroom Desk Map: DOM, state and data contract

[Component](../README.md) · [Implementation](../classroom-desk-map.js) · [Interaction test](../tests/interaction.cjs)

## State model

A six-slot array holds null or a fictional student name. Selecting an existing student for a different desk first clears their old slot, then writes the selected destination. If that destination already holds someone else, its former occupant is replaced; this is not a swap. Empty clears the selected desk. The renderer derives occupancy from truthy slots.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#student` | Student / select | Ichigo; choices: Ichigo (`Ichigo`), Uryu (`Uryu`), Chad (`Chad`), Orihime (`Orihime`), Rukia (`Rukia`), Empty (`Empty`) |
| `#desk` | Desk / select | 0; choices: 1 (`0`), 2 (`1`), 3 (`2`), 4 (`3`), 5 (`4`), 6 (`5`) |
| `#assign` | Assign desk / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#desks` — div
- `#status` — p, role=`status`

Student selection contains five named records plus Empty, and desk values are zero-based 0–5. Moving a name never duplicates them across desks. There is no attendance export, real student record, physical seating recommendation or undo stack. The currently rendered chart is a paper diagram, not a validated real class list.

## Observable contract

Initial fixture summary: `0/6 OCCUPIED`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1/6 OCCUPIED`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
