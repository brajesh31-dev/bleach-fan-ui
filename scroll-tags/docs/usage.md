# Scroll Tags: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Scroll Tags original fan-inspired illustration](../assets/scroll-tags.webp)

## Purpose and limits

Apply one or more distinct category tags to an imaginary archive case and export the tag list. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0 TAGS**.

Add Garden twice and note that the summary remains 1 TAGS and the second action reports Tag already attached. Select School, add it and remove Garden. Export at this point produces an array containing only School. Removing the last row disables Export tags until another tag is added.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#add`.
2. Activate `#add`.

The expected target is `#summary`, with text **1 TAGS**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Duplicate insertion is rejected rather than incrementing a counter. Removing a tag does not remove the allowed option, and re-adding places it at the end of the current sequence. Export is disabled on an empty set and never sends anything to a server.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
