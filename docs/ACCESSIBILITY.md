# Accessibility review handbook and evidence

The collection uses native HTML controls, readable labels, visible text feedback, focus treatment, and responsive independent pages. The test suite exercises real interactions at 930, 390 and 320 CSS pixels, with reduced motion requested at 320. These facts support a specific test claim, not a blanket WCAG or accessibility certification.

## Current evidence

| Mechanism | Concrete example | Verification scope |
| --- | --- | --- |
| Native controls | Scroll Index search/section, Folio Bookmarks Page and Label, design range/color inputs | Scenario actions run through real browser controls |
| Accessible names on dynamically drawn buttons | Archive Curator readers/desks, courtyard spaces, garden tiles, memory cards | Individual tests use name lookup and some Enter key activation |
| Visible and textual feedback | Unique assignment count, duplicate error status, readiness or invalid count | Actual expected text and some dynamic element status checks |
| State indicators | aria-pressed on gallery filters and current reader, native disabled Undo/Return/Export | Browser tests exercise intended behavior; manual review still important |
| Narrow layout | every standalone panel, gallery and executable example | Scroll width and image decode checks at three widths |
| Reduced motion | test contexts request reduce at 320; gallery chooses appropriate scroll behavior | Existing behavior reviewed at narrow width, not every platform |

A browser action that sets a value programmatically is not proof that all keyboard, touch or assistive technology configurations can operate the UI. Test source browser assertions are available in each component folder and the gallery's own runner. Do not confuse test viewport widths with specific device certifications.

## Manual test pass

1. Start with fresh standalone state at desktop size. Navigate with Tab and Shift+Tab through inputs, dynamic grid buttons and any actions; make sure focus is visible, order is logical and labels sufficiently describe the action.
2. Use standard native keys, including arrow keys for range and select controls, Space for checkboxes, and Enter/Space for buttons. Color/date picker interactions vary by environment; test the actual picker.
3. Exercise real success, invalid and reversible states. For a row that is dynamically removed or rebuilt, inspect where focus lands. The curator explicitly restores focus for some rendered reader/desk buttons, garden and courtyard buttons restore their indices, but not every dynamic list manages focus after removal. Butterfly Memory disables matched cards; this deserves manual focus review after a match.
4. At 390 and 320 CSS pixels, check horizontal overflow, legibility of labels and controls, touch target accessibility and the relationship between text and art. Also test enlarged text/zoom and a small landscape viewport: these are additional manual review cases beyond the three listed widths.
5. Repeat with reduced-motion preference. Check that the gallery scroll behavior is still usable and changing previews moves focus appropriately.
6. Review with a screen reader where available. Read out dynamic status messages after invalid input or successful assignment. A summary span is not automatically a live announcement; inspect actual markup and delivery behavior before claiming it announces changes. The status paragraph role and dynamic button names are concrete sources to inspect.

## Visual customization caveats

Many panels allow user-selected colors. Contrast of arbitrary hex choices against paper, ink or ivory cannot be prevalidated by three responsive tests. For a new theme, check both normal and focus states, selected/disabled actions, summary text, and meaningful data labels. Don't rely only on red/green or lavender/vermilion distinctions; e.g. courtyard tokens have named empty/color states, while Ink Swatches prints hex text and opacity summary.

Decorative imagery contributes atmosphere, while the actual controls expose behavior without requiring character recognition. The historical v0.1.0 neutral SVG was deliberately different artwork but the native interactions should remain reachable. Keep meaningful image alternatives when artwork is present, and avoid substituting an image for text labels or actual clickable elements.

## Reporting a defect

Use the [accessibility issue template](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/.github/ISSUE_TEMPLATE/accessibility.yml), identify component/commit, source or package edition, browser/OS and assistive technology if appropriate, exact sequence, expected and actual focus/announcement/visible result. Include no personal data. Component-specific accessibility guides show the actual named controls and current verified behavior; use [the catalog](../README.md#component-catalog) to find one.

A fully verified fix requires meaningful regression and appropriate manual confirmation. The existence of this handbook and passing tests alone are not a guarantee of conformance.
