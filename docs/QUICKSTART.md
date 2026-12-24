# Guided first session: from gallery to installed panel

You can use this guide entirely with fictional sample data. It takes you through three distinct interaction patterns, the executable example, and the local package route. No framework or account is needed to use the original static controls.

## 1. Start the real gallery

[Open the live gallery](https://brajesh31-dev.github.io/bleach-fan-ui/) or use a local source checkout. If working locally, run:

```sh
git clone https://github.com/brajesh31-dev/bleach-fan-ui.git
cd bleach-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit http://127.0.0.1:8080/. The page displays 25 searchable chapter cards. The first opens Archive Curator by default. Each card also offers an independent standalone destination. Selecting Try panel changes the iframe and its title, rather than showing a still mockup. Keep the project-relative folder paths intact if you host the source elsewhere.

## 2. Search and filter: Scroll Index

Click Archive; the search catalog has seven cards in that chapter. Search Scroll Index, then select Try Scroll Index. The preview contains real controls: choose Garden, with two rows, then enter A04 for one match. Clear the query and change Section to All to return to four entries. The source data is fictional and fixed, and no real archive is queried. [Usage](../scroll-index/docs/usage.md) · [State contract](../scroll-index/docs/data-contract.md).

Notice the distinction between the outer gallery search and the inner panel search. A gallery search changes which component cards are visible. A Scroll Index search filters that specific panel's four data rows. Switching to another component loads its own independent document.

## 3. Explore a reversible pattern: Garden Tile Pattern

Return to the gallery and choose Courtyard or search Garden Tile Pattern. Open the panel and activate Tile 1 with Mirror enabled. Two slots fill: Tile 1 and Tile 13 (the opposite row in the same column). Undo restores the empty board. Turn Mirror off and activate an individual position, then Undo again. This demonstrates one history entry per user activation, not a history entry per each cell changed. [Usage](../garden-tile-pattern/docs/usage.md) · [State contract](../garden-tile-pattern/docs/data-contract.md).

## 4. Check local download behavior: Reflection Journal

Open the fictional journal panel. Click Save reflection using the prefilled sample, then search garden. The summary shows 0/1 REFLECTIONS: the sample is hidden by search. Choose Export journal to create reflection-journal.json on your own device; the saved note still appears in that downloaded array. Clear the search to view it in the page again. Do not enter personal or confidential notes. [Usage](../reflection-journal/docs/usage.md) · [Privacy](PRIVACY.md).

These three panels are deliberately different: filtering, reversible mirrored placement, and a local record list with a user-initiated export. They all use browser-local controls without external services.

## 5. Run the fixture harness

In the local checkout, open http://127.0.0.1:8080/scroll-index/examples/ and press Run sample. The example loads the actual Scroll Index iframe, selects Garden and fills A04, and expects 1 SCROLLS. It compares the text of #summary in the real document. Press Reload panel before repeating the sample. HTTP is used to keep the relative JSON fetch and iframe within the expected same-origin boundary.

The scenario is stored at [examples/scenario.json](../scroll-index/examples/scenario.json); additional interactions are covered by [the browser test](../scroll-index/tests/interaction.cjs). If you want to learn where the selector values come from, continue to [API reference](API_REFERENCE.md).

## 6. Install one individual static package

From the checkout, in a temporary directory or other project you control, create a local archive:

```sh
npm pack ./scroll-index --offline --ignore-scripts --pack-destination /tmp
```

Then in your npm project:

```sh
npm install --offline --ignore-scripts --no-audit --no-fund /tmp/brajesh31-dev-bleach-scroll-index-0.1.0.tgz
```

Serve its complete installed folder (HTML, script, CSS, artwork and examples), not an isolated JS file. The package does not expose a JavaScript import API. If you need software without anime-inspired artwork, use the original-code-only package/verified release route in [installation](INSTALLATION.md) and [packages](PACKAGES.md). Registry commands depend on actual version publication and GitHub authentication.

## 7. Proceed to development

Use the per-component README links for state modeling, customization and constraints. The collection's [architecture](ARCHITECTURE.md), [testing guide](TESTING.md) and [accessibility handbook](ACCESSIBILITY.md) explain the actual verification workflow and its limits. All sample state is reset on reload; files downloaded by request remain local to your device.
