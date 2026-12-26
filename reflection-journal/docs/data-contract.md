# Reflection Journal: DOM, state and data contract

[Component](../README.md) · [Implementation](../reflection-journal.js) · [Interaction test](../tests/interaction.cjs)

## State model

Entries form an array of objects with date, note, theme. Save requires a nonempty date and trimmed note; on success the note field is cleared and the entry is appended. Search lowercases the query and matches the note or theme only, not date. Removing an item uses object identity. Export serializes all entries, including those hidden by search.

The state is page-local; refreshing restores the defaults (the checked fields are listed in [initial-state.json](../tests/fixtures/initial-state.json)). This is not an API that accepts external or personal records.

## Source-specific edge behavior

A rejected Save writes an error to #status; subsequent successful saves or removals do not explicitly clear it, so that message can be stale. Save trims note before storing; date and theme remain selected, even when note clears. Duplicate date/note/theme records may exist independently and removal compares object identity. Search uses literal lowercased substring without trimming; export includes all records regardless of filter. A downloaded file may contain sensitive entered text, so only use deliberately shared fictional notes; no export executed in this review.

## Native inputs

| Document selector | Native control | Initial state and accepted options |
| --- | --- | --- |
| `#date` | Date / input | 2026-12-24 |
| `#note` | Reflection / textarea | Read a new folio. |
| `#theme` | Theme / select | School; choices: School (`School`), Friendship (`Friendship`), Art (`Art`) |
| `#save` | Save reflection / button | — |
| `#search` | Search / input | — |
| `#export` | Export journal / button | —; initially disabled |

These are the actual static controls captured by [controls.json](../contracts/controls.json). A document-level selector is scoped to this one page; dynamic rows/buttons are deliberately rendered by the actual script rather than listed as fixed IDs.

## Outputs and invariants

- `#summary` — span
- `#entries` — div
- `#status` — p, role=`status`

Blank date or note triggers Add date and reflection and does not insert an entry. Duplicate note text is not deduplicated; each object is separate. Search hides, not deletes; export is disabled only when total entries is zero. There is no account, persistent journal, synchronization or import. Avoid personal or sensitive writing.

## Observable contract

Initial fixture summary: `0/0 REFLECTIONS`. After the [sample actions](../examples/scenario.json), `#summary` has the exact text `0/1 REFLECTIONS`. The [expected-state fixture](../tests/fixtures/expected-state.json) supplies this comparison to the example harness. Read the [typed selector definitions](../types/component.d.ts) for the selector union and scenario shape. The static contract test checks manifest/fixture/selector references; the browser scenario checks behavior at three widths. Neither exposes a mutable application object or a network service.
