# Lantern Program

![Lantern Program original fan-inspired illustration](assets/lantern-program.webp)

Arrange an imaginary courtyard festival program in a sequence and preview the time slots. This independent interactive panel uses browser-native controls and a local visual model; there is no framework, external service or account requirement.

**Category:** Courtyard · **Source version:** 0.1.0 · [Live panel](https://brajesh31-dev.github.io/bleach-fan-ui/lantern-program/) · [Runnable worked example](examples/index.html)

## Start here

Open [the standalone component](index.html) and follow the [worked scenario](docs/usage.md#a-worked-interaction). The default state is `4 ACTIVITIES`. The included fixture expects `#program .card:first-child` to report `18:00 · Lantern display`. See the full [usage walkthrough](docs/usage.md) for the exact action sequence.

## Install or embed

From the collection checkout, for the historical illustrated local source archive (not the v0.1.1 code-only preview):

```sh
npm pack ./lantern-program --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-lantern-program-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 distribution boundary

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 code-only preview includes exact eligible original JS/CSS, existing vetted type-only DOM declarations, package metadata and original-software notices. It excludes HTML, all artwork, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized native markup; types are declarations, not exported runtime APIs.

After actual verified v0.1.1 availability and registry authentication, the conditional command is:

```sh
npm install @brajesh31-dev/bleach-lantern-program@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a claim of current v0.1.1 publication. Public npm preparation is separate and actual npmjs.org submission is deferred.

See [integration](docs/integration.md) for actual iframe and source-folder requirements, and the [collection installer guide](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md) for registry authentication.

### Actual model boundary

Changing selected activity/slot does not move anything until Place activity click. The chosen item is removed then inserted at zero-based slot; intervening items shift, not a swap. Displayed hourly times 18:00–21:00 are derived from positions, all four remain unique. Activity labels are text only—no song/audio playback, scheduling or real event service.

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
