# School Attendance: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![School Attendance original fan-inspired illustration](../assets/school-attendance.webp)

## Purpose and limits

Mark fictional class attendance and save a local attendance snapshot as JSON. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/5 PRESENT**.

Mark Rukia and inspect the 1/5 PRESENT summary and meter. Export attendance and inspect the second array entry, present true, while the other entries remain false. Mark all present to reach 5/5, then Clear attendance to return to 0/5. A downloaded snapshot stays unchanged even if checkboxes are subsequently edited.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#all`.

The expected target is `#summary`, with text **5/5 PRESENT**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The export button is available even for zero present, because an all-false snapshot is meaningful. This is a fictional sample, not an attendance service for real people; no timestamps, real identities, uploading, or saved roster edits are supported.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other school controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
