# Calligraphy Card: DOM, state and data contract

[Component](../README.md) · [Implementation](../calligraphy-card.js) · [Interaction test](../tests/interaction.cjs)

## State model

The phrase input is assigned to #ink using textContent. Orientation selector sets #card data-dir to vertical or horizontal and the Ink color sets the inline color style. The summary reflects the uppercased orientation, not the typed phrase. Changes run on native input events.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

The native direction choice changes a data attribute that drives CSS writing-mode; it does not transliterate, reorder, generate calligraphy strokes or change language direction metadata. Empty phrase is allowed and still yields the selected orientation summary. The original maxlength constrains native editing, not a separate validator. Color is a CSS value and arbitrary palette choices need manual contrast review.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#phrase` | Short phrase / input | Moon Folio |
| `#dir` | Orientation / select | vertical; choices: Vertical (`vertical`), Horizontal (`horizontal`) |
| `#color` | Ink / input | #22202b |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#card` — div
- `#ink` — div
- `#status` — p, role=`status`

There is no typeface loading, export, handwriting recognition or language translation. Input may be empty; the orientation summary still reports the selected orientation. Long phrases are not guaranteed to fit every narrow layout, so choose short decorative text as labelled.

## Observable contract

Initial fixture summary: `VERTICAL CARD`. After the [sample actions](../examples/scenario.json), `#ink` has the exact text `Garden`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
