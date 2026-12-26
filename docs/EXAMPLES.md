# Executable examples

Serve the checkout over local HTTP, navigate to a component's examples folder and press Run sample. The iframe loads the real component; the example fetches its sibling scenario.json, checks its same-origin document, triggers the listed action(s) and compares exact text to an expected value.

Scenario schema:
- component/title/description identify the case;
- actions are {kind: "click", selector: "…"} or {kind: "value", selector: "…", value: "…"};
- expected is {selector: "…", text: "…"}.

Use native DOM values for selects, ranges and color fields. Examples do not accept arbitrary remote selectors or upload data. Reload the panel before repeating. Source examples are developer aids and should not be embedded from an untrusted origin. Type declarations document the fixture shape.

The gallery browser tests and component interaction suites exercise more states than a single example. The example suite checks every sample at three widths.

## An actual scenario from Scroll Index

```json
{
  "component": "scroll-index",
  "title": "Scroll Index",
  "description": "Select Garden, then search the exact reference A04.",
  "actions": [
    {"kind": "value", "selector": "#section", "value": "Garden"},
    {"kind": "value", "selector": "#search", "value": "A04"}
  ],
  "expected": {"selector": "#summary", "text": "1 SCROLLS"}
}
```

This demonstrates intersection of a category and text filter. The fixture does not set a hidden model array or simulate a server response. The frame loads the real component page, sets only its actual DOM inputs and dispatches the appropriate events. See the [actual checked-in fixture](../scroll-index/examples/scenario.json) for the complete description. The [component interaction test](../scroll-index/tests/interaction.cjs) adds an intermediate assertion that Garden shows two scrolls.

## Author a meaningful scenario

1. Inspect component HTML and current behavior. Choose a control sequence which changes a real state, not a static image or title that never changes.
2. Read initial values in the native control contract and confirm the exact machine-value strings for selectors. Some displayed choices use numeric values that differ from the label, e.g. Classroom Desk Map's third option is value 2.
3. Describe the visible result and intended constraint (unique assignment, bounded stock, case count, filtered list, color/geometry, etc.).
4. Select a target whose text is meaningful and precise. For ordering, use a specific card such as `#cases .card:first-child` rather than the unchanged total count. For a changed preview use the actual output target such as `#stamp` or `#ink`.
5. Update the expected fixture when changing the scenario. Execute it via the example UI and the browser runner; don't only compare fixture JSON to itself.
6. Add independent behavior assertions to the scenario suite for boundaries, undo and actual exports. The example harness expects text results and is not a general-purpose download validator.

The installed examples intentionally use a fixed local sample with ordinary input data. Do not make externally supplied selector strings executable fixture instructions. Each scenario executes in its own component document. Reload is part of sample reproducibility; changing one panel doesn't alter another panel's model.

## Example verification matrix

- Source example: real iframe and local scenario, result text exact, image decode, width check, no HTTP/page errors, and reloading restores the harness's run capability.
- Built Pages: the same test-examples runner can point to an explicitly built artifact using EXAMPLE_ROOT; this checks that all example runtime and scenario files actually got copied.
- Historical neutral stage example checks belong to v0.1.0. Verified v0.1.1 contains no examples or HTML; use authorized source fixtures separately and load actual installed JS/CSS bytes for any future approved consumer verification.
- Manual review: run samples with real keyboard interactions, assess focus after dynamic updates, and compare output without art. A programmatic event is not a complete keyboard test.

Use [test recipes](TESTING.md) for commands and [API reference](API_REFERENCE.md) for the precise fixture contract and actual state-pattern examples.
