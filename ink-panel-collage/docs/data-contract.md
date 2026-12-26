# Ink Panel Collage: DOM, state and data contract

[Component](../README.md) · [Implementation](../ink-panel-collage.js) · [Interaction test](../tests/interaction.cjs)

## State model

The stacking order begins [ink, ivory, lavender]. Bringing a selected panel forward removes its name and appends it at the end; draw writes increasing zIndex and the common opacity to each layer. Summary is the uppercased order with arrows, from back to front.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

Selecting a panel alone does not reorder layers; Bring to front commits by removing its name and appending it. Repeating the same front selection is idempotent. Opacity applies to whole layer nodes, including their captions, and the order summary is back-to-front. This is decorative CSS stacking rather than an exported image or print process.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#panel` | Bring panel forward / select | ink; choices: Ink (`ink`), Ivory (`ivory`), Lavender (`lavender`) |
| `#front` | Bring to front / button | — |
| `#alpha` | Panel opacity / input | 100; range 25–100 |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#collage` — div
- `#status` — p, role=`status`

The array always contains three unique layer names. Bringing a top layer forward leaves order equivalent. Opacity ranges 25–100 and is shared. There is no export, drag action, image editor or per-layer alpha. Reload recreates default order and opacity.

## Observable contract

Initial fixture summary: `INK → IVORY → LAVENDER`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `IVORY → LAVENDER → INK`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
