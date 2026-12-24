# Butterfly Memory: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Butterfly Memory original fan-inspired illustration](../assets/butterfly-memory.webp)

## Purpose and limits

Match four pairs of original decorative archive motifs with keyboard controls and move counting. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/4 MATCHES · 0 MOVES**.

Reveal Card 1 and Card 6 to match Iris and see 1/4 MATCHES · 1 MOVES. Try a mismatched pair among the remaining cards and observe that both are visible until the next choice. Then locate the remaining pairs. Reset returns to 0/4 and zero moves; the deck is deterministic, not shuffled.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#cards button:nth-child(1)`.
2. Activate `#cards button:nth-child(6)`.

The expected target is `#summary`, with text **1/4 MATCHES · 1 MOVES**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Clicking the same open index again before its partner does not count a move. Matched buttons are disabled; they cannot add further pairs. After a mismatch the next valid activation closes the previous pair, not a delayed timer. There is no leaderboard, export or saved progress.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other atelier controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
