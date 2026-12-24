# Archive Loan Desk: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Archive Loan Desk original fan-inspired illustration](../assets/archive-loan-desk.webp)

## Purpose and limits

Track fictional folio loans and returns with a one-copy availability limit for each title. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0 ON LOAN**.

With Moon archive and Ichigo selected, press Loan folio. Try the same title again with another borrower and see Folio already borrowed; the original assignment stays. Use Return Moon archive to restore availability, then loan a different folio. A single borrower may hold several different folios because the one-copy rule belongs to the folio.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#loan`.
2. Activate `#loan`.

The expected target is `#summary`, with text **1 ON LOAN**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

An occupied folio cannot be reassigned until returned; repeated requests leave total active loans unchanged. Return sets that key to null. This fictional one-copy demonstration has no real loan dates, borrowing history, checkout service, or export.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other archive controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
