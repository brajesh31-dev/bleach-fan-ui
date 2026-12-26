# School Attendance: DOM, state and data contract

[Component](../README.md) · [Implementation](../school-attendance.js) · [Interaction test](../tests/interaction.cjs)

## State model

The fixed array contains Ichigo, Rukia, Uryu, Orihime and Chad. Checkbox state is read from the DOM; there is no separate persistent attendance record. The draw routine counts checked values, updates the meter and summary. Export serializes five objects in roster order, each with name and boolean present.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

All and Clear update the existing checkbox nodes, not rebuilt rows, so the roster remains in its original order and the invoking button remains available. Export snapshots all five entries, including absent entries; it does not include the date or a real student identifier. The fictional character names are embedded in the source script itself, so removing illustrations alone cannot make this a code-only release candidate.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#all` | Mark all present / button | — |
| `#clear` | Clear attendance / button | — |
| `#export` | Export attendance / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#meter` — progress
- `#attendance` — div
- `#status` — p, role=`status`

The export button is available even for zero present, because an all-false snapshot is meaningful. This is a fictional sample, not an attendance service for real people; no timestamps, real identities, uploading, or saved roster edits are supported.

## Observable contract

Initial fixture summary: `0/5 PRESENT`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `5/5 PRESENT`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
