# Butterfly Paper: executable embedding example

This independent harness opens the actual standalone Butterfly Paper panel in a same-origin iframe. It is not a mocked implementation: Run sample applies the fixed sibling fixture to real controls in the component document, and checks the rendered output text. The sample data is fictional.

## Open and repeat

In the collection root, start a loopback static server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8080/butterfly-paper/examples/`. If working in the installed component folder alone, serve that folder as root and open `/examples/`. HTTP is needed for the local JSON fetch; do not disable browser origin protections to make a file URL work.

Wait for the example status **Ready: run the local example once, then reload.** The panel begins with the summary `75 DRAWING UNITS`. Press Run sample exactly once. The fixture actions are:

1. Set `#spread` to `90` and dispatch input/change through the native control.
2. Set `#upper` to `#aabbcc` and dispatch input/change through the native control.

The target `#summary` must contain exactly `90 DRAWING UNITS`. The harness strips surrounding whitespace, compares the result and reports **PASS: 90 DRAWING UNITS** on success. Run sample remains disabled until Reload panel resets the iframe and returns the harness to ready state.

## What this sample demonstrates

The spread range is a bounded ornamental drawing control, not a measurement of a living creature. The renderer does not generate instructions, animate wing motion or export SVG. Color changes preserve geometry and spread changes preserve the selected color values.

The example is deliberately one bounded use case. It does not establish every constraint or keyboard/assistive-technology behavior; read the [full state contract](../docs/data-contract.md) and [interaction test](../tests/interaction.cjs) for additional state transitions checked by the browser suite.

## Inspect and diagnose

- [scenario.json](scenario.json) declares the actual control targets and expected text.
- [demo.js](demo.js) loads the sibling JSON via relative fetch, checks that iframe document is ready, dispatches click or value events and reads the real output. It catches unavailable/disabled targets rather than fabricating a result.
- [Expected-state fixture](../tests/fixtures/expected-state.json) and [initial-state fixture](../tests/fixtures/initial-state.json) describe the reproducible visible state.

If the sample cannot load its fixture, use a local HTTP server and keep the example and component in the supported same-origin directory structure. If an assertion differs, reload the standalone and carry out the exact action sequence manually before inspecting its DOM. An invalid or rejected state is not a pass simply because the panel rendered.

From the collection checkout (not the single component package), `TEST_ONLY=butterfly-paper node tools/test-examples.cjs` exercises the runnable example at 930, 390 and 320 CSS pixels with the configured Playwright runtime. See the [collection example reference](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/EXAMPLES.md) and [installation](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/INSTALLATION.md). Do not feed untrusted remote selector instructions into the local harness, use real sensitive data, or substitute official anime assets.
