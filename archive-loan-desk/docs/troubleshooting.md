# Archive Loan Desk: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If a loan request is refused, inspect the existing row; return is the supported recovery. The browser test verifies one count after two requests, and zero after return. Changing Borrower alone does not mutate stock.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0 ON LOAN`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `1 ON LOAN`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test archive-loan-desk/tests/contract.test.cjs
TEST_ONLY=archive-loan-desk node tools/test-components.cjs
TEST_ONLY=archive-loan-desk node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/archive-loan-desk.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

The source HTML offers three named fictional borrower options; exact generic JS reads selected value without a separate borrower whitelist. The named choices, source HTML, examples and illustration remain source-side only; a compatible caller supplies authorized neutral options. Reject an occupied title even with a different borrower. Return clears its title; one borrower may hold multiple titles. Duplicate-rejection status can persist after accepted changes, so confirm actual row/count.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
