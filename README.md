# Bleach — Unofficial Fan UI

25 independent functional archive, lantern courtyard, school and paper atelier controls. Inspired by Bleach Thousand-Year Blood War The Calamity, featured in [Anime Corner Summer 2026 rankings](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). Original generated fan-inspired illustrations, no official assets, copied frames, official script or logos, no endorsement or affiliation. MIT original software only, excludes anime IP and fan illustrations. Fictional peaceful stationery and creative activities only; no external actions.

Open index.html via a local static server or each component independently without network. Local archive install: `npm install --offline ./component-archive.tgz`. No registry publishing.

## Components

- [Archive Curator](archive-curator/): Solve a five-character illustrated archive categorization puzzle by assigning each reader to a unique folio desk. Check clues, undo assignments, and reset.
- [Scroll Index](scroll-index/): Search a fictional collection of archive scroll records, filtering by archive section and reference number.
- [Scroll Case Sort](scroll-case-sort/): Order fictional scroll cases by title, reference number or displayed page count.
- [Scroll Tags](scroll-tags/): Apply one or more distinct category tags to an imaginary archive case and export the tag list.
- [Archive Loan Desk](archive-loan-desk/): Track fictional folio loans and returns with a one-copy availability limit for each title.
- [Folio Bookmarks](folio-bookmarks/): Save distinct numbered folio bookmarks with optional labels and sort them in page order.
- [Shelf Labels](shelf-labels/): Design a local set of printable shelf labels with prefix, quantity and separator choices.
- [Lantern Program](lantern-program/): Arrange an imaginary courtyard festival program in a sequence and preview the time slots.
- [Lantern Colors](lantern-colors/): Design an original stylized paper lantern with selectable paper color, trim and decorative label.
- [Courtyard Layout](courtyard-layout/): Place decorative lantern tokens across nine fictional exhibition spaces, remove tokens and count filled spaces. This is a paper diagram, not real event logistics.
- [Butterfly Paper](butterfly-paper/): Select the original geometric paper butterfly colors and display symmetrical wing shapes. No living insects or real-world instructions.
- [Garden Tile Pattern](garden-tile-pattern/): Create an ornamental stepping-stone pattern on a decorative 4×4 garden illustration with optional symmetrical pairs.
- [Courtyard Tea Tray](courtyard-tea-tray/): Reserve fictional cup-shaped tiles on a paper courtyard tea tray and display occupied places.
- [School Library List](school-library-list/): Track fictional school library reading list progress, filtering by completion state.
- [School Attendance](school-attendance/): Mark fictional class attendance and save a local attendance snapshot as JSON.
- [Classroom Desk Map](classroom-desk-map/): Assign fictional students to empty desks in a classroom chart, ensuring each student occupies at most one seat.
- [School Bulletin](school-bulletin/): Compose a sample classroom notice with title, message and date and preview the printed notice.
- [Origami Supply Count](origami-supply-count/): Track imaginary paper-craft stock with a maximum cap and independent reserves. No physical crafting instructions.
- [Reflection Journal](reflection-journal/): Save dated imaginary school journal entries by theme, search local reflections and export the full journal.
- [Calligraphy Card](calligraphy-card/): Compose original vertical or horizontal calligraphy text on a rice-paper card with decorative border choice.
- [Ink Swatches](ink-swatches/): Design three transparent decorative ink swatches with an adjustable common opacity and editable colors.
- [Ink Panel Collage](ink-panel-collage/): Layer three original decorative paper rectangles in a collage; reorder their stacking sequence and adjust opacity.
- [Butterfly Memory](butterfly-memory/): Match four pairs of original decorative archive motifs with keyboard controls and move counting.
- [Paper Screen Grid](paper-screen-grid/): Preview a decorative paper-screen lattice with selectable row and column divisions and frame tone.
- [Archive Exhibit Poster](archive-exhibit-poster/): Compose a peaceful fictional archive exhibit poster with a title, date, stamp and ink theme.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.
