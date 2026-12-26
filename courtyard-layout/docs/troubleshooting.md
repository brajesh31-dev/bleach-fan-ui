# Courtyard Layout: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If selecting Vermilion does not change count, activate a space. A recolor of an occupied slot should retain the count; only switching empty/nonempty changes it.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0/9 FILLED`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `2/9 FILLED`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test courtyard-layout/tests/contract.test.cjs
TEST_ONLY=courtyard-layout node tools/test-components.cjs
TEST_ONLY=courtyard-layout node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/courtyard-layout.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

Each click replaces a single index with current decoration code; choose Empty then click to remove one. Recolor filled spot does not increase count. Focus returns to re-rendered clicked slot; Clear redraws all nine and does not explicitly restore prior slot focus. No undo, drag or real plan.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
