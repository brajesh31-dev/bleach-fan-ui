# Butterfly Memory: DOM, state and data contract

[Component](../README.md) · [Implementation](../butterfly-memory.js) · [Interaction test](../tests/interaction.cjs)

## State model

The eight-card deck is fixed: Iris, Butterfly, Moon, Lantern, Moon, Iris, Lantern, Butterfly. Open indices represent turned unmatched cards, a Set holds matched indices, and moves increments for every pair of distinct cards opened. Matching leaves both indices disabled; a mismatch stays open until the next activation clears the pair and reveals a new card.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

Activating the same single revealed card again is a no-op and does not count a move. After a mismatch, activating either currently open card clears the prior pair and starts a new attempt with that card. Correct matches become disabled; draw tries to focus the clicked replacement even when disabled, which a browser may reject. Reset restores the same deck order, not a shuffle. No scoring service or saved progress.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#reset` | Reset puzzle / button | — |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#cards` — div
- `#status` — p, role=`status`

Clicking the same open index again before its partner does not count a move. Matched buttons are disabled; they cannot add further pairs. After a mismatch the next valid activation closes the previous pair, not a delayed timer. There is no leaderboard, export or saved progress.

## Observable contract

Initial fixture summary: `0/4 MATCHES · 0 MOVES`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `1/4 MATCHES · 1 MOVES`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
