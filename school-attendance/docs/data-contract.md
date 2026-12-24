# School Attendance: data and state

Mark fictional class attendance and save a local attendance snapshot as JSON.

Initial summary: **0/5 PRESENT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#all` (button, Mark all present)
- `#clear` (button, Clear attendance)
- `#export` (button, Export attendance)

## Application outputs

- `#summary` (span)
- `#meter` (progress)
- `#attendance` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5/5 PRESENT`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
