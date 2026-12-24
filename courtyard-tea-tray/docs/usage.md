# Courtyard Tea Tray: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Courtyard Tea Tray original fan-inspired illustration](../assets/courtyard-tea-tray.webp)

## Purpose and limits

Reserve fictional cup-shaped tiles on a paper courtyard tea tray and display occupied places. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/6 CUPS**.

Place an ink cup at Cup 1, choose Lavender and place it at Cup 3. Summary shows 2/6 CUPS. Select Ivory and activate Cup 1 to recolor it while the count stays two. Select Empty to remove a single cup; Clear arrangement resets the entire display.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#tray button:first-child`.
2. Set `#color` to `2` with the real native control.
3. Activate `#tray button:nth-child(3)`.

The expected target is `#summary`, with text **2/6 CUPS**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The tray is a fictional ornament, not an order form, inventory of actual cups or drink preparation advice. Choosing a decoration without activating a slot does nothing. One cup token per slot; clearing the arrangement is not undoable within the UI.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other courtyard controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
