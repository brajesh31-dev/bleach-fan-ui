# Courtyard Layout: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Courtyard Layout original fan-inspired illustration](../assets/courtyard-layout.webp)

## Purpose and limits

Place decorative lantern tokens across nine fictional exhibition spaces, remove tokens and count filled spaces. This is a paper diagram, not real event logistics. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/9 FILLED**.

Place Lavender in Space 1, switch Pattern to Vermilion and activate Space 2. The count becomes 2/9 FILLED. Switch Pattern to Empty and activate Space 1 to remove only that token. Reset diagram clears all nine. Changing the selector alone never places or removes a token.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#layout button:first-child`.
2. Set `#pattern` to `2` with the real native control.
3. Activate `#layout button:nth-child(2)`.

The expected target is `#summary`, with text **2/9 FILLED**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Each space contains one selected value. Recoloring a filled slot changes color but not occupied count. Reset does not provide an undo stack, and the array is ephemeral. It is a fictional decorative diagram, not a seating or fire-safety plan.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other courtyard controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
