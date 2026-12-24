# Calligraphy Card: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#phrase` (input, Short phrase)
- `#dir` (select, Orientation); options: Vertical, Horizontal
- `#color` (input, Ink)

## Feedback to verify

- `#summary` (span)
- `#card` (div)
- `#ink` (div)
- `#status` (p, role=status)

In the sample, `#ink` must expose Garden. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.
