# Courtyard Layout

![Courtyard Layout original fan-inspired illustration](assets/courtyard-layout.webp)

Place decorative lantern tokens across nine fictional exhibition spaces, remove tokens and count filled spaces. This is a paper diagram, not real event logistics. This independent interactive panel uses browser-native controls and a local visual model; there is no framework, external service or account requirement.

**Category:** Courtyard · **Source version:** 0.1.0 · [Live panel](https://brajesh31-dev.github.io/bleach-fan-ui/courtyard-layout/) · [Runnable worked example](examples/index.html)

## Start here

Open [the standalone component](index.html) and follow the [worked scenario](docs/usage.md#a-worked-interaction). The default state is `0/9 FILLED`. The included fixture expects `#summary` to report `2/9 FILLED`. See the full [usage walkthrough](docs/usage.md) for the exact action sequence.

## Install or embed

From the collection checkout, for the historical illustrated local source archive (not the v0.1.1 code-only preview):

```sh
npm pack ./courtyard-layout --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-courtyard-layout-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 code-only preview includes exact eligible original JS/CSS, existing vetted type-only DOM declarations, package metadata and original-software notices. It excludes HTML, all artwork, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized native markup; types are declarations, not exported runtime APIs.

After actual verified v0.1.1 availability and registry authentication, the conditional command is:

```sh
npm install @brajesh31-dev/bleach-courtyard-layout@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a claim of current v0.1.1 publication. Public npm preparation is separate and actual npmjs.org submission is deferred.

See [integration](docs/integration.md) for actual iframe and source-folder requirements, and the [collection installer guide](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md) for registry authentication.

### Actual model boundary

Each click replaces a single index with current decoration code; choose Empty then click to remove one. Recolor filled spot does not increase count. Focus returns to re-rendered clicked slot; Clear redraws all nine and does not explicitly restore prior slot focus. No undo, drag or real plan.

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
