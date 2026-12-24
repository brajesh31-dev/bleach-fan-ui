# Dependency policy

All 26 production package manifests have no runtime dependencies. The development-only Playwright version is pinned in tools/test-runtime/package.json and its lockfile; CI installs with npm ci. Browser installs run only for local first-party test pages. Compare releases and advisories before updating.

The scheduled read-only security workflow audits the development lock without silently fixing files or opening automated update branches. The project intentionally retains one upstream main branch; avoid enabling autonomous version-update PRs that create additional upstream branches. Prefer independently assessed, one-path commits with genuine test results. Dependabot alert visibility and private vulnerability reporting are repository settings and need independent verification.

Consult [GitHub Advisory Database](https://github.com/advisories), [Playwright releases](https://github.com/microsoft/playwright/releases) and [official npm audit guidance](https://docs.npmjs.com/cli/v11/commands/npm-audit).
