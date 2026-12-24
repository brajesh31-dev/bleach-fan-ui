# Garden Tile Pattern: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Garden Tile Pattern original fan-inspired illustration](../assets/garden-tile-pattern.webp)

## Purpose and limits

Create an ornamental stepping-stone pattern on a decorative 4×4 garden illustration with optional symmetrical pairs. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/16 TILES**.

On the default mirrored setting, activate Tile 1 to place ivory at Tile 1 and Tile 13. The summary becomes 2/16 TILES. Undo restores 0/16. Turn Mirror off and place Ink in one tile; only that location should change. With Mirror on, Clear also clears both vertically aligned mirrored positions in the same column.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#garden button:first-child`.

The expected target is `#summary`, with text **2/16 TILES**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The mirror axis is across rows, not left-right across columns; this is why tile 1 relates to tile 13. Undo snapshots each activation including a mirror pair. The renderer counts nonzero cells, so recolor need not change occupancy. The arrangement has no external plan or physical dimensions.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other courtyard controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
