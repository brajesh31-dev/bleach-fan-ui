# Garden Tile Pattern: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#tile` (select, Tile); options: Ivory, Ink, Clear
- `#mirror` (input, unlabeled visual button)
- `#undo` (button, Undo tile)

## Feedback to verify

- `#summary` (span)
- `#garden` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2/16 TILES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.
