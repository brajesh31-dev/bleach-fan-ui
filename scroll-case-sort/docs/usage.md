# Scroll Case Sort: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Scroll Case Sort original fan-inspired illustration](../assets/scroll-case-sort.webp)

## Purpose and limits

Order fictional scroll cases by title, reference number or displayed page count. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **3 CASES**.

Select Page count. Lotus (13), Bamboo (20), Moon (31) appear in that order. Check Reverse and Moon moves to the top. Choose Title with Reverse still checked; the order follows the new key and the current direction rather than resetting the checkbox. The count remains three in every sort mode.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#sort` to `2` with the real native control.

The expected target is `#cases .card:first-child`, with text **S-3 · Lotus · 13 pages**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Sorting changes presentation only. References and page counts do not change and no items are discarded. A reverse toggle is not a new sort column. The three immutable fictional records provide a deterministic regression case; no remote catalog or item editing is exposed.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
