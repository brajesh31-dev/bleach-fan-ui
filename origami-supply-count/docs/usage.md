# Origami Supply Count: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Origami Supply Count original fan-inspired illustration](../assets/origami-supply-count.webp)

## Purpose and limits

Track imaginary paper-craft stock with a maximum cap and independent reserves. No physical crafting instructions. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **13 AVAILABLE**.

Reserve one Ivory paper to see 12 AVAILABLE. Return it to restore 13 and observe Return becomes disabled for Ivory. Switch to Red paper and reserve repeatedly to reach zero for that supply; Reserve disables while Return stays available. Return one to make Reserve available again.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#reserve`.

The expected target is `#summary`, with text **12 AVAILABLE**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Counts are independent across supply types and bounded by the original per-item maxima in normal UI use. Switching selected supply only recomputes button availability. There is no procurement, payment or inventory synchronization with the real world; the demo state resets on reload.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other school controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
