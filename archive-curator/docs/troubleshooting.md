# Archive Curator: diagnose problems and verify fixes

[Usage](usage.md) · [Example fixture](../examples/scenario.json) · [Interaction suite](../tests/interaction.cjs)

## Start with the symptom

If clue count drops after moving an assigned reader, this is an expected swap: check both old and new desks. If a reader appears twice, compare the five slot indices and re-run the full interaction test; a duplicate violates the invariant.

The [validation constraints](data-contract.md#outputs-and-invariants) describe accepted input and expected boundary behavior.

## Minimal reproducible check

Reload the component, verify the initial summary is `0/5 ASSIGNED`, then follow the [actual sample](usage.md#exact-executable-fixture). The expected value of `#summary` is `1/5 ASSIGNED`. If a scripted value does not update the preview, verify a real appropriate input/change event or activate its explicit button. Test standalone first; if standalone works but the example fails, confirm HTTP and same-origin fixture access.

## Targeted test commands (repository checkout)

```sh
node --test archive-curator/tests/contract.test.cjs
TEST_ONLY=archive-curator node tools/test-components.cjs
TEST_ONLY=archive-curator node tools/test-examples.cjs
```

The latter two use the installed version-locked Playwright runtime described in [testing](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/TESTING.md). These commands run the real scenario and embedding check at three widths, not a visual snapshot alone. If the issue affects artwork, check that `assets/archive-curator.webp` decodes in the illustrated source; this chapter is held source-only in v0.1.1, with no replacement art or new code-only package.

## Actual state diagnostic

An unassigned reader placed on occupied desk replaces the former occupant; already assigned reader moves by swapping old and target slots. Selecting a reader does not create an undo snapshot. Repeated assignment to current desk is a no-op and retains any existing correctness markers; successful assignment, reset or undo returns markers to pending. Reset is undoable, selected reader is not restored by undo. Named data and artwork are source-only.

## When to report an issue

Include a fresh reproduction, expected versus actual visible result, browser version, viewport, package edition and relevant assertion. Do not attach private credentials or real personal data; use the supplied fictional fixtures. For security issues use the [private policy](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/SECURITY.md).
