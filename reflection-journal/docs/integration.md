# Reflection Journal: embedding

After cloning the collection, serve its root over local HTTP and open `reflection-journal/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="reflection-journal/index.html" title="Reflection Journal interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./reflection-journal --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-reflection-journal-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/bleach-reflection-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).
