# Native DOM and example-fixture reference

Bleach Fan UI has no server API, framework module interface, shared model instance, or supported global JavaScript mutation API. Each standalone component is a document-level unit. The following contracts describe observable HTML, form inputs, output selectors and local sample fixtures. Treat private closure variables as implementation details.

## Component manifest and matching catalog row

| Field | Meaning |
| --- | --- |
| slug, title, category, description | Stable identity and discoverable label |
| package, version | Actual package identity and candidate version |
| entry, style, script, art | Files relative to the standalone component directory |
| controls, types | Static native-control inventory and typed selector definitions |
| example, exampleScenario | Executable embedding page and its local scenario |
| browserTest, staticTest | Behavioral and structural verification source |

Read [catalog.json](../catalog.json) and [Archive Curator component.json](../archive-curator/component.json) for real values. The root static verification asserts corresponding component manifests are equal to indexed catalog entries. The gallery currently has an independently declared chapter array, so update and test that entry too if moving a component.

## Native controls and outputs

Control contracts identify an actual source ID, tag, native input type, accessible label when captured, value, checked/disabled state, range bounds and option value/label pairs where applicable. The output contract lists actual rendered targets and status roles. The initial fixture records observed summary and selected input state; dates may be intentionally omitted from the reproducible input snapshot. Contract verification checks IDs exist and fixture selectors/data match; actual browser behavior is separately tested.

Some controls are dynamically rendered and have accessible names rather than fixed IDs. Archive Curator reader buttons expose Select Ichigo etc., and desk buttons name the desk and current occupant. The Courtyard Layout grid exposes Space 1 empty then Space 1 lavender after assignment. A browser test can target these names; note that a state change can alter the name.

## Worked fixture shape

From [Garden Tile Pattern's actual fixture](../garden-tile-pattern/examples/scenario.json):

```json
{
  "component": "garden-tile-pattern",
  "title": "Garden Tile Pattern",
  "description": "With symmetry enabled, place a tile and its mirrored counterpart. Undo restores the empty pattern.",
  "actions": [
    {"kind": "click", "selector": "#garden button:first-child"}
  ],
  "expected": {"selector": "#summary", "text": "2/16 TILES"}
}
```

Click actions activate a DOM element. Value actions set a string value on the intended control and dispatch native events through the sample harness. The expected member checks a selector's text exactly. See the source [example script](../garden-tile-pattern/examples/demo.js) for the implemented event dispatch. The same-origin example frame must load before evaluation. It is intended only for fixed local scenarios, not arbitrary remote or untrusted selector instructions.

## Exact integration touchpoints

| Panel | Action | Meaningful output |
| --- | --- | --- |
| [Scroll Index](../scroll-index/docs/data-contract.md) | #section Garden and #search A04 | #summary = 1 SCROLLS |
| [Scroll Case Sort](../scroll-case-sort/docs/data-contract.md) | #sort value 2 | #cases .card:first-child = S-3 · Lotus · 13 pages |
| [Classroom Desk Map](../classroom-desk-map/docs/data-contract.md) | #desk value 2 and Assign | Third displayed card contains selected fictional name |
| [Ink Swatches](../ink-swatches/docs/data-contract.md) | #alpha 35 | #summary = 35% OPACITY and style.opacity = 0.35 |
| [Paper Screen Grid](../paper-screen-grid/docs/data-contract.md) | #rows 6, #cols 5 | #summary = 30 PAPER PANELS and 9 SVG line elements |
| [Archive Exhibit Poster](../archive-exhibit-poster/docs/data-contract.md) | stamp ◈ and Ink theme | #stamp text ◈ and #poster[data-theme="Ink"] |

Use exact control values, especially selects whose human labels differ from machine values. For example, Classroom Desk Map's third option is 2, Lantern Program's first slot is 0, and Scroll Case Sort page count sort option is 2.

## Local export shapes

Only these current sample panels implement downloads:

- Scroll Tags: scroll-tags.json, array of selected strings in insertion order. The tested duplicate case yields ["Garden"].
- School Attendance: school-attendance.json, array in roster order, each record has name (fictional string) and present (boolean).
- Reflection Journal: reflection-journal.json, array of objects containing date, note and theme. Includes all saved entries even if the current search hides them.

There is no import endpoint, remote transmission, account, persistence guarantee, or private record system. Read each panel's own data contract before changing its model. If schema changes are deliberate, update the actual export browser assertion, documentation and relevant fixture in genuine one-path commits.

## Test extension boundary

Examples test exact text and successful browser operation. Deeper behavioral cases may assert attribute values, reorder, dynamic disablement, focus, downloaded JSON or undo history through UI. Keep these assertions inside each component's test file, then invoke the shared test runner. An output check on only one static screenshot cannot establish correct behavior.


## Candidate consumer boundary

Existing selectors and type-only scenario interfaces are not runtime component exports. Archive Curator and School Attendance are source-only due to named character records and Curator artwork coupling. Proposed JS/CSS-only candidate requires independently supplied compatible native markup. The source examples are separate fixtures; future installed tests must assert actual installed runtime paths and bytes rather than source fallback.
