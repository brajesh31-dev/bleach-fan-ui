# Origami Supply Count: data and state

Track imaginary paper-craft stock with a maximum cap and independent reserves. No physical crafting instructions.

Initial summary: **13 AVAILABLE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#item` (select, Supply); options: Ivory paper, Lavender paper, Red paper
- `#reserve` (button, Reserve sheet)
- `#return` (button, Return sheet)

## Application outputs

- `#summary` (span)
- `#supply` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `12 AVAILABLE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
