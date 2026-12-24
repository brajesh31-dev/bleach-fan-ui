# Ink Panel Collage: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Ink Panel Collage original fan-inspired illustration](../assets/ink-panel-collage.webp)

## Purpose and limits

Layer three original decorative paper rectangles in a collage; reorder their stacking sequence and adjust opacity. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **INK → IVORY → LAVENDER**.

With Ink selected, choose Bring to front. Order becomes IVORY → LAVENDER → INK; the last rendered element is ink. Set Opacity to 50 and compare the overlap. Move Lavender forward again and note that it becomes last while the remaining order stays intact.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#front`.

The expected target is `#summary`, with text **IVORY → LAVENDER → INK**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The array always contains three unique layer names. Bringing a top layer forward leaves order equivalent. Opacity ranges 25–100 and is shared. There is no export, drag action, image editor or per-layer alpha. Reload recreates default order and opacity.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other atelier controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
