# Archive Curator: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Archive Curator original fan-inspired illustration](../assets/archive-curator.webp)

## Purpose and limits

Solve a five-character illustrated archive categorization puzzle by assigning each reader to a unique folio desk. Check clues, undo assignments, and reset. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/5 ASSIGNED**.

Start with Ichigo selected, choose School records and select Assign reader. Next choose another reader and populate a second desk. Press Check clues to receive an exact count of matching assignments; it does not rearrange anything for you. Move an already assigned reader to another occupied desk and observe that total occupancy stays constant. Undo once and check again. Reset can itself be undone, so a completed answer is recoverable during this session.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#desk` to `1` with the real native control.
2. Activate `#assign`.

The expected target is `#summary`, with text **1/5 ASSIGNED**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

A repeated assignment to the same desk makes no new history entry and shows Reader already at this desk. Correctness feedback becomes pending after an assignment or undo. The uniqueness invariant is the number of distinct non-null reader indices, not the number of clicks. There is no export or persistent progress.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
