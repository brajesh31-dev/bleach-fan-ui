# Archive Exhibit Poster: integration and installation

[Source entry](../index.html) · [Contracts](data-contract.md) · [Examples](../examples/index.html) · [Collection installation](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md)

## Option A: serve the illustrated source

From the collection root, run:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8080/archive-exhibit-poster/`. The component uses its sibling HTML, JS, CSS and asset. It needs no framework or runtime npm dependency. An HTTP origin is needed for the worked example, which loads a relative JSON fixture and manipulates the real iframe. In a static host with the component folder beside your page, use:

```html
<iframe src="archive-exhibit-poster/index.html"
        title="Archive Exhibit Poster interactive panel"
        style="width:100%;min-height:760px;border:0"></iframe>
```

Keep a titled iframe and allow scrolling if host content needs it. The surrounding example expects same-origin access to the iframe document; the standalone panel itself does not need access from your page. Do not load untrusted third-party pages into the fixture harness.

## Option B: install the package

Build an illustrated archive from a clone, then install it in an existing npm project (replace the path to the archive with its actual location):

```sh
npm pack ./archive-exhibit-poster --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-archive-exhibit-poster-0.1.0.tgz --ignore-scripts
```

The historical v0.1.0 illustrated source and registry records remain unchanged. The separately proposed v0.1.1 exact code-only artifact is subject to individual eligibility and verification and includes original JS/CSS, vetted existing type-only declarations and required package metadata/license/notices, not the host HTML, raster/neutral artwork, illustrated examples or source presentation assets. Supply compatible independently authorized same-origin markup and decoration. Planned subpaths are browser script `.` or `./script.js`, CSS `./style.css` and type-only declarations `./types`; umbrella equivalents `./archive-exhibit-poster`, `./archive-exhibit-poster/style.css`, `./archive-exhibit-poster/types`. No runtime class or mount API is exported, and the browser JS must not execute at Node import time. Public npm submission remains deferred; new publication is not asserted.

Only after the exact eligible v0.1.1 artifact is visibly published and the appropriate registry access is available, use:

```sh
npm install @brajesh31-dev/bleach-archive-exhibit-poster@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, JS, CSS and assets. Preserve that layout in source and retain the rights notice; any separately reviewed code-only distribution has a different artifact boundary.

## State and event integration

Initial observed summary: `POSTER READY`. See the component-specific [state model](data-contract.md#state-model) for field and transition semantics. Rather than modifying private state through global variables, automate the same controls using the exact [fixture actions](../examples/scenario.json) and inspect the [target](data-contract.md#observable-contract). Native input/select/change events are significant; setting a value without notifying the appropriate handler will not update the output. The same-origin example permits reproducible snapshots but is not a network API.
