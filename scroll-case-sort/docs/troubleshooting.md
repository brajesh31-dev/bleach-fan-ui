# Scroll Case Sort: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Order by page count; Lotus is the shortest fictional case. Toggle reverse to reverse ordering.

Expected result: `#cases .card:first-child` contains `S-3 · Lotus · 13 pages`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/scroll-case-sort.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=scroll-case-sort node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.
