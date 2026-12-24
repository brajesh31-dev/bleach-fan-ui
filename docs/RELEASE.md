# Release process

The only upstream branch is main. A release tag marks an exact verified commit; a tag is not another branch. Do not create releases from unverified revisions or overwrite an existing version.

1. Run source, browser, example, security and archive checks; review changelog and scope of license.
2. Dispatch "Publish verified code-only release" manually from main after the checks pass. The workflow stages code-only packages, validates each archive, creates checksums, and creates a GitHub release at the exact commit (v0.1.0 for the first candidate).
3. Confirm the release tag, asset count and checksums on GitHub.
4. Dispatch "Publish code-only GitHub Packages" manually from main. It validates staged archives and checks registry state before publishing; matching already-existing archives may be skipped on a retry, differing archives fail. No public npm registry publish.
5. Verify package metadata/visibility, version and actual install with authorized credentials. Never claim publication before verification.

The code-only registry archives exclude fan WebPs and use neutral geometric SVGs. The underlying anime IP and illustrations remain excluded from MIT.
