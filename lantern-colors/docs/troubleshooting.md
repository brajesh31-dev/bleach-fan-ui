# Lantern Colors: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If a new color changes the trim instead of the paper, inspect the ellipse fill and stroke separately. The browser test explicitly verifies #ffcc88 fill and Iris text.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `#AD92C4 PAPER`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#lantern text` is `Iris`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test lantern-colors/tests/contract.test.cjs
TEST_ONLY=lantern-colors node tools/test-components.cjs
TEST_ONLY=lantern-colors node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/lantern-colors.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

SVG redraw contains one ellipse, two rect trims, five fixed line ribs and one literal text node. Selected colors change attributes; text fill stays fixed #22202b, so arbitrary paper shade may reduce contrast. Summary describes only uppercase paper hex, not trim/label state. No SVG export or real lantern creation/handling.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
