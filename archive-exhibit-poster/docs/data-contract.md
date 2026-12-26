# Archive Exhibit Poster: DOM, state and data contract

[Component](../README.md) · [Implementation](../archive-exhibit-poster.js) · [Interaction test](../tests/interaction.cjs)

## State model

Title and date are mirrored into output text, Stamp writes the selected character, and Theme writes #poster data-theme. Summary is POSTER READY if the trimmed title is nonempty and date exists; the chosen stamp and theme do not determine readiness.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

The date output mirrors the native date input value. Readiness trims only the title and checks date presence; theme and symbol are independent native options. Text uses textContent rather than parsed markup; theme sets a CSS data attribute. No download, print, posting or event scheduling occurs on POSTER READY.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#title` | Exhibit title / input | Moon Archive |
| `#date` | Date / input | 2026-12-24 |
| `#symbol` | Stamp / select | ✦; choices: ✦ (`✦`), ◈ (`◈`), ○ (`○`) |
| `#theme` | Theme / select | Rice paper; choices: Rice paper (`Rice paper`), Ink (`Ink`) |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#poster` — div
- `#stamp` — div
- `#title-out` — h3
- `#date-out` — p
- `#status` — p, role=`status`

Ready means only the required title/date are present. Whitespace-only title is incomplete. Stamp is one of ✦, ◈, ○ and theme is Rice paper or Ink; text is inserted literally. There is no remote exhibit booking or invitation service.

## Observable contract

Initial fixture summary: `POSTER READY`. After the [sample actions](../examples/scenario.json), `#stamp` has the exact text `◈`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
