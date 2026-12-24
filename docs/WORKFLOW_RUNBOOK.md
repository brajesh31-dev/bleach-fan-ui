# Workflow maintenance and publication runbook

The repository keeps one upstream main branch and genuine single-file commits. The automation workflow definitions are deliberately focused on distinct purposes; unrelated deployment templates are not included just to increase file counts.

## Four current workflows

| Workflow | Trigger | Job privileges and gate |
| --- | --- | --- |
| [gallery.yml](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/workflows/gallery.yml) | push to main, pull_request verification, manual | verify read-only source, contract/security, managed Playwright browser, real interactions and examples, offline source packages, Pages artifact and examples; deploy only on main, with pages and id-token writes |
| [security.yml](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/workflows/security.yml) | schedule, manual, selected main dependency/security path pushes | read-only source policy and locked advisory audit |
| [release.yml](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/workflows/release.yml) | manual confirmation only | source, lock audit, browser, examples, source and code-only stage checks before contents-write release publication at exact main |
| [packages.yml](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/workflows/packages.yml) | manual confirmation only | same evidence then packages-write only, GitHub scoped registry, exact integrity verification |

GitHub-hosted workflow execution verifies the pinned managed browser install step separate from any local fallback. Use the current workflow files, not a stale command from an older commit, when assessing a run.

## New change and deploy verification

Check the actual branch head and exact integrated tree locally before remote publication. Each commit changes one genuine path; when there are interdependent paths, assess the coherent final integrated state. Do not bypass protections or force-update a remote history. A detached object-chain publication must be reviewed and fast-forwarded only with expected current main lease, without creating another branch. This avoids repeatedly triggering CI on partial revisions.

After publication, find the Actions run for that exact head. Review both verify and deploy jobs; upload-pages-artifact is not the deployment itself. Confirm the Pages URL, actual runtime and example paths, and that the served artifact reflects the tested source. If deploy fails after verification, examine its Pages/environment permissions and actual response, do not infer a code failure simply from a hosting error.

## Security review

The scheduled read-only review detects matching known advisories in locked dependencies and checks runtime manifest/source policy. It does not publish, mutate dependency files or create extra upstream branches. If alert visibility or private reporting is in question, inspect actual repository settings. Do not mistake a clean audit for review of every possible source or hosting vulnerability.

## Explicit publication cases

The release dispatch input must match release-code-only; the package dispatch input must match publish-github-packages. Both are manually initiated from main, not triggered automatically by any push. Before dispatch, confirm exact candidate, code-only artifacts, version availability, GitHub account and included usage. Public package visibility is separate from the archive name; verify it explicitly afterward. Never set an npmjs.org destination or copy a token into a project file. GitHub Actions uses a short-lived token passed in job environment and a temporary config path for registry operations.

Expected release evidence: exact version tag/revision, intended code-only archive count 26, SHA256SUMS and packages.json, and successful tested workflow. The automatic GitHub source archive of a tag is separate and can contain already-public illustrated source; do not portray it as a code-only archive.

Expected registry evidence: each scoped @brajesh31-dev version, verified SHA512 integrity and desired public visibility confirmed at actual package record. A currently staged local candidate or successful dispatch click is not proof of publication.

## Failure and partial mutation handling

| Failed step | Action |
| --- | --- |
| Browser installer | Check official provider/connection; do not bypass access restrictions. Record local existing-browser results separately from managed CI. |
| Component/example | Isolate slug and width, inspect expected/actual assertion, fix real defect and retest. |
| Security audit | Confirm whether advisory or unavailable service caused failure; unknown is not zero vulnerabilities. |
| Source or code-only pack | Inspect exact tar paths, manifest flags and integrity; stop publication if fan art, secrets or unexpected material present. |
| Release duplicate/tag conflict | Inspect actual tag/assets; never overwrite. Plan a reviewed version decision if bytes differ. |
| Registry authentication or network | Check access and actual version state. Do not retry writes just because a lookup was unavailable. |
| Existing package integrity mismatch | Halt conflicting version; never overwrite. |
| Deployment final step | Verify correct Pages configuration, permission and actual live artifact; preserve last verified state. |

For every release, record current SHA, actual run ID/status, candidate and public version, actual asset count, validation result and any limitations. Use [release guide](RELEASE.md), [package guide](PACKAGES.md), and [issue triage](ISSUE_TRIAGE.md) for detailed diagnostics.
