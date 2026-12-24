# Paper Screen Grid: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Paper Screen Grid original fan-inspired illustration](../assets/paper-screen-grid.webp)

## Purpose and limits

Preview a decorative paper-screen lattice with selectable row and column divisions and frame tone. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **20 PAPER PANELS**.

Set Rows to 6 and keep Columns 5: summary becomes 30 PAPER PANELS and there are nine lines (5+4). Change Frame color to #a93235 and inspect that line strokes update. Change Columns independently and compare both line count and panel count; these are distinct quantities.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#rows` to `6` with the real native control.

The expected target is `#summary`, with text **30 PAPER PANELS**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The grid is a decorative SVG preview, not measured architecture or construction guidance. The native ranges limit input to 2–8 in normal use. Line count is r+c-2; cell count is r*c. Colors are drawn from native input, and no diagram export is provided.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other atelier controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
