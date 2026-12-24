# Maintainer practices

The GitHub repository owner listed in CODEOWNERS is responsible for project stewardship. Triaging issues means reproducing and prioritizing genuine needs, not creating or closing artificial issues. Maintain main only, with one real changed path per commit. Do not bypass independent review or branch protections.

Review changes to workflows, package staging and security tools carefully. Set About links to the live gallery, keep descriptions accurate, and verify Pages/releases/package status after changes rather than treating workflow dispatch as proof.

The community can raise genuine issues and suggest improvements through the structured forms. See the security policy for private reporting.

## Stewardship by evidence

Keep an issue's state honest. A report is resolved only when a real failure was understood and corrected, and an appropriate test establishes the correction. Do not fabricate issue counts, close a valid report without implementation, or attempt to inflate activity using empty commits. The repository owner reviews the quality and scope of changes rather than treating the number of files as a success metric.

For a new component defect, identify the entry path and compare the source, actual fixture and browser scenario. Record expected versus actual output and the one independently meaningful file change. A correction affecting several files can be divided into real one-path commits that build a coherent final tree. Never rewrite prior remote history as a substitute for a clear review trail.

## Priorities and incident boundary

1. Potential exposure of credentials or user data: do not discuss working exploit details in a public issue; follow the private security policy, contain the affected workflow or artifact, and verify what actually happened.
2. Broken deployment or package integrity: preserve last known good evidence, examine the exact run/commit, and investigate before re-dispatching. Do not overwrite published package versions.
3. Functional bugs and accessibility failures: reproduce the native controls and visible state; fix meaningful behavior and verify again. Include keyboard/focus or relevant browser evidence.
4. Documentation inaccuracies and polish: correct a misleading state model, command or visual guide when the actual behavior is known. Keep screenshots/design references consistent with software that exists.

## Publishing review checklist

- GitHub repo remains public and its only branch is main; no forced rewrite or disabled protections just to make an upload succeed.
- About description states actual count, unofficial theme and verified features; the website link targets the working project-specific Pages address.
- The current source revision has passed the real gates. Inspect both status and output; workflow dispatch alone proves neither deployment nor package availability.
- Manual release tag identifies the exact verified main revision. Verify the code-only assets and checksums; automatic GitHub source archives of a public repo may still contain the source fan art.
- GitHub Packages are the scoped code-only version, never a public npmjs.org upload. Confirm the version, integrity, access visibility and included usage before declaring complete. Do not incur charges just to publish.
- Security and private reporting are verified in actual GitHub settings; a markdown file doesn't turn on a site feature. Never close an alert just because a general dependency audit passed.

Use the [issue triage guide](ISSUE_TRIAGE.md) for reproducible reports and the [workflow runbook](WORKFLOW_RUNBOOK.md) for job-by-job evidence.
