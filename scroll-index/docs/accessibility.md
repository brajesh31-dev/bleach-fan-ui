# Scroll Index: accessibility review and keyboard behavior

[Usage](usage.md) · [Actual control inventory](data-contract.md#native-inputs) · [Browser scenario](../tests/interaction.cjs)

## Interaction and feedback

The text field can be edited with ordinary keyboard input and the labelled select offers its native keyboard behavior. Check results and numeric summary after changes, including zero results. The cards are rendered as read-only divs; they are not buttons or links to private records. Verify the search label and output remain intelligible without the art.

Use Tab and Shift+Tab to navigate native interactive elements. For ordinary buttons, Enter or Space activates; selects, checkboxes and ranges use the browser's own keyboard conventions. Native color and date pickers differ by browser and operating system. Do not infer their screen-reader behavior from a successful programmatic fill.

## Review procedure

1. Reload the panel at desktop width, then repeat at 390 and 320 CSS pixels. Verify the focused control stays visible and there is no horizontal overflow.
2. Perform the [worked sequence](usage.md#exact-executable-fixture) using the keyboard where supported, verify the expected target `#summary` and summary. Review the additional state transitions described in the usage guide.
3. Observe selection, disabled state, validation and focus after any dynamically rendered update. For a control that removes the focused item, verify where focus goes; do not assume focus management unless implemented.
4. Inspect the same interaction with reduced-motion enabled, high zoom and a screen reader where available. Palette customization also warrants real contrast review; automated width checks do not establish conformance.

The test harness exercises each actual scene at 930, 390 and 320 CSS pixels, with reduced motion requested at 320. A passed scenario establishes the asserted behavior, image decode, overflow check and absence of page errors, not comprehensive WCAG certification.
