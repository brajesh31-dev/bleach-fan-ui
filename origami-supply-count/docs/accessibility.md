# Origami Supply Count: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#item` (select, Supply); options: Ivory paper, Lavender paper, Red paper
- `#reserve` (button, Reserve sheet)
- `#return` (button, Return sheet)

## Feedback to verify

- `#summary` (span)
- `#supply` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 12 AVAILABLE. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.
