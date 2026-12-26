# Archive Exhibit Poster: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If changing the theme does not mark a poster ready, check the title and date fields. Browser regression verifies the actual stamp ◈ and data-theme Ink, not just a summary count.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `POSTER READY`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#stamp` is `◈`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test archive-exhibit-poster/tests/contract.test.cjs
TEST_ONLY=archive-exhibit-poster node tools/test-components.cjs
TEST_ONLY=archive-exhibit-poster node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/archive-exhibit-poster.webp` decodes in the illustrated source; the proposed exact v0.1.1 code-only artifact contains no HTML, raster or neutral SVG artwork; verify the compatible host markup and independently authorized decoration separately.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
