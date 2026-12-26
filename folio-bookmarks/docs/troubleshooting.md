# Folio Bookmarks: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If a second save at the same page does not increase the count, it is a replacement by design. If ordering is wrong, test pages 12 and 3; numeric sorting should put 3 first, not lexicographic order.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0 BOOKMARKS`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `2 BOOKMARKS`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test folio-bookmarks/tests/contract.test.cjs
TEST_ONLY=folio-bookmarks node tools/test-components.cjs
TEST_ONLY=folio-bookmarks node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/folio-bookmarks.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

Save overwrites existing page label, not a second count. Integer page1–200 and nonblank trimmed label required. Blank/fraction/out of range leaves current Map intact and writes validation status; a later successful edit does not clear prior status. Remove by page; no undo/export. Compare actual rows and numeric sort.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
