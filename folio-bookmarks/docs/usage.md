# Folio Bookmarks: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Folio Bookmarks original fan-inspired illustration](../assets/folio-bookmarks.webp)

## Purpose and limits

Save distinct numbered folio bookmarks with required nonblank labels and sort them in page order. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0 BOOKMARKS**.

Save the default page 12. Change Page to 3, edit the label if desired, and save again. Page 3 comes before page 12. Save page 3 with a new label to verify replacement rather than duplicate count. Remove page 12 via its named button; to restore it, enter the page and label again.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#save`.
2. Set `#page` to `3` with the real native control.
3. Activate `#save`.

The expected target is `#summary`, with text **2 BOOKMARKS**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Valid pages are integers 1 through 200 and a trimmed nonempty label is required despite the compact description referring to optional labels. Blank, decimal, zero or 201 is rejected with Enter a page and label. There is no undo stack or file export; removal is recoverable only by re-adding known information.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
