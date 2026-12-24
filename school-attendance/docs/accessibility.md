# School Attendance: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#all` (button, Mark all present)
- `#clear` (button, Clear attendance)
- `#export` (button, Export attendance)

## Feedback to verify

- `#summary` (span)
- `#meter` (progress)
- `#attendance` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 5/5 PRESENT. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.
