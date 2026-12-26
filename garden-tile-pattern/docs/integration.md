# Garden Tile Pattern: integration and installation

[Source entry](../index.html) · [Contracts](data-contract.md) · [Examples](../examples/index.html) · [Collection installation](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md)

## Option A: serve the illustrated source

From the collection root, run:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8080/garden-tile-pattern/`. The component uses its sibling HTML, JS, CSS and asset. It needs no framework or runtime npm dependency. An HTTP origin is needed for the worked example, which loads a relative JSON fixture and manipulates the real iframe. In a static host with the component folder beside your page, use:

```html
<iframe src="garden-tile-pattern/index.html"
        title="Garden Tile Pattern interactive panel"
        style="width:100%;min-height:760px;border:0"></iframe>
```

Keep a titled iframe and allow scrolling if host content needs it. The surrounding example expects same-origin access to the iframe document; the standalone panel itself does not need access from your page. Do not load untrusted third-party pages into the fixture harness.

## Option B: install the package

Build a historical illustrated local source archive from a clone (not the v0.1.1 code-only preview), then install it in an existing npm project (replace the path to the archive with its actual location):

```sh
npm pack ./garden-tile-pattern --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-garden-tile-pattern-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 software-only preview

Historical v0.1.0 source and release/package records remain unchanged. The separate planned v0.1.1 code-only preview includes exact eligible original JS/CSS, existing vetted type-only DOM declarations, package metadata and original-software notices. It excludes HTML, all artwork, neutral SVG replacements, examples and named fixtures. Consumers supply compatible authorized native markup; types are declarations, not exported runtime APIs.

After actual verified v0.1.1 availability and registry authentication, the conditional command is:

```sh
npm install @brajesh31-dev/bleach-garden-tile-pattern@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a claim of current v0.1.1 publication. Public npm preparation is separate and actual npmjs.org submission is deferred.

The illustrated source still uses companion HTML/JS/CSS and original art. Its immediately invoked script expects a compatible document, not a module with an import API, custom element, runtime exports or custom events. A separate eligible code-only package provides no source HTML or artwork; supply appropriately authorized markup and preserve the actual native events and selectors.

## State and event integration

Initial observed summary: `0/16 TILES`. See the component-specific [state model](data-contract.md#state-model) for field and transition semantics. Rather than modifying private state through global variables, automate the same controls using the exact [fixture actions](../examples/scenario.json) and inspect the [target](data-contract.md#observable-contract). Native input/select/change events are significant; setting a value without notifying the appropriate handler will not update the output. The same-origin example permits reproducible snapshots but is not a network API.
