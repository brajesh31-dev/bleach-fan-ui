# Release process

The only upstream branch is main. A release tag marks an exact verified commit; a tag is not another branch. Do not create releases from unverified revisions or overwrite an existing version.

1. Run source, browser, example, security and archive checks; review changelog and scope of license.
2. Dispatch "Publish verified code-only release" manually from main after the checks pass. The workflow stages code-only packages, validates each archive, creates checksums, and creates a GitHub release at the exact commit (v0.1.0 for the first candidate).
3. Confirm the release tag, asset count and checksums on GitHub.
4. Dispatch "Publish code-only GitHub Packages" manually from main. It validates staged archives and checks registry state before publishing; matching already-existing archives may be skipped on a retry, differing archives fail. No public npm registry publish.
5. Verify package metadata/visibility, version and actual install with authorized credentials. Never claim publication before verification.

The code-only registry archives exclude fan WebPs and use neutral geometric SVGs. The underlying anime IP and illustrations remain excluded from MIT.

## Release-readiness matrix

| Stage | Required evidence | What a passing result does not prove |
| --- | --- | --- |
| Source and contract checks | 25 static tests, zero runtime deps and source policy review | Complete vulnerability absence or accessibility conformance |
| Responsive behavior | 75 component + 3 gallery cases at 930/390/320, plus 75 actual embeddings | Every browser or real-world screen-reader experience |
| Illustrated packaging | 26 clean explicitly offline pack/install cases | Registry availability |
| Code-only packaging | 26 staged archive installs, checksums, no fan WebP, stage browser and embedding cases | Actual GitHub release or registry publication before dispatch |
| GitHub Pages | Actual successful deployment at tested commit/verified runtime artifact | Code-only release existence |
| Manual release | Exact tag and expected code-only assets, verified SHA256/SHA512 manifest | Public npm package or registry version |
| GitHub Packages | Exact scoped version, verified registry integrity and intended visibility | Right to redistribute underlying anime material |

## Prepare the candidate

Record the exact main SHA and current version from package.json. The 25 independent manifests and root package must have coherent names and version documentation. Read the changelog and scope of original-code MIT. Run the checklist in [testing](TESTING.md), including independently executing real examples and code-only stage. Do not claim publishing succeeded based on a printed archive filename.

A package lifecycle version is a distribution identity, not merely a tag in README. If a previously published version's bytes differ from the new verified candidate, change the version through legitimate reviewed source changes rather than overwriting an installed version or forcing a tag. Ensure documentation and evidence reflect the resulting exact candidate.

## Dispatch the correct GitHub action

The [release workflow](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/workflows/release.yml) and [packages workflow](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/workflows/packages.yml) are separate manual dispatches with typed confirmation values. Their jobs use the current main ref and require successful source/contract checks, locked dependency advisory audit, actual browser/embedding cases, offline illustrated packaging, then code-only stage and its browser/embedding checks. The dispatch target must be verified in GitHub: the workflow itself does not authorize a publication to another repository.

The release workflow creates the version tag only if not already present as a release. Attachments are the 26 code-only .tgz archives, SHA256SUMS and packages.json. GitHub may automatically expose source ZIP/tar archives for the tag containing already-public source art; those are not the code-only approved distributable assets and the software-only license does not grant art rights.

The packages workflow uses a temporary runner-only npmrc with an environment-variable token reference and scopes writes to the GitHub registry. It compares existing version integrity before publishing and checks matching actual registry integrity afterward. There is no npmjs.org publication. Public package visibility must be verified separately after actual creation; no spend is authorized.

## Recovery and partial success

If a test or advisory audit fails, stop the publication and diagnose. If GitHub Actions reports a package or release error after a mutation may have completed, inspect the actual release tag/assets or package version before triggering another workflow. Do not blindly re-dispatch. A matching already-published archive may be recognized as completed; an existing differing integrity is a conflict requiring reviewed version changes, not an overwrite.

Record the final SHA, release version, workflow run, verified artifact count and known limitations. Keep Pages, release and registry status separate in the report. See [workflow runbook](WORKFLOW_RUNBOOK.md) for a more granular failure matrix.
