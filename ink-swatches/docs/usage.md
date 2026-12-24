# Ink Swatches: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Ink Swatches original fan-inspired illustration](../assets/ink-swatches.webp)

## Purpose and limits

Design three transparent decorative ink swatches with an adjustable common opacity and editable colors. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **80% OPACITY**.

Set Opacity to 35 and inspect 35% OPACITY. All three swatches become translucent while their hex labels remain readable. Change Ink B only and verify the middle card changes color without altering A and C. Move opacity back toward 100 to compare the solid appearance.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#alpha` to `35` with the real native control.

The expected target is `#summary`, with text **35% OPACITY**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Opacity is shared across three colors, not per-color. This is a screen preview over its actual background; no new blended color values or printer calibration data are derived, and nothing is exported. Slider value is a percentage, while CSS opacity is fractional.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other atelier controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
