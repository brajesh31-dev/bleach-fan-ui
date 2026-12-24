# Garden Tile Pattern: data and state

Create an ornamental stepping-stone pattern on a decorative 4×4 garden illustration with optional symmetrical pairs.

Initial summary: **0/16 TILES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#tile` (select, Tile); options: Ivory, Ink, Clear
- `#mirror` (input, unlabeled visual button)
- `#undo` (button, Undo tile)

## Application outputs

- `#summary` (span)
- `#garden` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/16 TILES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
