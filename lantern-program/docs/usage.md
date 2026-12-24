# Lantern Program: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Lantern Program original fan-inspired illustration](../assets/lantern-program.webp)

## Purpose and limits

Arrange an imaginary courtyard festival program in a sequence and preview the time slots. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **4 ACTIVITIES**.

Select Lantern display and Slot 1, then Place activity. It becomes the 18:00 card; Paper exhibition, Tea table and Garden songs shift later while keeping their relative order. Move the same activity into Slot 4 and inspect the 21:00 position. Try the other activity names to see how insertions recompute times.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#activity` to `Lantern display` with the real native control.
2. Activate `#move`.

The expected target is `#program .card:first-child`, with text **18:00 · Lantern display**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

Slots displayed 1–4 have internal values 0–3. A move to the current position leaves the ordering equivalent. Count stays 4 ACTIVITIES and there is no addition, removal, time entry or real event scheduling. Reload returns to the original fictional schedule.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other courtyard controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
