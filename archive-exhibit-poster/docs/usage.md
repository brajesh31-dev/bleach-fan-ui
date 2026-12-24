# Archive Exhibit Poster: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Archive Exhibit Poster original fan-inspired illustration](../assets/archive-exhibit-poster.webp)

## Purpose and limits

Compose a peaceful fictional archive exhibit poster with a title, date, stamp and ink theme. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **POSTER READY**.

Choose the diamond stamp ◈ and Ink theme. The stamp output changes and the poster receives data-theme Ink. Edit Exhibit title and preview date, then clear the title to see INCOMPLETE. Restore a fictional title and valid date to restore readiness. No posting, printing or file export occurs.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#symbol` to `◈` with the real native control.
2. Set `#theme` to `Ink` with the real native control.

The expected target is `#stamp`, with text **◈**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Ready means only the required title/date are present. Whitespace-only title is incomplete. Stamp is one of ✦, ◈, ○ and theme is Rice paper or Ink; text is inserted literally. There is no remote exhibit booking or invitation service.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other atelier controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
