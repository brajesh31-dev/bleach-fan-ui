# Garden Tile Pattern: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If two cells fill from one activation, check Mirror, which starts enabled. If only one fills with Mirror enabled, test Tile 1 and Tile 13 names, then undo to verify both slots return to empty.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0/16 TILES`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `2/16 TILES`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test garden-tile-pattern/tests/contract.test.cjs
TEST_ONLY=garden-tile-pattern node tools/test-components.cjs
TEST_ONLY=garden-tile-pattern node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/garden-tile-pattern.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

Mirror maps same column across top/bottom rows; preferences only affect future placements. Every click snapshots entire 16-cell array even if painting same color. Undo restores all prior tile values, not selected color or Mirror preference. Tile click redraw restores focus at clicked index; Undo redraw does not explicitly restore grid focus. No reset other than reload/individual Clear choices.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
