# Courtyard Tea Tray: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If the count seems unchanged on a second press, recoloring a populated slot is expected. Use the Empty decoration or Clear arrangement to lower the count.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0/6 CUPS`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `2/6 CUPS`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test courtyard-tea-tray/tests/contract.test.cjs
TEST_ONLY=courtyard-tea-tray node tools/test-components.cjs
TEST_ONLY=courtyard-tea-tray node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/courtyard-tea-tray.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

Six slots use decoration codes; clicking overwrites one position including Empty, not reservation/payment or actual serving. Recolor keeps occupancy; Clear empties every slot, not undoable. Click redraw restores focus to active slot; Clear does not explicitly focus a slot. No food or drink preparation advice.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
