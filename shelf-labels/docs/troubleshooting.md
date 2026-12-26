# Shelf Labels: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If preview empties, check trimmed prefix and numeric count first. If the labels keep the old separator after scripted input, dispatch input on #sep; the implementation listens oninput.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `4 LABELS`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#labels .card:first-child` is `FOLIO/01`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test shelf-labels/tests/contract.test.cjs
TEST_ONLY=shelf-labels node tools/test-components.cjs
TEST_ONLY=shelf-labels node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/shelf-labels.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

The output is only a browser screen preview; there is no print dialog, printer command, PDF or file export. Native trimmed prefix plus selected separator and two-digit index; blank/fractional/invalid count clears all labels and marks INVALID rather than retaining stale result. Inputs/select use input events.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
