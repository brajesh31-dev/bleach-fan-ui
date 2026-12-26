# Archive Curator: integration and installation

[Source entry](../index.html) · [Contracts](data-contract.md) · [Examples](../examples/index.html) · [Collection installation](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md)

## Option A: serve the illustrated source

From the collection root, run:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8080/archive-curator/`. The component uses its sibling HTML, JS, CSS and asset. It needs no framework or runtime npm dependency. An HTTP origin is needed for the worked example, which loads a relative JSON fixture and manipulates the real iframe. In a static host with the component folder beside your page, use:

```html
<iframe src="archive-curator/index.html"
        title="Archive Curator interactive panel"
        style="width:100%;min-height:760px;border:0"></iframe>
```

Keep a titled iframe and allow scrolling if host content needs it. The surrounding example expects same-origin access to the iframe document; the standalone panel itself does not need access from your page. Do not load untrusted third-party pages into the fixture harness.

## Option B: install the package

Build a historical illustrated local source archive from a clone (not the v0.1.1 code-only preview), then install it in an existing npm project (replace the path to the archive with its actual location):

```sh
npm pack ./archive-curator --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-archive-curator-0.1.0.tgz --ignore-scripts
```

### Separate v0.1.1 software-only preview

This chapter is held source-only from the new v0.1.1 original-code-only preview: exact source JS contains named franchise identities and CSS hardcodes fan-inspired portrait artwork. Existing illustrated source and historical v0.1.0 artifact records are unchanged; no new package installation command is supplied. Do not strip, replace, or reproduce the portrait/data to bypass this hold. Actual public npm submission is deferred.

The illustrated source still uses companion HTML/JS/CSS and original art. Its immediately invoked script expects a compatible document, not a module with an import API, custom element, runtime exports or custom events. This chapter is held and has no new v0.1.1 code-only package. Preserve the illustrated source and actual local native events.

## State and event integration

Initial observed summary: `0/5 ASSIGNED`. See the component-specific [state model](data-contract.md#state-model) for field and transition semantics. Rather than modifying private state through global variables, automate the same controls using the exact [fixture actions](../examples/scenario.json) and inspect the [target](data-contract.md#observable-contract). Native input/select/change events are significant; setting a value without notifying the appropriate handler will not update the output. The same-origin example permits reproducible snapshots but is not a network API.
