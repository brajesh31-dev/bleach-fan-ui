# School Library List: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![School Library List original fan-inspired illustration](../assets/school-library-list.webp)

## Purpose and limits

Track fictional school library reading list progress, filtering by completion state. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/4 READ**.

Mark Moon stories as read and switch Filter to Read. One row displays and summary remains 1/4 READ. Change to Unread to inspect the complementary three titles. Mark another title while viewing Unread and it disappears from that filtered list as its completion state changes. Reset clears completions but keeps the filter selection.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#books input:first-of-type`.
2. Set `#filter` to `Read` with the real native control.

The expected target is `#summary`, with text **1/4 READ**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The filter hides or shows rows without deleting titles or completion state. With Read selected and all state reset, no titles are rendered; switch to All to revisit the source list. There is no account, persistence or import/export.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other school controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
