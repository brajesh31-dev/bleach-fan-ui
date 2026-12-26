# Local source and candidate consumer integration

## Illustrated source

Use an authorized source checkout, then serve the repository root via local HTTP:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/. The gallery search and categories select a real local component iframe; the standalone link opens the same chapter document. Retain relative asset/script/style paths. Example scenarios need an HTTP origin for local fixture JSON; no production runtime npm dependency or account is needed.

For an original-source example, open [Archive Curator](../archive-curator/index.html) and inspect its five reader/desk assignments, local uniqueness and Undo. Its named character records and artwork CSS atlas are source dependencies, so it remains held from verified v0.1.1. [School Attendance](../school-attendance/index.html) likewise remains source-only due to named character records. All 25 source controls remain intact.

## Historical v0.1.0 and verified v0.1.1

The earlier neutral geometry/HTML package edition is historical; preserve existing v0.1.0 versions and artifacts. Verified v0.1.1 instead contains reviewed original JS/CSS, audited existing type-only declaration files and approved code-focused docs/license/metadata only. No HTML, WebP, neutral SVG replacements, artwork, examples or held runtime. The 23 eligible controls plus umbrella passed exact review and are public on GitHub Packages.

Public npm staging, login, registry polling/submission remain deferred. Download the specific reviewed GitHub release archive and install that exact artifact in a clean consumer with scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use the actual archive from [verified distribution inventory](STAGING-INVENTORY.md). Alternatively with GitHub Packages authentication, install the public umbrella:

    npm install @brajesh31-dev/bleach-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Individual commands appear in eligible chapter guides. Public npm submissions remain deferred.

## Compatible consumer document

The existing scripts are standalone document-level IIFEs. Inspect the original chapter markup and selector/type/fixture contracts to build compatible host-owned HTML with native control names, fields and output regions. Load the stylesheet and script in the intended document after markup is ready. Keep expected IDs unique; the existing code does not provide multi-instance factory, framework import, custom-element mount or CustomEvent API.

A future code-only consumer must independently supply compatible markup and appropriately licensed assets; the candidate contains no runnable illustrated page. Source markup/art may be used as authorized local verification fixtures outside archive payload. Browser testing should assert actual installed runtime URLs, exact source-approved JS/CSS response bytes, declaration integrity and real visible state changes; source-runtime fallback is not a package pass.

## Troubleshooting

- Blank or partial source: confirm local server root, matching folder paths, native script/style loading and image decoding.
- Example fixture failure: use HTTP, locate actual scenario JSON and ensure the named control is present.
- Unresponsive host field: inspect required ID, native button/input semantics, valid bounds, load order and duplicate IDs.
- Candidate art/HTML missing: intentional. Provide independent compatible host presentation, not held artwork/runtime.
- If GitHub Packages is inaccessible, use the exact reviewed release archive or authorized source. Public npm submissions remain deferred.

The development runtime is pinned and separate. Use an already available compatible Playwright/Chromium setup when available; otherwise document pending browser evidence without retrying blocked installers. See [package editions](PACKAGES.md), [source examples](EXAMPLES.md), [verification](TESTING.md) and [architecture](ARCHITECTURE.md).
