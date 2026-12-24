# Installation

## Illustrated source

Clone the public repository and start a local static HTTP server from its root:

```sh
git clone https://github.com/brajesh31-dev/bleach-fan-ui.git
cd bleach-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`. The default gallery searches and previews independent panels. A component HTML file may also be opened directly; local fixture examples require HTTP. No build step or authentication is required.

For local archives, from the repository root:

```sh
npm pack ./archive-curator --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-archive-curator-0.1.0.tgz --ignore-scripts
```

For the umbrella illustrated package replace `./archive-curator` with `.` and use the corresponding archive filename.

## GitHub Packages (code-only edition)

Only when the release and package version are visible in GitHub, configure npm authentication with a GitHub classic PAT with the minimum `read:packages` permission to your local environment. Do not enter the token in project source or share it. In your user-level npm configuration use an environment-variable reference, not a literal token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set NODE_AUTH_TOKEN privately by your normal secret-management approach and run:

```sh
npm install @brajesh31-dev/bleach-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/bleach-archive-curator@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Every component has its exact command in the catalog and its README. Use the installed HTML, CSS and JS together; this is static software, not a framework module with an import API. The registry package contains neutral decorative art; browse Pages for the unofficial illustrated version.

[Official authentication details](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).

## Choose the correct installation route

| Situation | Recommended route | Requires network? | Result |
| --- | --- | --- | --- |
| Exploring the live unofficial fan project | GitHub Pages URL | Yes, to load public Pages | Illustrated interactive gallery |
| Working from your own downloaded or cloned source | Local static server | No, once all files are present | Illustrated gallery, components and executable fixtures |
| Reusing a single component from a local archive | npm pack/install with offline flags | No, if archive is available | Installed static component folder |
| Reusing original code without fan artwork | GitHub Release code-only tarball | Only to obtain archive | Neutral decoration, original software |
| Installing a published version by npm name | GitHub Packages after version and access verification | Yes, registry access | Code-only package installed under node_modules |

Use a modern browser with native HTML inputs, CSS and JavaScript enabled. Node/npm are development and packaging tools, not requirements for opening the static runtime. The test workflow uses a pinned Playwright dependency and managed Chromium separately from the component itself.

## Reproducible one-panel local archive

Run from the collection checkout to create the archive in a separate, writable folder. Keep source and output distinct so generated archives are not committed:

```sh
mkdir -p /tmp/bleach-example-archives
npm pack ./scroll-index --offline --ignore-scripts --pack-destination /tmp/bleach-example-archives
mkdir -p /tmp/bleach-consumer
cd /tmp/bleach-consumer
npm install --offline --ignore-scripts --no-audit --no-fund /tmp/bleach-example-archives/brajesh31-dev-bleach-scroll-index-0.1.0.tgz
```

Use an empty, temporary directory or a project you own. The package's entry is the HTML page; the package is not an ES module or React library. For a local demonstration of the installed static source:

```sh
cd /tmp/bleach-consumer/node_modules/@brajesh31-dev/bleach-scroll-index
python3 -m http.server 8080 --bind 127.0.0.1
```

Open the root of that local server; choose Garden then search A04. This is the same interaction described in [Scroll Index usage](../scroll-index/docs/usage.md). Separately, open examples/ over HTTP to exercise the fixture harness. Do not run an arbitrary script from a package; source archives have no runtime lifecycle scripts.

## When installing from the GitHub registry

GitHub registry authentication is distinct from the public visibility of the package. Public package status is not proof of anonymous npm authentication; check the official registry documentation. Keep authentication configuration outside source checkout, avoid copying shell history or tokens to an issue, and use a least-privilege read:packages token under your own account.

Examples in the component catalog show the actual package name and exact version. If npm reports 404, verify both the owner's package page and the version first; do not switch the endpoint to registry.npmjs.org. If it reports 401/403, inspect authorized access and token scope without sharing credentials. A package candidate that has been packed and installed locally is not yet a published registry version.

## Hosting and file paths

Deploy each static component with its sibling CSS, JS and matching asset directory. Gallery paths are project-relative, so serving beneath a site subdirectory is supported provided the projected folder structure is preserved. When embedding a component from your own static site, use a relative titled iframe, or explicitly serve the component folder. The fixture harness tests a same-origin frame; it cannot inspect cross-origin pages. A browser loading a bare file URL can often run the standalone HTML but may block JSON fixture fetches. Use HTTP rather than trying to turn off browser origin safeguards.

## Install verification

Confirm the intended edition and exact file set (HTML, named CSS/JS and associated artwork or neutral SVG). Try the component's documented sample and compare actual output. Do not substitute clicking a picture for an interaction test. To verify a maintainer archive, compare its SHA256 against the release manifest from the same tagged commit; the [package guide](PACKAGES.md) distinguishes integrity evidence from availability and licensing.

A standalone archive contains its own component documents, examples and tests, but not the full parent collection guides or shared tools. Component documentation therefore links collection-wide guides to the public repository. Commands referencing tools/ must be run from the source checkout; standalone runtime operation remains offline.
