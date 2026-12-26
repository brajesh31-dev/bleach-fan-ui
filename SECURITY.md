# Security policy

## Supported versions

The current maintained release line is 0.1.x. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/bleach-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Reporting checklist

Use the affected component and exact revision/package version; provide a minimal description of the security boundary, observed impact and safe reproduction with synthetic sample data. If the issue affects an artifact, identify the expected filename, version and integrity discrepancy without sharing sensitive file contents. Avoid posting credentials, private material, working exploit instructions or unrelated system details. The maintainer can ask for additional narrowly scoped information using the private reporting route.

Do not attempt unauthorized tests against real GitHub accounts, third-party services, unrelated hosts or real data. This repository's local components, own deployment artifact and source/test environment are the relevant project scope. A report based solely on a generic automated warning is worth investigating but is not evidence of confirmed exploitation.

## Review and remediation

A maintainer should first distinguish a runtime defect from a report about test tooling, packaging, hosting or a malicious external modification. Review the currently affected revision rather than assuming the latest development version represents deployed or published code. If a release is affected, determine which exact version was shipped and whether the report applies to neutral code-only or illustrated source.

When a legitimate fix is available, implement and review real changes, run appropriate browser/contract/security/package verification, and ensure the final affected artifact is actually deployed when distribution is required. Keep one main branch and independently meaningful one-path commits; security alerts should remain visible and issue closure should reflect genuine resolution. Do not dismiss a report simply because the dependency advisory audit is clean.

The collection maintains a read-only scheduled source/dependency audit workflow. This is a safeguard against specific source and manifest problems and matching advisory data, not a penetration test. Source package manifests are guarded against direct publication; historical neutral staging substituted art and validates archive paths, explicit offline installation and integrity. Manual release/registry jobs use limited workflow privileges. Repository settings, current GitHub alert counts and package visibility are independent and need actual verification.

## Sensitive data and credentials

The local component forms are fictional demonstrations and should not be used for private records. Export actions produce a user-requested local download, not a transmission to a backend. GitHub registry credentials belong in the authorized environment or temporary CI configuration, never in source, issues, examples or logs; use least-privilege permission. Do not commit tokens even for an example.

If you believe a token or private archive was exposed, use the verified private report route and provide only the relevant scope and affected identity; do not repeat its contents in public. See the [threat model](docs/THREAT_MODEL.md) for boundaries, [dependency policy](docs/DEPENDENCIES.md) for update procedures, [privacy guide](docs/PRIVACY.md) for local export behavior, and [workflow runbook](docs/WORKFLOW_RUNBOOK.md) for evidence checkpoints.

## Candidate-specific source and archive safeguards

Archive Curator includes named identities and a CSS artwork atlas; School Attendance embeds named records. Both stay source-only under proposed v0.1.1. Exclude all markup, original/neutral art, examples and held code from candidate, and audit exact original JS/CSS and existing declarations, code docs/license and metadata. Source fixture assets are separate. Verify installed runtime URLs and response bytes against approved source; reject source fallback. Historical v0.1.0 versions are immutable; actual npm staging/polling/publication is deferred. Do not invoke the historical publisher or change protections.
