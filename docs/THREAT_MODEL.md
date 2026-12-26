# Threat model

Trust boundary: static UI and same-origin fixture files versus browser host, hosting service, package installer and developer test runtime.

| Risk | Control | Verification |
| --- | --- | --- |
| User text interpreted as script | DOM textContent / native control APIs | source safeguards + interaction tests |
| Unexpected external communication | no runtime network API; local examples use relative fixture fetch | static search against runtime functions |
| Accidental fan artwork publication under software license | raw source private, exact candidate allowlist and deferred publication | manifest/archive validation |
| Dependency drift | exact lock with integrity, audit, no production dependencies | development dependency review |
| Workflow credential overreach | least-privilege workflow jobs, pinned checkouts, no persisted credentials | workflow review |
| Broken release or asset | actual responsive tests, clean offline archive installs, exact Pages asset checks | CI gates |

Residual risks include browser/hosting vulnerabilities, malicious forks or changes, newly reported dependencies and human review mistakes. Do not execute untrusted forks with secrets. Report genuine security issues privately; do not disclose exploit details in public.

## Assets and trust boundaries

The collection's runtime accepts native local form values and fictional selections. State sits in each page's closures or DOM; there is no application server that receives entries. The gallery loads its own component pages in a same-origin iframe. The example harness uses a local scenario file and DOM access to that specific frame. It must not be extended into a mechanism for executing untrusted instructions or accessing external frames.

Separate from runtime, the maintainer deals with repository files, dependency manifests, generated archives and workflow credentials. Public GitHub source is not the same as a package registry distribution. The package staging layer is a licensing and supply-chain boundary: manifest flags are changed only in a new output directory, fan WebPs are removed in favor of neutral assets, archive content is checked, and GitHub-only registry destination is asserted.

## Specific failure scenarios and controls

| Area | Example failure | Expected response |
| --- | --- | --- |
| User-entered text | A journal or bulletin value is interpreted as markup | Preserve literal textContent rendering; review source policy and component tests; test using safe synthetic strings |
| Export | A filtered Reflection Journal export unintentionally excludes records, or users misunderstand that all are exported | Verify actual JSON behavior against the documented contract; do not collect real sensitive data |
| Assignment uniqueness | An invalid update duplicates a reader or student | Test affected state invariant and inspect real rendered labels; fix local logic, not a cosmetic counter |
| Archive contents | Fan WebP, secret-bearing file or unwanted dependency appears in a code-only tarball | Do not publish; inspect allowlist/stage and archive paths, re-run installs and SHA validation |
| Workflow trust | Unreviewed workflow changes introduce unnecessary token scope or execute arbitrary content | Inspect pinned action revisions, least privilege and exact dispatch conditions; don't run untrusted modifications with credentials |
| Supply chain | New advisory matches development runtime | Confirm authoritative advisory/version, reviewed fixed update and actual browser regression results; preserve alerts and report unknown scans |
| Hosting | Deployed artifact missing runtime/fixture files | Verify actual Pages projection and bytes; do not declare deployment complete only because upload step ran |
| Public package integrity | Existing version does not match the staged archive | Halt conflicting publication, inspect actual registry integrity and use a legitimate version decision |

## Verification limits

The static source verifier checks 26 production manifests for no runtime deps, lifecycle scripts and private illustrated publish guard; it screens runtime JS for specified risky script/network primitives. It is a useful policy gate, not an execution sandbox, penetration test or proof that all possible dangerous patterns are covered. As a separate measure, behavioral browser cases check real panels and error outcomes; advisory scanning covers known dependency matches at the time of the query.

Browser security, host/network configuration, compromised maintainer accounts, previously unknown vulnerabilities and policy changes remain external risks. The local static server is bound to loopback in documentation, but users can choose insecure hosting options outside the project's control. Do not enter private or real records into fictional examples. Review custom forks before running them and never execute public report code using repository publishing tokens.

## Incident response boundary

Potential credential exposure, compromised artifacts or real privacy issues belong in the private security reporting procedure. Record affected revision, package version, file, scope and verified impact using only needed details. Avoid public disclosure of credentials or working exploit steps. Containment and release decisions require actual owner review; do not delete evidence or overwrite a package version just to remove symptoms. A zero-result dependency audit is not sufficient explanation for an independent runtime report.

Use [SECURITY.md](../SECURITY.md), [privacy](PRIVACY.md), [dependency policy](DEPENDENCIES.md), and [workflow runbook](WORKFLOW_RUNBOOK.md) for related maintainer actions.
