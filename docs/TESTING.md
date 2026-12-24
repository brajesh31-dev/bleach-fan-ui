# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package staging rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=archive-curator`. Contract tests can also be run directly with `node --test archive-curator/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.

## What the real checks assert

The source runner separates gallery, component and example behavior. The gallery scenario checks exactly 25 cards, all 26 artwork images decoding, no horizontal overflow, seven Archive items, a one-result search, actual Scroll Index interaction inside the preview, empty search, restored full gallery, an Archive Curator assignment, dynamic iframe sizing and no page or response errors. The component scenario suite loads each individual HTML entry and checks actual outputs at 930, 390 and 320 CSS pixels (reduced motion requested for the last). A download test inspects actual file bytes rather than assuming an export button works.

Examples are not merely screenshots: at each of the three widths for each component, the harness starts the same-origin real panel, loads its fixture, runs browser-native actions and checks exact text and image decode. It also asks the example to reload and verifies run capability. A static contract cannot establish this behavior; it checks identifiers, metadata, file presence and fixture consistency.

| Example test | What it catches |
| --- | --- |
| Archive Curator solves five clues then swaps/undoes | Duplicate or misplaced readers, incorrect history/feedback |
| Scroll Tags adds Garden twice and exports | Duplicate set entry and incorrect array content |
| Garden Tile Pattern fills mirrored tile 13 and undoes | Incorrect mapping or partial state history |
| Reflection Journal saves, filters to zero and downloads full note | Destructive filtering or wrong export |
| Paper Screen Grid uses six by five cells | Geometry/count mismatch and missing stroke update |
| Example test in staged Pages artifact | Missing copied HTML/JS/CSS/fixture or broken iframe interaction |
| Code-only stage browser test | Broken artwork replacement, paths or model behavior |

## Targeted regression recipes

After installing the pinned runtime per the setup above:

```sh
node --test archive-curator/tests/contract.test.cjs
TEST_ONLY=archive-curator node tools/test-components.cjs
TEST_ONLY=archive-curator node tools/test-examples.cjs
node tools/test-gallery.cjs
```

Use the component slug (comma-separated slugs are accepted by the component/example runners) to isolate a likely failure. Keep the full test before final release; a targeted pass alone does not establish other components are intact.

## Staged deployment and software-only distribution checks

```sh
node tools/build-pages.cjs /tmp/bleach-pages-check
EXAMPLE_ROOT=/tmp/bleach-pages-check node tools/test-examples.cjs
node tools/stage-code-packages.cjs /tmp/bleach-code-check
COMPONENT_ROOT=/tmp/bleach-code-check/staged GALLERY_ROOT=/tmp/bleach-code-check/staged node tools/verify-all.cjs
EXAMPLE_ROOT=/tmp/bleach-code-check/staged node tools/test-examples.cjs
```

Use fresh empty destinations; the tools intentionally refuse to reuse nonempty output directories. The stage creates verified local archives but never contacts a package registry. Source and staged browser checks are separate because neutral SVG transforms and allowlists affect what a consumer really receives.

## Advisory checks and distinct environments

```sh
npm audit --prefix tools/test-runtime --package-lock-only --ignore-scripts --audit-level=low
```

This queries advisory data for the locked development dependency graph and requires access to the official registry. A passing audit means no matching advisories were reported at the time; a blocked query is an unknown result and should be recorded as such. It is not a substitute for source policy review, hosting/secret protections, or private vulnerability reporting. During local-only testing, selecting an existing trusted Chromium executable can exercise the code, but does not verify a managed browser download. Use GitHub-hosted exact workflow results to confirm that separate step.

## When evidence is incomplete

If a screenshot looks right but the interaction assertion fails, the component is not verified. If a package archive installs while its runtime path is wrong, the real browser test must catch it. If only one width or fixture passed, do not report all widths. Record actual commands and results, browser version and tested SHA. [Accessibility](ACCESSIBILITY.md) describes the necessary manual review beyond automated cases; [issue triage](ISSUE_TRIAGE.md) guides a reproducible report.
