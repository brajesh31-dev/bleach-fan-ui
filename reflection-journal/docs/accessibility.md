# Reflection Journal: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#date` (input, Date)
- `#note` (textarea, Reflection)
- `#theme` (select, Theme); options: School, Friendship, Art
- `#save` (button, Save reflection)
- `#search` (input, Search)
- `#export` (button, Export journal)

## Feedback to verify

- `#summary` (span)
- `#entries` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 0/1 REFLECTIONS. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.
