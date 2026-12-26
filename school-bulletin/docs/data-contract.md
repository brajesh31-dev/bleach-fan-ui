# School Bulletin: DOM, state and data contract

[Component](../README.md) · [Implementation](../school-bulletin.js) · [Interaction test](../tests/interaction.cjs)

## State model

Three inputs supply title, message, and date. The draw routine mirrors values into textContent of #title-out, #body-out and #date-out. Summary is NOTICE READY only when trimmed title and message plus a nonempty date are present. The preview preserves the entered text; it does not submit or create a printable file.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

Whitespace is preserved in preview textContent, while readiness evaluates trimmed title and body. Changing date presents the native input ISO date value, not a localized calendar label. NOTICE READY does not mean bulletin sent, scheduled, saved or validated beyond these presence checks. The script listens to every input/textarea in its standalone document, so keep it isolated from unrelated form controls.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#title` | Title / input | Library day |
| `#body` | Message / textarea | Bring a favorite book. |
| `#date` | Date / input | 2026-12-24 |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#paper` — div
- `#title-out` — h3
- `#body-out` — p
- `#date-out` — small
- `#status` — p, role=`status`

Whitespace-only title or body is considered incomplete. A date string must be present; ready means these simple required fields are filled, not that the notice has been reviewed or published. The browser default date widget may present localized display while DOM .value remains an ISO date.

## Observable contract

Initial fixture summary: `NOTICE READY`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `INCOMPLETE`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
