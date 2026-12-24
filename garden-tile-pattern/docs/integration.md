# Garden Tile Pattern: embedding

After cloning the collection, serve its root over local HTTP and open `garden-tile-pattern/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="garden-tile-pattern/index.html" title="Garden Tile Pattern interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./garden-tile-pattern --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-garden-tile-pattern-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/bleach-garden-tile-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).
