# Shelf Labels: DOM, state and data contract

[Component](../README.md) · [Implementation](../shelf-labels.js) · [Interaction test](../tests/interaction.cjs)

## State model

The preview is derived directly from Prefix, Count and Separator values. Prefix is trimmed; Count is converted to a number and must be an integer from 1 to 12. Each label is prefix + selected separator + a two-digit sequence starting at 01. No separate label list is saved.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#prefix` | Prefix / input | FOLIO |
| `#count` | Count / input | 4; range 1–12 |
| `#sep` | Separator / select | -; choices: - (`-`), · (`·`), / (`/`) |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#labels` — div
- `#status` — p, role=`status`

Blank prefix, count below 1, above 12 or noninteger input empties the preview instead of truncating or retaining stale results. Separators are limited to hyphen, middle dot or slash in the native select. This is a screen preview, not a PDF, printer integration or database.

## Observable contract

Initial fixture summary: `4 LABELS`. After the [sample actions](../examples/scenario.json), `#labels .card:first-child` has the exact text `FOLIO/01`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
