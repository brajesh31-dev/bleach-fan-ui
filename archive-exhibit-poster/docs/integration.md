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

For the public code-only GitHub Packages distribution, authenticate to GitHub's registry as described in [installation](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md) and check that version 0.1.0 is actually published before use:

```sh
npm install @brajesh31-dev/bleach-archive-exhibit-poster@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The installed package is not a JavaScript module with a supported import API: serve or copy the complete package-relative runtime directory, including its own artwork/fallback and styles. Illustrated source does not convey an anime-art license. The staged distribution replaces WebP art with neutral original geometric SVG decoration.

## State and event integration

Initial observed summary: `POSTER READY`. See the component-specific [state model](data-contract.md#state-model) for field and transition semantics. Rather than modifying private state through global variables, automate the same controls using the exact [fixture actions](../examples/scenario.json) and inspect the [target](data-contract.md#observable-contract). Native input/select/change events are significant; setting a value without notifying the appropriate handler will not update the output. The same-origin example permits reproducible snapshots but is not a network API.
