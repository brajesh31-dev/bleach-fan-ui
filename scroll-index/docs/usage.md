# Scroll Index: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Scroll Index original fan-inspired illustration](../assets/scroll-index.webp)

## Purpose and limits

Search a fictional collection of archive scroll records, filtering by archive section and reference number. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **4 SCROLLS**.

Choose Garden to show A01 and A04. Enter A04 or iris to reduce the list to Iris Garden. Enter a nonsensical reference to see zero matches. Clear the query while keeping Garden to return to two records; choose All to restore four. This is a live local filter, not an editable record database.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#section` to `Garden` with the real native control.
2. Set `#search` to `A04` with the real native control.

The expected target is `#summary`, with text **1 SCROLLS**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

An empty query matches every row within the chosen section; leading and trailing spaces are ignored. A query found in a different section returns zero because predicates intersect. Matching is substring-based; it is not a fuzzy search, and there is no paginated network request or download.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
