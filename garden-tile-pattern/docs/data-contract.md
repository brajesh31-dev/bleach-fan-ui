# Garden Tile Pattern: DOM, state and data contract

[Component](../README.md) · [Implementation](../garden-tile-pattern.js) · [Interaction test](../tests/interaction.cjs)

## State model

A 16-cell array represents a four by four decorative grid. Each activation stores a copy of the prior array before assigning 0, 1 or 2. With Mirror enabled, the code writes the corresponding cell on the opposite row in the same column (zero-based 12 - 4*floor(i/4) + i%4). Undo restores a whole previous array.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#tile` | Tile / select | 1; choices: Ivory (`1`), Ink (`2`), Clear (`0`) |
| `#mirror` | (see enclosing visible label) / input | checked |
| `#undo` | Undo tile / button | —; initially disabled |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#garden` — div
- `#status` — p, role=`status`

The mirror axis is across rows, not left-right across columns; this is why tile 1 relates to tile 13. Undo snapshots each activation including a mirror pair. The renderer counts nonzero cells, so recolor need not change occupancy. The arrangement has no external plan or physical dimensions.

## Observable contract

Initial fixture summary: `0/16 TILES`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `2/16 TILES`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
