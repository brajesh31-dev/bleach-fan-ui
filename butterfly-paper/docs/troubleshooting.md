# Butterfly Paper: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If a fill appears missing, inspect polygon fill attributes rather than the background CSS. If only one wing changes after modifying code, confirm both d=-1 and d=1 branches use the same chosen input.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `75 DRAWING UNITS`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `90 DRAWING UNITS`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test butterfly-paper/tests/contract.test.cjs
TEST_ONLY=butterfly-paper node tools/test-components.cjs
TEST_ONLY=butterfly-paper node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/butterfly-paper.webp` decodes in the illustrated source; a neutral code-only SVG fallback is intentional in the distributable edition.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
