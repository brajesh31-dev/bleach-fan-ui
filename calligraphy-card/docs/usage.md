# Calligraphy Card: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Calligraphy Card original fan-inspired illustration](../assets/calligraphy-card.webp)

## Purpose and limits

Compose original vertical or horizontal calligraphy text on a rice-paper card with ink color choice. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **VERTICAL CARD**.

Enter Garden; the ink text becomes Garden. Choose Horizontal and confirm the card changes orientation and summary shows HORIZONTAL CARD. Change Ink to a contrasting shade and then switch back to Vertical. The text persists in the current input while layout changes.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#phrase` to `Garden` with the real native control.
2. Set `#dir` to `horizontal` with the real native control.

The expected target is `#ink`, with text **Garden**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

There is no typeface loading, export, handwriting recognition or language translation. Input may be empty; the orientation summary still reports the selected orientation. Long phrases are not guaranteed to fit every narrow layout, so choose short decorative text as labelled.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other atelier controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
