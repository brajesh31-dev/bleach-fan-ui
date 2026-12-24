# Lantern Colors: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Lantern Colors original fan-inspired illustration](../assets/lantern-colors.webp)

## Purpose and limits

Design an original stylized paper lantern with selectable paper color, trim and decorative label. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **#AD92C4 PAPER**.

Choose paper #ffcc88 and label Iris; the ellipse takes the selected fill and the SVG text changes to Iris. Change trim and compare the border/caps independently of paper. Edit the label without changing colors. It is a decorative SVG preview, not instructions to build or light a lantern.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#paper` to `#ffcc88` with the real native control.
2. Set `#label` to `Iris` with the real native control.

The expected target is `#lantern text`, with text **Iris**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Changes are drawn on input, not stored to a backend or exported. Arbitrary text remains text, and there is no guarantee a very long label will fit inside the drawing. Colors are native input values, not arbitrary CSS expressions.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other courtyard controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
