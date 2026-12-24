# Executable examples

Serve the checkout over local HTTP, navigate to a component's examples folder and press Run sample. The iframe loads the real component; the example fetches its sibling scenario.json, checks its same-origin document, triggers the listed action(s) and compares exact text to an expected value.

Scenario schema:
- component/title/description identify the case;
- actions are {kind: "click", selector: "…"} or {kind: "value", selector: "…", value: "…"};
- expected is {selector: "…", text: "…"}.

Use native DOM values for selects, ranges and color fields. Examples do not accept arbitrary remote selectors or upload data. Reload the panel before repeating. Source examples are developer aids and should not be embedded from an untrusted origin. Type declarations document the fixture shape.

The gallery browser tests and component interaction suites exercise more states than a single example. The example suite checks every sample at three widths.
