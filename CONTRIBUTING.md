# Contributing

The collection welcomes independently useful improvements to controls, accessibility, documentation, visual consistency and testing.

1. Confirm a real problem in the current main-branch version, and use fictional test data.
2. Describe the interaction or documentation change. Preserve the unofficial fan-project attribution and original-code-only license.
3. Work in a local checkout (or contributor fork), keeping the upstream repository's single `main` branch. Each commit must change exactly one genuine path. Avoid generated padding, mechanical duplicates or rewriting history.
4. Run the component-specific browser scenario, all contract checks and applicable packaging/Pages checks.
5. Provide exact reproduction and verification results in the pull request. Independent review is required where applicable; do not self-approve or bypass protections.

See [architecture](docs/ARCHITECTURE.md), [testing](docs/TESTING.md) and [release process](docs/RELEASE.md). For security findings, follow [private reporting](SECURITY.md).

## What makes a useful change

A component contribution should solve a demonstrable need. A changed illustration alone does not create a new interactive control. Propose a meaningful native control interaction, validation improvement, keyboard behavior, rendering correction, documented integration, actual test or maintenance fix. Avoid repeated templates with nothing specific to the implementation. For documentation, use source, fixture and observed behavior; distinguish an intended feature from a verified one.

Example: changing Garden Tile Pattern's mirrored placement requires understanding the opposite-row mapping and whole-array undo history. Inspect [its actual data contract](garden-tile-pattern/docs/data-contract.md), interaction test and sample. A change to the calculation needs an assertion at a specific mirrored location, not just a generic screenshot.

## Review sequence

- Reproduce or substantiate the need against the current revision. Check existing issues without inventing new reports or overlooking a valid one.
- Identify the smallest meaningful changed paths and retain original software/art attribution. If a change requires multiple files, commit each independently changed file separately and verify the coherent final tree.
- Update affected metadata, actual selector fixtures and tests if the implemented behavior changes. Preserve the source package and code-only distribution boundary.
- Run the real local entry point, specific contract/browser test and executable fixture. Run broader tests when touching gallery, packaging, workflow, shared docs or underlying security policy.
- Describe exact changed behavior, test commands/results and any limitations. Provide review evidence rather than self-approving, forcing a merge or bypassing branch rules.

See [interaction patterns](docs/INTERACTION_PATTERNS.md) for reusable concepts, [issue triage](docs/ISSUE_TRIAGE.md) for defect reports, and [workflow runbook](docs/WORKFLOW_RUNBOOK.md) for release and CI checks. Do not report a package as published unless the registry and exact version were verified.

## Edition and code review scope

Keep illustrated source and historical v0.1.0 unchanged. The deferred original JS/CSS-only v0.1.1 scope holds Archive Curator and School Attendance; other 23 technical candidates and umbrella require reviewed declarations/docs/license/metadata, no markup/art/examples or franchise data. Source-side rich examples remain independent. Do not invoke legacy publisher or treat source fallback as installed evidence. No actual npm staging/submission now.
