# Shelf Labels: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Shelf Labels original fan-inspired illustration](../assets/shelf-labels.webp)

## Purpose and limits

Design a local set of printable shelf labels with prefix, quantity and separator choices. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **4 LABELS**.

Start with FOLIO and four generated labels. Set count to 6 and use the slash separator so the first item reads FOLIO/01. The sixth is FOLIO/06. Clear Prefix to see INVALID and an empty preview; restore it to render immediately. Use the middle-dot separator to explore a different printed style.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#count` to `6` with the real native control.
2. Set `#sep` to `/` with the real native control.

The expected target is `#labels .card:first-child`, with text **FOLIO/01**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Blank prefix, count below 1, above 12 or noninteger input empties the preview instead of truncating or retaining stale results. Separators are limited to hyphen, middle dot or slash in the native select. This is a screen preview, not a PDF, printer integration or database.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
