# Archive Curator: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#desk` (select, Desk); options: Moonlit ink, School records, Festival lanterns, Garden folios, Paper geometry
- `#assign` (button, Assign reader)
- `#check` (button, Check clues)
- `#undo` (button, Undo assignment)
- `#reset` (button, Reset puzzle)

## Feedback to verify

- `#summary` (span)
- `#readers` (div)
- `#desks` (div)
- `#clues` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/5 ASSIGNED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.
