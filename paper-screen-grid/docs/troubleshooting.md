# Paper Screen Grid: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If line count is nine and summary 30, both are correct for six by five. If a user expects 30 line elements, explain the distinction between dividers and resulting cells.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `20 PAPER PANELS`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `30 PAPER PANELS`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test paper-screen-grid/tests/contract.test.cjs
TEST_ONLY=paper-screen-grid node tools/test-components.cjs
TEST_ONLY=paper-screen-grid node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/paper-screen-grid.webp` decodes in the illustrated source; the proposed exact v0.1.1 code-only artifact contains no HTML, raster or neutral SVG artwork; verify the compatible host markup and independently authorized decoration separately.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
