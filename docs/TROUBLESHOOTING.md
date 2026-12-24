# Collection troubleshooting

- If the gallery fails to preview, use a local static server at 127.0.0.1 and ensure relative directories are intact.
- If an example's result says it cannot load the fixture, use HTTP; file URLs may prohibit local fetch.
- If an install command fails with authentication or version errors, check registry scope, package visibility and confirmed publication; the offline illustrated archive is an independent route.
- If browser downloads fail in an environment, do not bypass provider restrictions. The test guide records a legitimate existing Chromium fallback and notes the managed browser was not verified locally.
- For component-specific faults, use its docs/troubleshooting.md and example fixture.

Submit genuine reproducible problems through the issue templates; privately report security vulnerabilities.

## Decision table

| Symptom | Isolate the layer | Concrete check |
| --- | --- | --- |
| Gallery search shows zero chapters | Query/group filter | Clear query then choose All; the gallery should have 25 cards |
| Gallery loads but selected panel is blank | Runtime path or iframe | Try Open standalone; verify component entry/CSS/JS/art paths |
| Standalone works but sample runner fails | HTTP origin, fixture or selector | Run local server; inspect scenario/expected text; compare actual DOM ID and values |
| Image missing in source but neutral placeholder appears in package | Edition and asset path | Verify source WebP versus code-only replacement SVG; do not expect fan art in code-only distribution |
| Data appears hidden | Component model semantics | Read current filters and count; Reflection Journal search hides saved entries rather than deleting them |
| Another click does not increase count | Duplicate, overwrite or boundary rule | For Scroll Tags duplicate selection is rejected, and moving a Classroom Desk Map name retains unique occupancy |
| Existing archive install works but registry install fails | Authentication or version availability | Check GitHub package name, published version and appropriate read scope; avoid the public npm endpoint |
| CI verification fails on browser installation | Runtime provisioning | Inspect install step and provider error; do not bypass restrictions; local existing browser verification must be distinguished |
| Pages upload successful but user sees an old artifact | Deployment or caching | Confirm actual deploy job, final commit, live entry/asset contents and user-observed URL |
| Security advisory check cannot complete | Audit connectivity | Record unknown advisory result rather than reporting zero vulnerabilities |

## A reproducible local investigation

Start a loopback static server, open the component directly, reload and reproduce its documented usage steps. Confirm native input values and visible output from a fresh session. In a developer console, inspect the exact expected output selector without mutating panel state. If programmatic interaction is needed, use a same-origin executable sample rather than exporting a whole private browser session.

Run the targeted static contract and browser scenario from [testing](TESTING.md). If the standalone scenario succeeds, reproduce through the gallery preview and executable fixture. If a built artifact is suspected, point the example test at the exact artifact projection. Test both 390 and 320 widths, and compare behavior with reduced motion. Note whether the problem appears in the illustrated source only or staged code-only version too.

For a file-path issue, compare source manifests and actual case-sensitive path names. GitHub Pages deployments are project-relative, so a link beginning with a domain root slash may behave differently from a relative link under the repository path. Verify the actual deployed URL and contents, not just local filesystem paths.

## Report actionable evidence

Use component name and exact revision, browser/viewport, edition, reproduction steps, expected versus actual result, and relevant test assertion. Include a small non-sensitive screenshot only if it adds context. Avoid credentials, real personal information and unrelated machine logs. Development environment failures and genuine component regressions may require different fixes. The [issue triage runbook](ISSUE_TRIAGE.md) provides separate categories and a verification plan.
