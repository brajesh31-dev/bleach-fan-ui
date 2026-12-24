# Threat model

Trust boundary: static UI and same-origin fixture files versus browser host, hosting service, package installer and developer test runtime.

| Risk | Control | Verification |
| --- | --- | --- |
| User text interpreted as script | DOM textContent / native control APIs | source safeguards + interaction tests |
| Unexpected external communication | no runtime network API; local examples use relative fixture fetch | static search against runtime functions |
| Accidental fan artwork publication under software license | raw source private, code-only staging and explicit GitHub registry | manifest/archive validation |
| Dependency drift | exact lock with integrity, audit, no production dependencies | development dependency review |
| Workflow credential overreach | least-privilege workflow jobs, pinned checkouts, no persisted credentials | workflow review |
| Broken release or asset | actual responsive tests, clean offline archive installs, exact Pages asset checks | CI gates |

Residual risks include browser/hosting vulnerabilities, malicious forks or changes, newly reported dependencies and human review mistakes. Do not execute untrusted forks with secrets. Report genuine security issues privately; do not disclose exploit details in public.
