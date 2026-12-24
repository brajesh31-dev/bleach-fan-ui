# School Bulletin: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![School Bulletin original fan-inspired illustration](../assets/school-bulletin.webp)

## Purpose and limits

Compose a sample classroom notice with title, message and date and preview the printed notice. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **NOTICE READY**.

Change Title to Paper exhibition and inspect its preview immediately. Remove Message to see INCOMPLETE. Enter a fictional announcement and keep the date to restore NOTICE READY. Change date with the native control and observe its displayed value. Nothing is sent to readers; this is a local composition exercise.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#title` to `Paper exhibition` with the real native control.
2. Set `#body` to `` with the real native control.

The expected target is `#summary`, with text **INCOMPLETE**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Whitespace-only title or body is considered incomplete. A date string must be present; ready means these simple required fields are filled, not that the notice has been reviewed or published. The browser default date widget may present localized display while DOM .value remains an ISO date.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other school controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
