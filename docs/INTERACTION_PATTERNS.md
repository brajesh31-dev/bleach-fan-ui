# Interaction recipes: reusable concepts from implemented panels

These are patterns illustrated by the actual local components. They are not additional packages or promises of a configurable framework. For adaptation, use a local source copy, preserve relative assets and test the real input/output path.

## 1. Filtered view separate from source data

[Scroll Index](../scroll-index/docs/data-contract.md) keeps four fictional rows intact and computes a filtered view. Search is a trimmed case-insensitive substring over combined row fields; the selected section intersects the search. [School Library List](../school-library-list/docs/data-contract.md) applies a Read/Unread filter to a fixed list and independent completion Set. [Reflection Journal](../reflection-journal/docs/data-contract.md) searches note/theme while holding saved entries separately.

Recipe: save a fictional note then use a query that does not match; zero visible results must coexist with one stored record in the current page. Export checks the whole saved array as designed. Search does not delete records. A useful regression asserts visible/total values and actual exported bytes, not only that the search box accepts text.

## 2. Uniqueness and replacement

[Scroll Tags](../scroll-tags/docs/data-contract.md) represents membership with a Set. Duplicate Garden does not create a second string, and removal changes the current set, not the choices. [Folio Bookmarks](../folio-bookmarks/docs/data-contract.md) represents one label per integer page with a Map; saving page 3 twice replaces its label. The output is sorted numerically, so page 3 precedes page 12.

[Classroom Desk Map](../classroom-desk-map/docs/data-contract.md) ensures a name occupies at most one of six desks; moving a selected name clears its previous slot and replaces the destination occupant if needed. [Archive Curator](../archive-curator/docs/data-contract.md) has a different rule: moving an already assigned reader into an occupied desk swaps their slot contents. Both preserve uniqueness, but their replacement semantics differ. Keep these distinctions explicit in documentation and test cases.

## 3. Reversible change at the correct granularity

Garden Tile Pattern snapshots the whole previous board on activation. Mirror may affect two cells, but one activation corresponds to one undo. Clicking Tile 1 with Mirror enabled fills Tile 1 and Tile 13; Undo restores both. Archive Curator snapshots assignments; even Reset is reversible through Undo, while selected reader is not part of the history snapshot. Not all other panels have undo; e.g. Courtyard Layout uses Clear, and it does not retain history.

Recipe: test undo after a state-changing action that affects multiple values. Assert derived count and specific affected positions. Avoid claiming global undo where only a single panel has one.

## 4. Limits and derived actions

[Origami Supply Count](../origami-supply-count/docs/data-contract.md) tracks remaining item counts and initial per-item maximums. Reserve disables at zero, Return disables at original cap. Changing the selected item recomputes available actions. [Shelf Labels](../shelf-labels/docs/data-contract.md) derives a sequence from prefix, integer count 1–12 and separator; invalid input clears the preview and shows INVALID.

Recipe: exercise both bounds and valid recovery. Observe disabled controls and feedback before/after action. Don't hide an enabled illegal action with styling; use actual control state and validation according to the model.

## 5. Derived SVG and styling preview

[Butterfly Paper](../butterfly-paper/docs/data-contract.md) regenerates mirrored polygons from an ornamental spread coordinate and color inputs. [Paper Screen Grid](../paper-screen-grid/docs/data-contract.md) creates row/column lines proportional to fixed drawing dimensions; cell count is rows times columns, line count is rows plus columns minus two. [Lantern Colors](../lantern-colors/docs/data-contract.md) writes paper/trim SVG attributes and centered text; [Ink Swatches](../ink-swatches/docs/data-contract.md) converts percentage opacity to a CSS fraction for each of three swatches.

Recipe: change one control and inspect its actual affected output property, not a screenshot alone. Use explicit bounds, keep decorative drawing descriptions separate from real construction, and retain textual summary independent of color.

## 6. Local snapshot exports

Scroll Tags, School Attendance and Reflection Journal use user-triggered JSON downloads. A snapshot captures state at the moment of clicking the corresponding Export button. That file persists independently of later edits but the panel's own state is not automatically persistent. For tests, intercept the browser download, validate the suggested filename and parse the actual JSON into expected strings or objects. Never use a personal data export to test this fictional collection.

See [API reference](API_REFERENCE.md) for actual sample shapes and [testing](TESTING.md) for targeted regression commands.
