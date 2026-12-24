# Courtyard Layout

![Courtyard Layout original fan-inspired illustration](assets/courtyard-layout.webp)

Place decorative lantern tokens across nine fictional exhibition spaces, remove tokens and count filled spaces. This is a paper diagram, not real event logistics. This independent interactive panel uses browser-native controls and a local visual model; there is no framework, external service or account requirement.

**Category:** Courtyard · **Version:** 0.1.0 · [Live panel](https://brajesh31-dev.github.io/bleach-fan-ui/courtyard-layout/) · [Runnable worked example](examples/index.html)

## Start here

Open [the standalone component](index.html) and follow the [worked scenario](docs/usage.md#a-worked-interaction). The default state is `0/9 FILLED`. The included fixture expects `#summary` to report `2/9 FILLED`. See the full [usage walkthrough](docs/usage.md) for the exact action sequence.

## Install or embed

From the collection checkout:

```sh
npm pack ./courtyard-layout --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-courtyard-layout-0.1.0.tgz --ignore-scripts
```

The code-only GitHub Packages command, once the corresponding version is visibly published, is:

```sh
npm install @brajesh31-dev/bleach-courtyard-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

See [integration](docs/integration.md) for an actual iframe snippet and asset/folder requirements. Source fan illustrations are excluded from the code-only software package. GitHub registry authentication details are in the [collection installer guide](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md).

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
