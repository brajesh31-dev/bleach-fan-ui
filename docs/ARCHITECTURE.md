# Architecture

The root gallery builds cards from its chapter catalog, filters by category/search and previews the selected standalone HTML page in a same-origin iframe. Each component keeps its own CSS, script, art and manifest, with no runtime framework or npm dependencies.

The independent component manifest points to DOM contracts, design tokens, example and browser test. The root catalog indexes them. Per-component fixture/contract checks catch mismatched IDs, package names, paths and expected state. The browser runner loads each scenario and checks actual control transitions. Examples load a local fixture, interact with native controls and compare output text; they are not replacements for the deeper scenario tests.

Development-only dependencies are version and integrity locked under tools/test-runtime. Pages assembly copies runtime HTML, CSS, JS, art and executable examples. Release staging is separate and substitutes neutral decoration before packing code-only archives.

See [testing](TESTING.md) and [package editions](PACKAGES.md).

## Runtime, example and development boundaries

| Layer | Entry points | Owns | Does not own |
| --- | --- | --- | --- |
| Collection gallery | [index.html](../index.html), [gallery.js](../gallery.js), [gallery.css](../gallery.css) | Chapter filters, search, one active iframe and navigation | Component model state or package publication |
| Individual panel | Each component's index.html, CSS and JS | Native inputs, page-local state, text/SVG and optional local user downloads | Shared server state, sign-in, network or remote API |
| Example harness | component/examples/index.html and scenario.json | Replaying explicitly declared DOM actions on same-origin iframe and checking expected text | Independent new implementation of the panel |
| Contracts and catalog | [catalog.json](../catalog.json), component.json, contracts/, types/, design/ | Names, source paths, selector IDs, default-state fixtures and design token values | Runtime mutability interface or external data API |
| Maintenance tools | tools/test-components.cjs, test-gallery.cjs, build-pages.cjs, stage-code-packages.cjs | Browser regressions, generated deployment/package outputs and validation | Runtime UI code executed by gallery users |

The gallery chapter array is currently declared in gallery.js, while catalog.json is a separate machine-readable development index. A change that affects a component title, slug, file name or category should therefore check both. Updating only the catalog does not add a live gallery card. The static contract test checks component manifest equality to its catalog row; the gallery browser test checks actual cards and previews.

## Data flow: a search and iframe example

On load the gallery script creates an article for each of the 25 declared chapters. The illustration URL is composed from slug and asset filename; title and description use textContent. Each Try panel action changes the active slug. It updates the iframe source/title, preview title/description and standalone destination; controls on another frame are not copied into the parent document. A button's aria-pressed and card data-active encode the active preview.

Search lowercases and trims the input before comparing it with the joined chapter tuple. A selected category is intersected with that search, so a query outside the current category yields zero visible cards even though the active preview may remain. The filter toggles hidden on cards instead of deleting chapter entries. The gallery behavior test selects Archive (seven cards), searches Scroll Index, opens the real Scroll Index iframe and sets Garden section to produce 2 SCROLLS, then restores the full catalog. That is concrete integration evidence.

The preview document is same origin. On load the parent reads its main element measured height, sets min-height to zero there, and fits the iframe to at least 450 CSS pixels. A ResizeObserver tracks actual size changes, disconnecting the previous observer when a new document loads. Cross-origin access is not a supported integration route; the code catches inaccessible frame access and does not attempt to bypass browser security.

## Data flow: within an interactive panel

Consider [Garden Tile Pattern](../garden-tile-pattern/docs/data-contract.md). Input selection sets the value used for the next tile activation, not the board itself. The activation captures the previous 16-element array, writes the chosen value, optionally updates the opposite-row cell and redraws actual buttons. Reading a summary alone is insufficient to check the mirror mapping; the browser test asserts Tile 13 ivory then observes undo restoring zero filled tiles. In contrast, the [Paper Screen Grid](../paper-screen-grid/docs/data-contract.md) draws SVG geometry on every range or color input, with number of panels computed from rows multiplied by columns. No stored tile state or undo is needed for that derived view.

The fixture runner acts through the real native elements in the iframe. It does not import private variables from an immediately invoked function. Static typed selector definitions are developer documentation; state and validation logic remain encapsulated inside source scripts. Any API exposure proposal requires a deliberate design and tests, not assumptions that variables are global.

## Build projections and source fidelity

The Pages build copies the root HTML/CSS/JS, cover, catalog and eight runtime/example paths per component. For 25 components this is 205 files, including 51 HTML documents and 26 WebP images. Developer docs, workflows, tests and package fixtures do not have to be uploaded to serve the gallery. GitHub's repository view is the source of the expanded documentation.

The code-only package projection instead copies allowlisted source paths into a new staging directory, replaces WebP files with neutral original SVG decoration, rewrites asset references, removes private from staged package manifests and applies GitHub-only publishConfig. Illustrated source stays private to npm publication as a guard; its Git repository remains public. Separate archive installs and browser runs verify the staged code still functions with neutral decoration.

## Change impact checklist

- HTML IDs or native control types: review selectors in component JS, contracts, typed definitions, fixtures and example scenario. Re-run the component browser and static tests.
- State/render behavior: add or update a precise behavior assertion, then verify the example and same gallery integration where applicable. Retain actual input and output evidence.
- CSS token/value: update its token contract; review focus, labels, small widths and art layout.
- Art path: check component manifest, gallery chapter tuple, package allowlist and code-only staging. Do not add official anime artwork.
- Pages or package staging: inspect actual output path set, verify installs and run the appropriate browser suite against staged output.
- Documentation: verify source links and exact commands; do not publish a claim before its release evidence exists.

[Architecture decisions](DECISIONS.md) explain why these boundaries are maintained. [Workflow runbook](WORKFLOW_RUNBOOK.md) maps the checks to the actual workflow files.
