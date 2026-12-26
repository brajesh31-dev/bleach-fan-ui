# Bleach Fan UI — Spirit Archive

![Original unofficial Bleach-inspired rice-paper archive and quiet companions](art/diary-cover.webp)

**25 independent native controls · 26 existing source illustrations · 78 baseline responsive browser cases · 26 baseline full-source archive checks**

Test counts describe the existing suite; this documentation update does not assert a fresh run.

[Explore the live gallery](https://brajesh31-dev.github.io/bleach-fan-ui/) · [Releases](https://github.com/brajesh31-dev/bleach-fan-ui/releases) · [Owner packages](https://github.com/brajesh31-dev?tab=packages) · [Report an issue](https://github.com/brajesh31-dev/bleach-fan-ui/issues/new/choose)

A quiet, black-ink archive inspired by Bleach: Thousand-Year Blood War — The Calamity. The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on creative stationery, records, ornamental design and fictional puzzles; no combat, hazardous activity or external action.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. Historical v0.1.0 used neutral geometry and HTML. Verified v0.1.1 original-code-only artifacts are a separate deferred candidate, with no markup, artwork, neutral replacements or examples. Archive Curator and School Attendance are source-only holds.

## Table of contents

- [Live gallery and design](#live-gallery-and-design)
- [Quick start](#quick-start)
- [Installation and packages](#installation-and-packages)
- [Component catalog](#component-catalog)
- [Embedding and examples](#embedding-and-examples)
- [Architecture](#architecture)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Testing and quality](#testing-and-quality)
- [Release and security](#release-and-security)
- [Contribute and license](#contribute-and-license)
- [Developer handbook](#developer-handbook-choose-a-route)
- [Try three meaningful interactions](#try-three-meaningful-interactions)
- [Project scope and guarantees](#what-the-project-does-and-does-not-promise)
- [Documentation map](#documentation-map)

## Live gallery and design

[Open GitHub Pages](https://brajesh31-dev.github.io/bleach-fan-ui/) to filter chapters, search plain-language descriptions and try panels inline or independently. The archive uses ivory rice paper, ink black, vermilion stamps and lavender details. Every artwork supports a working panel, rather than standing in for functionality.

![Archive Curator illustrated character strip](archive-curator/assets/archive-curator.webp)

The **Archive Curator** puzzle asks you to match five fictional readers to unique folio desks, check clues and undo assignments. The Courtyard chapter adds decorative arrangements and palettes; School handles fictional lists and records; Atelier offers paper design, grid and memory controls.

| Section | Panels | Example |
| --- | ---: | --- |
| Archive | 7 | Curator puzzle, scroll index, loans |
| Courtyard | 6 | Lantern layout, ornamental tiles, tea tray |
| School | 6 | Desk assignments, attendance, journals |
| Atelier | 6 | Ink swatches, calligraphy, paper screens |

## Quick start

```bash
git clone https://github.com/brajesh31-dev/bleach-fan-ui.git
cd bleach-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Navigate to `http://127.0.0.1:8080/`. The standalone panels also work directly from their local HTML files; an HTTP server is needed for the JSON-backed embedding examples. No build step, account or network API is required to use them.

## Installation and packages

The existing illustrated source gallery contains all 25 standalone controls, local fixtures and 26 artworks. Source manifests remain private to prevent accidental redistribution. Full-source local archives are not approved original-code-only registry artifacts.

Historical v0.1.0 used neutral geometry and HTML. Preserve its release and package versions unchanged. Verified v0.1.1 is a different verified original-code-only scope: reviewed original JS/CSS runtime, audited existing type-only declaration files, approved code-focused docs/license and package metadata. No HTML, artwork, neutral SVG replacements or examples.

**Archive Curator** is source-only because its runtime contains named identities and its CSS requires an existing artwork portrait strip. **School Attendance** contains named character records and is also held. The other 23 controls plus umbrella passed exact original-code rights/path review. The source gallery remains 25 controls.

Public npm staging, login, registry polling and submission remain deferred. All 24 new GitHub Packages v0.1.1 versions are verified. Download a specific reviewed release archive and install that exact file offline with lifecycle scripts disabled:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use the actual archive from the [verified distribution inventory](docs/STAGING-INVENTORY.md). For the GitHub umbrella with authorized registry authentication, run:

    npm install @brajesh31-dev/bleach-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
 See [installation](docs/INSTALLATION.md), [package editions](docs/PACKAGES.md) and [release](docs/RELEASE.md).

## Component catalog

The table lists all 25 existing source controls. The verified v0.1.1 package identities are public GitHub Packages coordinates; each eligible chapter guide contains its individual install command. Archive Curator and School Attendance remain source-only. Their rich source guides and local examples remain available independently.

| Original preview | Component | Chapter | Interaction | Verified v0.1.1 scope |
| --- | --- | --- | --- | --- |
| <img alt="Archive Curator original fan-inspired illustration" src="archive-curator/assets/archive-curator.webp" width="148"> | [Archive Curator](archive-curator/) | Archive | Solve a five-character illustrated archive categorization puzzle by assigning each reader to a unique folio desk. Check clues, undo assignments, and reset. | **Source-only (held)** |
| <img alt="Scroll Index original fan-inspired illustration" src="scroll-index/assets/scroll-index.webp" width="148"> | [Scroll Index](scroll-index/) | Archive | Search a fictional collection of archive scroll records, filtering by archive section and reference number. | `@brajesh31-dev/bleach-scroll-index@0.1.1` — verified GitHub preview |
| <img alt="Scroll Case Sort original fan-inspired illustration" src="scroll-case-sort/assets/scroll-case-sort.webp" width="148"> | [Scroll Case Sort](scroll-case-sort/) | Archive | Order fictional scroll cases by title, reference number or displayed page count. | `@brajesh31-dev/bleach-scroll-case-sort@0.1.1` — verified GitHub preview |
| <img alt="Scroll Tags original fan-inspired illustration" src="scroll-tags/assets/scroll-tags.webp" width="148"> | [Scroll Tags](scroll-tags/) | Archive | Apply one or more distinct category tags to an imaginary archive case and export the tag list. | `@brajesh31-dev/bleach-scroll-tags@0.1.1` — verified GitHub preview |
| <img alt="Archive Loan Desk original fan-inspired illustration" src="archive-loan-desk/assets/archive-loan-desk.webp" width="148"> | [Archive Loan Desk](archive-loan-desk/) | Archive | Track fictional folio loans and returns with a one-copy availability limit for each title. | `@brajesh31-dev/bleach-archive-loan-desk@0.1.1` — verified GitHub preview |
| <img alt="Folio Bookmarks original fan-inspired illustration" src="folio-bookmarks/assets/folio-bookmarks.webp" width="148"> | [Folio Bookmarks](folio-bookmarks/) | Archive | Save distinct numbered folio bookmarks with required nonblank labels and sort them in page order. | `@brajesh31-dev/bleach-folio-bookmarks@0.1.1` — verified GitHub preview |
| <img alt="Shelf Labels original fan-inspired illustration" src="shelf-labels/assets/shelf-labels.webp" width="148"> | [Shelf Labels](shelf-labels/) | Archive | Design a local set of printable shelf labels with prefix, quantity and separator choices. | `@brajesh31-dev/bleach-shelf-labels@0.1.1` — verified GitHub preview |
| <img alt="Lantern Program original fan-inspired illustration" src="lantern-program/assets/lantern-program.webp" width="148"> | [Lantern Program](lantern-program/) | Courtyard | Arrange an imaginary courtyard festival program in a sequence and preview the time slots. | `@brajesh31-dev/bleach-lantern-program@0.1.1` — verified GitHub preview |
| <img alt="Lantern Colors original fan-inspired illustration" src="lantern-colors/assets/lantern-colors.webp" width="148"> | [Lantern Colors](lantern-colors/) | Courtyard | Design an original stylized paper lantern with selectable paper color, trim and decorative label. | `@brajesh31-dev/bleach-lantern-colors@0.1.1` — verified GitHub preview |
| <img alt="Courtyard Layout original fan-inspired illustration" src="courtyard-layout/assets/courtyard-layout.webp" width="148"> | [Courtyard Layout](courtyard-layout/) | Courtyard | Place decorative lantern tokens across nine fictional exhibition spaces, remove tokens and count filled spaces. This is a paper diagram, not real event logistics. | `@brajesh31-dev/bleach-courtyard-layout@0.1.1` — verified GitHub preview |
| <img alt="Butterfly Paper original fan-inspired illustration" src="butterfly-paper/assets/butterfly-paper.webp" width="148"> | [Butterfly Paper](butterfly-paper/) | Courtyard | Select the original geometric paper butterfly colors and display symmetrical wing shapes. No living insects or real-world instructions. | `@brajesh31-dev/bleach-butterfly-paper@0.1.1` — verified GitHub preview |
| <img alt="Garden Tile Pattern original fan-inspired illustration" src="garden-tile-pattern/assets/garden-tile-pattern.webp" width="148"> | [Garden Tile Pattern](garden-tile-pattern/) | Courtyard | Create an ornamental stepping-stone pattern on a decorative 4×4 garden illustration with optional symmetrical pairs. | `@brajesh31-dev/bleach-garden-tile-pattern@0.1.1` — verified GitHub preview |
| <img alt="Courtyard Tea Tray original fan-inspired illustration" src="courtyard-tea-tray/assets/courtyard-tea-tray.webp" width="148"> | [Courtyard Tea Tray](courtyard-tea-tray/) | Courtyard | Reserve fictional cup-shaped tiles on a paper courtyard tea tray and display occupied places. | `@brajesh31-dev/bleach-courtyard-tea-tray@0.1.1` — verified GitHub preview |
| <img alt="School Library List original fan-inspired illustration" src="school-library-list/assets/school-library-list.webp" width="148"> | [School Library List](school-library-list/) | School | Track fictional school library reading list progress, filtering by completion state. | `@brajesh31-dev/bleach-school-library-list@0.1.1` — verified GitHub preview |
| <img alt="School Attendance original fan-inspired illustration" src="school-attendance/assets/school-attendance.webp" width="148"> | [School Attendance](school-attendance/) | School | Mark fictional class attendance and save a local attendance snapshot as JSON. | **Source-only (held)** |
| <img alt="Classroom Desk Map original fan-inspired illustration" src="classroom-desk-map/assets/classroom-desk-map.webp" width="148"> | [Classroom Desk Map](classroom-desk-map/) | School | Assign fictional students to empty desks in a classroom chart, ensuring each student occupies at most one seat. | `@brajesh31-dev/bleach-classroom-desk-map@0.1.1` — verified GitHub preview |
| <img alt="School Bulletin original fan-inspired illustration" src="school-bulletin/assets/school-bulletin.webp" width="148"> | [School Bulletin](school-bulletin/) | School | Compose a sample classroom notice with title, message and date and preview the printed notice. | `@brajesh31-dev/bleach-school-bulletin@0.1.1` — verified GitHub preview |
| <img alt="Origami Supply Count original fan-inspired illustration" src="origami-supply-count/assets/origami-supply-count.webp" width="148"> | [Origami Supply Count](origami-supply-count/) | School | Track imaginary paper-craft stock with a maximum cap and independent reserves. No physical crafting instructions. | `@brajesh31-dev/bleach-origami-supply-count@0.1.1` — verified GitHub preview |
| <img alt="Reflection Journal original fan-inspired illustration" src="reflection-journal/assets/reflection-journal.webp" width="148"> | [Reflection Journal](reflection-journal/) | School | Save dated imaginary school journal entries by theme, search local reflections and export the full journal. | `@brajesh31-dev/bleach-reflection-journal@0.1.1` — verified GitHub preview |
| <img alt="Calligraphy Card original fan-inspired illustration" src="calligraphy-card/assets/calligraphy-card.webp" width="148"> | [Calligraphy Card](calligraphy-card/) | Atelier | Compose original vertical or horizontal calligraphy text on a rice-paper card with ink color choice. | `@brajesh31-dev/bleach-calligraphy-card@0.1.1` — verified GitHub preview |
| <img alt="Ink Swatches original fan-inspired illustration" src="ink-swatches/assets/ink-swatches.webp" width="148"> | [Ink Swatches](ink-swatches/) | Atelier | Design three transparent decorative ink swatches with an adjustable common opacity and editable colors. | `@brajesh31-dev/bleach-ink-swatches@0.1.1` — verified GitHub preview |
| <img alt="Ink Panel Collage original fan-inspired illustration" src="ink-panel-collage/assets/ink-panel-collage.webp" width="148"> | [Ink Panel Collage](ink-panel-collage/) | Atelier | Layer three original decorative paper rectangles in a collage; reorder their stacking sequence and adjust opacity. | `@brajesh31-dev/bleach-ink-panel-collage@0.1.1` — verified GitHub preview |
| <img alt="Butterfly Memory original fan-inspired illustration" src="butterfly-memory/assets/butterfly-memory.webp" width="148"> | [Butterfly Memory](butterfly-memory/) | Atelier | Match four pairs of original decorative archive motifs with keyboard controls and move counting. | `@brajesh31-dev/bleach-butterfly-memory@0.1.1` — verified GitHub preview |
| <img alt="Paper Screen Grid original fan-inspired illustration" src="paper-screen-grid/assets/paper-screen-grid.webp" width="148"> | [Paper Screen Grid](paper-screen-grid/) | Atelier | Preview a decorative paper-screen lattice with selectable row and column divisions and frame tone. | `@brajesh31-dev/bleach-paper-screen-grid@0.1.1` — verified GitHub preview |
| <img alt="Archive Exhibit Poster original fan-inspired illustration" src="archive-exhibit-poster/assets/archive-exhibit-poster.webp" width="148"> | [Archive Exhibit Poster](archive-exhibit-poster/) | Atelier | Compose a peaceful fictional archive exhibit poster with a title, date, stamp and ink theme. | `@brajesh31-dev/bleach-archive-exhibit-poster@0.1.1` — verified GitHub preview |

## Embedding and examples

Each panel has an executable local example that loads its standalone HTML in an iframe and applies an actual sample interaction, with expected-state verification. Visit [Archive Curator example](archive-curator/examples/index.html) with the local server running; press **Run sample**. Examples are local and deliberately omit remote actions.

```html
<iframe src="archive-curator/index.html" title="Archive Curator interactive panel"></iframe>
```

See [examples guide](docs/EXAMPLES.md) and [architecture](docs/ARCHITECTURE.md). A machine-readable [catalog](catalog.json) links every component, independent package, fixture and test.

## Architecture

```text
index.html, gallery.js, gallery.css       # searchable gallery
art/diary-cover.webp                    # original unofficial cover
component-name/
  index.html, component-name.css, component-name.js
  assets/                               # original fan-inspired image
  component.json, package.json, LICENSE  # package & component metadata
  contracts/, types/, design/            # DOM and CSS design contracts
  docs/, examples/, tests/               # runbook, fixtures, interaction tests
docs/                                    # collection-level developer guides
tools/                                   # browser, static, pack and security validation
.github/                                 # CI, Pages, manual release/packages and templates
```

The gallery's iframe loads local component pages; component source uses native DOM APIs and CSS. There are zero runtime npm dependencies. Only the browser-test runtime uses version-locked development tooling.

## Accessibility and privacy

The source uses native labels, keyboard-accessible controls, visible focus treatment and reduced-motion support; the baseline suite defines responsive checks at 930, 390, and 320 CSS pixels. Component-specific [accessibility review guides](archive-curator/docs/accessibility.md) document the actual controls and feedback. No blanket accessibility certification is asserted.

No tracking, service calls, sign-in, external posting or database is required. Fictional state remains in the page; explicitly downloading an export creates a local file. Do not use the demos to store personal or sensitive information. See [privacy](docs/PRIVACY.md).

## Testing and quality

```bash
npm test                             # structural and component contract checks
npm run test:security                # local source/manifest safeguards
npm run test:pack                    # clean offline installation of 26 source archives
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to the installed module path as needed
npm run test:browser                 # 78 actual cases at three viewport widths
npm run test:examples                # executable fixture-driven embedding checks
```

[Testing guide](docs/TESTING.md) explains the gates, expected checks and how failures are investigated. Browser installer and audit require access to their own official services; the production panel and offline archive tests do not require network access.

## Release and security

- [Changelog](CHANGELOG.md) · [release process](docs/RELEASE.md) · [package editions](docs/PACKAGES.md)
- [Security policy](SECURITY.md) · [threat model](docs/THREAT_MODEL.md) · [dependency update policy](docs/DEPENDENCIES.md)

Pages publishes only after integrity and browser checks. The historical neutral HTML/art stage and manual workflows belong to v0.1.0; their evidence does not establish the new scope. Verified v0.1.1 requires exact original-code path review and installed-runtime verification. Do not invoke historical publisher or registry operations. No new publication is verified.

## Contribute and license

See [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md), [support](SUPPORT.md) and [attribution notice](NOTICE.md). Maintain a single `main` branch and one real changed path per commit. Keep changes independently reviewable and exercise their actual entry points.

[MIT software license](LICENSE) covers the original software only. Anime property and fan-inspired illustrations are not relicensed. No endorsement or affiliation.

## Developer handbook: choose a route

The illustrated archive is a collection of independently usable pages, not a framework import library. Follow the route that matches your intent rather than mixing the package and development environments:

| Goal | Start here | Evidence or result |
| --- | --- | --- |
| Common questions | [FAQ](docs/FAQ.md) | Edition, local use, data, publication and verification boundaries |
| Try a component now | [Gallery](https://brajesh31-dev.github.io/bleach-fan-ui/) or [guided tutorial](docs/QUICKSTART.md) | Real controls, immediate local state changes |
| Reuse one panel | [Installation](docs/INSTALLATION.md) and its own integration guide | Existing source folder; future candidate requires host-owned markup/art and exact installed runtime |
| Automate a sample | [DOM/fixture API reference](docs/API_REFERENCE.md), [examples](docs/EXAMPLES.md) | Exact selectors, actions and observed output |
| Change a design | [Design system](docs/DESIGN_SYSTEM.md) and [theme customization](docs/THEME_CUSTOMIZATION.md) | Existing token contract and visual regression exercises |
| Understand different state patterns | [Interaction recipes](docs/INTERACTION_PATTERNS.md), per-component data contracts | Search/filter, set membership, uniqueness, undo, bounded inputs and exports |
| Review inclusive interaction | [Accessibility handbook](docs/ACCESSIBILITY.md) | What is automatically tested and what needs manual review |
| Run quality checks | [Testing](docs/TESTING.md) and [failure triage](docs/ISSUE_TRIAGE.md) | Actual browser assertions, contracts, offline installs and reproducible diagnostics |
| Prepare publication | [Packages](docs/PACKAGES.md), [release](docs/RELEASE.md), [workflow runbook](docs/WORKFLOW_RUNBOOK.md) | Separate source Pages, historical v0.1.0 and verified v0.1.1 candidate evidence |
| Maintain security | [Threat model](docs/THREAT_MODEL.md), [privacy](docs/PRIVACY.md), [dependencies](docs/DEPENDENCIES.md) | Scope, residual risks, checks and private reporting |

## Try three meaningful interactions

1. **Archive Curator:** start with the selected Ichigo reader, choose School records and assign. The summary reports 1/5 ASSIGNED. Reassign two readers to an occupied desk, check the clues, and undo; the puzzle is real state, not an animated screenshot. [Curator guide](archive-curator/docs/usage.md).
2. **Garden Tile Pattern:** activate Tile 1 with Mirror enabled and observe both Tile 1 and Tile 13 fill. Undo restores the prior grid. [Tile state model](garden-tile-pattern/docs/data-contract.md).
3. **Reflection Journal:** save the supplied fictional note, then search garden. The summary is 0/1 REFLECTIONS; the saved note is hidden, not deleted. Export produces the full fictional array locally. [Journal contract](reflection-journal/docs/data-contract.md).

These examples are deliberately different: constrained assignment with history, a mirrored grid transaction, and a filtered data list with user-initiated export. A visual change in artwork never substitutes for their underlying logic.

## What the project does and does not promise

The browser regression suite checks each working panel plus the gallery at three viewport sizes. Executable examples add independent tests of real input actions and text output, including loading the image and remaining within the viewport. Source and code-only package checks use clean explicitly offline installations. The declared production manifests have no runtime npm dependencies; advisory audits concern the locked development tooling and do not prove that a vulnerability can never occur. The collection is not a verified production system for attendance, loans, real journals or event planning.

A new code-only package is only confirmed after its exact version and artifact are observed under authorization. The catalog identity is not evidence that the candidate is live and does not request registry authentication. GitHub Pages is the illustrated experience; local archives preserve the appropriate edition, and software-only release archives substitute neutral geometry. No anime trademark, protected music or fan art is offered under the original-code license.

## Original-code consumer boundary

The baseline scripts are document-level native IIFEs, not exported framework components, custom element factories or CustomEvent interfaces. Existing type declarations describe actual selectors/scenarios rather than runtime methods. Keep expected native inputs and outputs in compatible host-owned markup, avoid duplicate IDs, load after the document is ready and isolate the global style rules. The local iframe remains the reliable source integration pattern. The Archive Curator puzzle and School Attendance named records remain working in the source gallery, not inside the verified edition.

```mermaid
flowchart LR
  A[Gallery search and groups] --> B[Local chapter iframe]
  A --> C[Standalone document]
  B --> D[Native input handlers]
  C --> D
  D --> E[Independent model]
  E --> F[Text, list, CSS and SVG feedback]
  E --> G[Authored local download]
  H[Source illustration] --> B
  H --> I[Curator portrait atlas]
  I --> F
```

A v0.1.1 JS/CSS-only candidate is not a runnable illustrated archive. A host supplies compatible markup and original/appropriately licensed art independently. Future authorized consumer tests should load actual installed JS/CSS from exact package paths, compare response bytes, validate existing type declaration integrity and exercise real native state against separately authorized source fixtures. Reject source-runtime fallback; source browser tests and historical neutral archive evidence cannot substitute for installed artifact verification. The proposed 23-candidate umbrella excludes both held controls, source markup/art, replacements and examples. All 25 original source controls remain intact.

## Documentation map

Every component has a usage walkthrough, detailed native selector and local-state reference, integration steps, keyboard and accessibility review, design-token guidance and troubleshooting steps. These guides use the actual implementation and the executable scenario rather than a hypothetical feature list. Read its own README and choose the relevant guide; the catalog remains the entry point for all 25.

At collection level, the [architecture](docs/ARCHITECTURE.md) explains the boundary between the gallery, component, example harness, test tools and release staging. [Performance and responsiveness](docs/PERFORMANCE.md) describes image behavior, measured checks and what performance claims are not supported. [Maintainer practices](docs/MAINTAINERS.md) and [architecture decisions](docs/DECISIONS.md) record why dependencies, artwork licensing and one-branch workflows are deliberately separated.

## Original-code archive preparation

The reviewed exact original-code roster contains 23 eligible JS/CSS pairs and audited existing type-only declarations, with Archive Curator and School Attendance held from the new code-only distribution. All 72 offline archives including umbrella variants passed 414 exact original source/type byte comparisons, 624 installed export checks and 147 deterministic replay checks. [Source audit](tools/source-audit.json), [package editions](docs/PACKAGES.md) and [release process](docs/RELEASE.md) describe this boundary. All 25 illustrated source controls remain intact. The public npm submissions are deferred; the historical v0.1.0 edition remains unchanged.

## Verified v0.1.1 distribution

The [distribution inventory](docs/STAGING-INVENTORY.md) records 24 new verified public GitHub Packages versions, 24 named releases, 72 matching release attachments and 48 offline-ready public npm scope archives not submitted. All 26 earlier v0.1.0 versions and the historical umbrella release remain unchanged. All 51 canonical live URLs passed.
