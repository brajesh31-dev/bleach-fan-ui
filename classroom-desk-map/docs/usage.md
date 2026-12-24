# Classroom Desk Map: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Classroom Desk Map original fan-inspired illustration](../assets/classroom-desk-map.webp)

## Purpose and limits

Assign fictional students to empty desks in a classroom chart, ensuring each student occupies at most one seat. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **0/6 OCCUPIED**.

Assign the initially selected Ichigo to Desk 1. Change Desk to the third displayed option and assign again. The first becomes Empty and the third Ichigo, with summary 1/6 OCCUPIED. Try placing another student on the same desk; this replaces the former occupant. Select Empty to clear just that slot.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Activate `#assign`.
2. Set `#desk` to `2` with the real native control.
3. Activate `#assign`.

The expected target is `#summary`, with text **1/6 OCCUPIED**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Student selection contains five named records plus Empty, and desk values are zero-based 0–5. Moving a name never duplicates them across desks. There is no attendance export, real student record, physical seating recommendation or undo stack. The currently rendered chart is a paper diagram, not a validated real class list.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other school controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
