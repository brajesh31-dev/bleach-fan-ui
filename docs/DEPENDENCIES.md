# Dependency policy

All 26 production package manifests have no runtime dependencies. The development-only Playwright version is pinned in tools/test-runtime/package.json and its lockfile; CI installs with npm ci. Browser installs run only for local first-party test pages. Compare releases and advisories before updating.

The scheduled read-only security workflow audits the development lock without silently fixing files or opening automated update branches. The project intentionally retains one upstream main branch; avoid enabling autonomous version-update PRs that create additional upstream branches. Prefer independently assessed, one-path commits with genuine test results. Dependabot alert visibility and private vulnerability reporting are repository settings and need independent verification.

Consult [GitHub Advisory Database](https://github.com/advisories), [Playwright releases](https://github.com/microsoft/playwright/releases) and [official npm audit guidance](https://docs.npmjs.com/cli/v11/commands/npm-audit).

## Runtime versus test-time dependencies

The production manifests intentionally contain no regular, optional, peer or bundled runtime dependencies: all 26 entries are independent static HTML/CSS/JS assets. They have no install/postinstall/prepublish lifecycle behavior. The [security verifier](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/tools/verify-security.cjs) asserts these properties; adding a dependency changes the maintenance model, archive assumptions and trust boundary.

The development test runtime is intentionally separate under tools/test-runtime. Playwright is pinned to an exact version and the lock carries integrity information for Playwright and Playwright Core. CI uses npm ci, ignoring lifecycle scripts and with audit/fund output disabled during installation. The managed browser itself is installed separately through Playwright's Chromium shell-only command and is not one of the shipped UI dependencies.

## Review procedure for a genuine advisory or new release

1. Identify the affected package, installed version and evidence. Confirm whether the issue concerns test tooling, workflow dependency, the browser, or shipped source. Check the authoritative advisory and release information rather than assuming all repositories are affected.
2. If a fixed development version exists, choose a version with the required fix and test compatibility. Do not run broad automatic audit fixes without reviewing every changed dependency.
3. Update the manifest/lock consistently in separate genuine file commits on main as required by the project. Final integrated verification must pass. Do not open artificial version PR branches or manufacture an issue merely to close it.
4. Run npm ci and the audit against the locked development runtime. Document the output/time and any real network limitations; a failed audit is not the same thing as zero vulnerabilities.
5. Run contracts, actual browser and examples, source packages and code-only checks. Review the actual Pages and release workflow results after deployment.

The scheduled security review is read-only and does not silently create a branch, change the lock or publish an artifact. Repository alert switches are independent of source files; a maintainer verifies that Dependabot alerts and relevant security settings remain available. Automatic fix/version PRs can create additional branches; use reviewed fixes consistent with the one-main rule rather than disabling detection.

## Workflow dependency and credential policy

Workflow actions are pinned to commits rather than floating tags. Update pins only from actual trusted release records and inspect changed permissions and behavior. The Pages verify job needs source read permissions; deploy requires Pages and id-token write only in its deployment job. Release and GitHub registry workflows are separate manual dispatch jobs with explicit inputs; credentials are not stored in package manifests. Review a change involving release, staging or package publishing as potentially more consequential than a color-token edit.

[Threat model](THREAT_MODEL.md) documents residual risks; [workflow maintenance](WORKFLOW_RUNBOOK.md) documents what to verify before and after a permission or dependency change.
