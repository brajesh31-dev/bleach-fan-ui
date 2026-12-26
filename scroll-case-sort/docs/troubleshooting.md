# Scroll Case Sort: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If the order appears unchanged, check both sort key and reverse state. Page count must use select value 2; selecting the label through automation is valid but using 13 as the selector value is not.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `3 CASES`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#cases .card:first-child` is `S-3 · Lotus · 13 pages`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test scroll-case-sort/tests/contract.test.cjs
TEST_ONLY=scroll-case-sort node tools/test-components.cjs
TEST_ONLY=scroll-case-sort node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/scroll-case-sort.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

Sort alone changes order, count remains three. The reverse checkbox persists across sorting keys. To verify order, inspect actual rendered first/last case and page values, not just constant summary. Reference/title compare strings, pages compare numbers; sorting clones the list.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
