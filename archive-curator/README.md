# Archive Curator

![Archive Curator original fan-inspired illustration](assets/archive-curator.webp)

Solve a five-character illustrated archive categorization puzzle by assigning each reader to a unique folio desk. Check clues, undo assignments, and reset. This independent interactive panel uses browser-native controls and a local visual model; there is no framework, external service or account requirement.

**Category:** Archive · **Source version:** 0.1.0 · [Live panel](https://brajesh31-dev.github.io/bleach-fan-ui/archive-curator/) · [Runnable worked example](examples/index.html)

## Start here

Open [the standalone component](index.html) and follow the [worked scenario](docs/usage.md#a-worked-interaction). The default state is `0/5 ASSIGNED`. The included fixture expects `#summary` to report `1/5 ASSIGNED`. See the full [usage walkthrough](docs/usage.md) for the exact action sequence.

## Install or embed

From the collection checkout, for the historical illustrated local source archive (not the v0.1.1 code-only preview):

```sh
npm pack ./archive-curator --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-archive-curator-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

This chapter is held source-only from the new v0.1.1 original-code-only preview: exact source JS contains named franchise identities and CSS hardcodes fan-inspired portrait artwork. Existing illustrated source and historical v0.1.0 artifact records are unchanged; no new package installation command is supplied. Do not strip, replace, or reproduce the portrait/data to bypass this hold. Actual public npm submission is deferred.

See [integration](docs/integration.md) for actual iframe and source-folder requirements, and the [collection installer guide](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md) for registry authentication.

### Actual model boundary

An unassigned reader placed on occupied desk replaces the former occupant; already assigned reader moves by swapping old and target slots. Selecting a reader does not create an undo snapshot. Repeated assignment to current desk is a no-op and retains any existing correctness markers; successful assignment, reset or undo returns markers to pending. Reset is undoable, selected reader is not restored by undo. Named data and artwork are source-only.

## Detailed reference

- [Usage and worked scenario](docs/usage.md)
- [State model, selectors, constraints and output contract](docs/data-contract.md)
- [Accessibility and keyboard review](docs/accessibility.md)
- [Integration and executable examples](docs/integration.md)
- [Visual tokens and customization](docs/design-tokens.md)
- [Troubleshooting and targeted QA](docs/troubleshooting.md)
- [Machine-readable manifest](component.json), [control schema](contracts/controls.json), [typed selectors](types/component.d.ts)
- [Behavioral browser scenario](tests/interaction.cjs), [static contract test](tests/contract.test.cjs), [initial fixture](tests/fixtures/initial-state.json), [expected fixture](tests/fixtures/expected-state.json)

## Scope and rights

Review the [constraints](docs/usage.md#constraints-and-recovery) before reuse. Original generated fan-inspired illustration does not imply affiliation or authorization from anime rights holders. The [software license](LICENSE) covers original code only; underlying anime property and fan illustration rights remain excluded.
