# School Attendance

![School Attendance original fan-inspired illustration](assets/school-attendance.webp)

Mark fictional class attendance and save a local attendance snapshot as JSON. This independent interactive panel uses browser-native controls and a local visual model; there is no framework, external service or account requirement.

**Category:** School · **Version:** 0.1.0 · [Live panel](https://brajesh31-dev.github.io/bleach-fan-ui/school-attendance/) · [Runnable worked example](examples/index.html)

## Start here

Open [the standalone component](index.html) and follow the [worked scenario](docs/usage.md#a-worked-interaction). The default state is `0/5 PRESENT`. The included fixture expects `#summary` to report `5/5 PRESENT`. See the full [usage walkthrough](docs/usage.md) for the exact action sequence.

## Install or embed

From the collection checkout:

```sh
npm pack ./school-attendance --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-school-attendance-0.1.0.tgz --ignore-scripts
```

The historical illustrated v0.1.0 source/registry records remain unchanged. This component is held out of the separately reviewed v0.1.1 code-only release because its original runtime contains franchise character names. No new component registry install is offered; do not infer eligibility from the absence of raster artwork. Preserve the existing source and rights notice; public npm submission remains deferred.

See [integration](docs/integration.md) for an actual iframe snippet and asset/folder requirements. Illustrated source and independently reviewed software distributions have distinct rights boundaries. GitHub registry authentication details are in the [collection installer guide](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md).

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
