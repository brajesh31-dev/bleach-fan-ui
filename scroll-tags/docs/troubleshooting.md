# Scroll Tags: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

When export is disabled, inspect the count: zero tags is deliberately not exportable. If an added item appears duplicated, compare #tags rows and the JSON download; the tested Garden duplicate yields exactly one string in scroll-tags.json.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0 TAGS`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `1 TAGS`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test scroll-tags/tests/contract.test.cjs
TEST_ONLY=scroll-tags node tools/test-components.cjs
TEST_ONLY=scroll-tags node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/scroll-tags.webp` decodes in the illustrated source; the new v0.1.1 code-only preview omits HTML and all artwork, including neutral SVG placeholders. Test compatible authorized consumer markup rather than expecting an illustrated standalone page from the new archive.

## Actual state diagnostic

Add duplicate leaves Set intact and writes Tag already attached. A later accepted add or removal does not clear that status, so inspect current tag rows/count. Removal then re-add appends to insertion order. Export is scroll-tags.json array of strings in insertion order, pretty-printed plus trailing newline, and disabled when empty. No upload or case metadata.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
