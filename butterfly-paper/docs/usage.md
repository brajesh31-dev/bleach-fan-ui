# Butterfly Paper: practical usage and walkthrough

[Back to component](../README.md) · [Runnable source](../index.html) · [Worked example](../examples/index.html)

![Butterfly Paper original fan-inspired illustration](../assets/butterfly-paper.webp)

## Purpose and limits

Select the original geometric paper butterfly colors and display symmetrical wing shapes. No living insects or real-world instructions. The sample data and decoration are fictional, and this is a standalone, local demonstration.

## A worked interaction

Open the standalone panel in a modern browser. Start from fresh state before comparing the example. The initial summary in the checked fixture is **75 DRAWING UNITS**.

Set Wing spread to 90; summary shows 90 DRAWING UNITS. Choose #aabbcc for Upper wings and compare both top polygons. Change lower wings without altering upper color. Move to either slider endpoint and observe that the symmetry and center remain, with no physical measurement implied.

## Exact executable fixture

The example at [examples/index.html](../examples/index.html) runs this real sequence on the component iframe:

1. Set `#spread` to `90` with the real native control.
2. Set `#upper` to `#aabbcc` with the real native control.

The expected target is `#summary`, with text **90 DRAWING UNITS**. Run sample waits for the local iframe, executes the sibling [scenario.json](../examples/scenario.json), and evaluates the expected text rather than displaying prewritten demo output.

## Constraints and recovery

The spread range is a bounded ornamental drawing control, not a measurement of a living creature. The renderer does not generate instructions, animate wing motion or export SVG. Color changes preserve geometry and spread changes preserve the selected color values.

## Related panels and deeper material

The [component catalog](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/README.md#component-catalog) groups other courtyard controls. Read the [state contract](data-contract.md) before adapting state or validation, [integration](integration.md) for the npm archive/embed route, and [troubleshooting](troubleshooting.md) to distinguish an input mistake from a regression.
