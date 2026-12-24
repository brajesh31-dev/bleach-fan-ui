# Responsiveness, asset loading and performance review

These static components are intended to work without runtime framework packages, but a small dependency set is not itself a performance benchmark. This guide separates currently observed test checks from performance measurements a maintainer would need to make.

## Runtime loading model

The gallery constructs 25 cards on page load and marks their images lazy. The currently selected panel lives in a single iframe; switching previews replaces the frame's source and disconnects its previous ResizeObserver when the new document loads. The gallery filters existing elements by hidden instead of re-fetching a list. It does not call a remote search service. Each standalone page has its own HTML, CSS, JS and art, and does not import the runtime of other components.

The actual browser gallery test explicitly sets each image to eager for verification and awaits decode, proving the referenced artwork can load; this is a verification choice, not a claim about lazy-load performance or actual user network timing. Individual component tests decode the source image and assert document width stays within viewport. Code-only tests run the same interactions with neutral SVG placeholders after asset replacement.

## Responsive verification

Existing tests:
- Actual panel behavior at 930, 390 and 320 CSS pixels, with reduced-motion requested for the smallest width.
- Gallery card count, search/filter, preview, iframe fit, image decodes and no browser/HTTP errors at all three widths.
- Executable examples in real iframe mode at all three widths, including reload behavior and absence of failed referenced resources.

The gallery uses measured main-element height from the same-origin iframe, with a minimum height of 450, and its browser test waits until the rendered iframe fits within a small tolerance of that measured height. A variable viewport or custom component can affect this calculation, so inspect actual text wrapping, focus and scrollbar behavior after changing CSS. A narrow viewport test doesn't prove that every embedded host width or orientation behaves identically.

## Practical measurement recipe

1. Record the exact revision, browser, test machine, source versus staged edition, and whether assets are already cached. Use a fresh browser context for cold measurements and distinguish them from repeat visits.
2. Load the actual gallery on a loopback static server; inspect developer tools for request counts and individual transferred sizes. Do not treat total filesystem size as real network transfer or timing.
3. Observe image lazy loading and the sequence of one active iframe. Switch between components and exercise their actual controls. Note unexpectedly repeated loads or expensive layouts, without confusing expected frame changes with duplicate requests.
4. If instrumenting a local derivative, use standard browser performance tooling to measure specific tasks over repeated runs. Report point-in-time numbers with test conditions and avoid generalizing from one run.
5. Re-run real browser width checks and fixture examples after any optimization; visual appearance and state semantics must remain correct.

## Review changes with actual user value

Keep component scripts focused, avoid adding runtime dependencies merely for state that native controls and local maps/arrays already handle, and do not preload all image assets or component frames without a measured reason. Preserve lazy gallery art and asset path identity if redesigning. CSS edits that reduce layout cost should not remove focus states or hide important feedback. Generated package outputs are separate from the runtime Pages artifact; the source's 700+ documentation/test files are not all sent to a gallery visitor.

The current suite does not measure Core Web Vitals, memory budgets, all CPU classes or every browser. Those would require explicit measured benchmarks. See [testing](TESTING.md) and [accessibility](ACCESSIBILITY.md) for the evidence we do have.
