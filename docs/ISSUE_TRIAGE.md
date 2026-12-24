# Issue triage, reproduction and verified resolution

This collection's issue forms and security reporting are intended for genuine defects, accessibility problems and meaningful feature requests. A high file/issue/commit count is not a maintenance goal by itself.

## Choose the appropriate route

- Reproducible component or gallery bug: [bug issue form](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/ISSUE_TEMPLATE/bug.yml) or the repository's issue chooser. Include exact slug, source/package edition, revision and observed behavior.
- Accessibility problem: [accessibility form](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/ISSUE_TEMPLATE/accessibility.yml), including keyboard/assistive-tech details that affect the reported behavior.
- Feature request with a clear user need: [feature form](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/ISSUE_TEMPLATE/feature.yml); explain meaningful benefit and independent use. Avoid requests whose only effect is visual padding.
- Suspected security vulnerability or private exposure: [security policy](../SECURITY.md) and private report channel. Do not post credentials, private records or working attack details to an issue.

## Reproduction card

Collect only relevant non-sensitive facts:

| Item | Example |
| --- | --- |
| Component and URL/path | garden-tile-pattern/index.html |
| Revision and edition | exact tested main SHA, illustrated source or code-only distribution |
| Reproduction | fresh page, Mirror on, activate first tile |
| Expected behavior | Tile 1 and Tile 13 become ivory, 2/16 TILES |
| Observed behavior | describe exact discrepancy, not guesses |
| Environment | browser version, viewport, keyboard or pointer, reduced-motion setting |
| Existing test | component's interaction.cjs and fixture scenario |

This isolates the problem more effectively than sharing a generic screenshot or synthetic issue count. Run the documented standalone example before suspecting a gallery-specific problem. If standalone succeeds but the preview fails, inspect iframe/gallery paths. If the source works but installed package doesn't, inspect actual archive contents and stage replacement. If a sample says PASS despite wrong end behavior, its expected assertion may be too weak; add a precise behavior regression.

## Resolve legitimately

1. Reproduce against the actual current code. Separate stale artifacts, environment setup, behavior defects, and design requests.
2. Identify the root cause and independently implement the requested meaningful improvement. Never close a real unresolved issue as though it has been fixed.
3. Check the changed path, related contracts/docs/examples and package impact. Build separate one-path commits for distinct edits without rewriting remote history.
4. Execute source checks, targeted actual browser scenario, full relevant final checks, and independent review where applicable. For an accessibility defect include real manual confirmation if automation doesn't cover the behavior.
5. Verify the deployed revision or published package if its release is part of the requested outcome. A local fix without publication is not a verified live resolution.
6. Close or link the issue only after evidence aligns with what was requested, and record a concise real summary of what changed and any limitations.

Do not create artificial issues merely to generate activity, duplicate PRs to inflate counts, or merge without inspection. If no genuine issue is reported, keep issue counts honest; a zero-issue state requires no invented closure.

## Example of a useful regression

If Scroll Tags duplicate insertion were reported, reproduce Add tag twice with Garden. Inspect the unchanged summary 1 TAGS and the role=status message, then export and parse the actual local file. The expected JSON is exactly one string Garden. That is meaningful evidence of the set invariant plus file behavior. Do not merely verify a button click handler is present or assert image dimensions.

For dependency alerts, use [dependency policy](DEPENDENCIES.md) and [threat model](THREAT_MODEL.md), keeping alert detection separate from actual remediation. See [workflow runbook](WORKFLOW_RUNBOOK.md) for deployment/package failures.
