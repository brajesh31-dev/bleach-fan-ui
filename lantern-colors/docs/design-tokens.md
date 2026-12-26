# Lantern Colors: visual system and customization

[Design system](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/DESIGN_SYSTEM.md) · [Stylesheet](../lantern-colors.css) · [Token contract](../design/tokens.json)

## Palette and hierarchy

This courtyard panel shares a rice-paper ground, dark ink typography, and vermilion/lavender accents. Original illustration communicates atmosphere, while real native controls and text feedback communicate behavior.

Keep the fixed center and ratios of ellipse/caps as a decorative drawing; adapt styling without using it as a physical scale. Ink, lavender and vermilion defaults can be overridden, but summary and input values should stay synchronized.

| CSS token | Current declared value |
| --- | --- |
| `--ink` | `#22202b` |
| `--jade` | `#635478` |
| `--paper` | `#faf5e9` |
| `--cream` | `#fff9e8` |
| `--red` | `#a93235` |
| `--gold` | `#9b79b6` |

## Safe customization

Add overrides after the supplied stylesheet in a copy you control. Start with a single palette change, inspect focus outlines, disabled buttons and summary/message contrast, and repeat the actual panel scenario. Do not remove labels, native semantics or reduced-motion handling to achieve a screenshot aesthetic. Keep the layout usable at 930, 390 and 320 CSS pixels. Underlying anime imagery remains excluded from the original-code MIT license. The separate verified v0.1.1 code-only preview includes exact JS/CSS and existing vetted type-only declarations but no HTML or artwork, including neutral replacements. Supply compatible authorized consumer markup and independently authorized decoration if needed.

## Review before changing a token

Use the [machine-readable design token map](../design/tokens.json) to keep the developer contract consistent when changing source values. Report specific visual regression screenshots with viewport/device context; original art is not a screenshot of functional state.
