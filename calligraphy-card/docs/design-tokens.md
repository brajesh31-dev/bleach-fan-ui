# Calligraphy Card: visual system and customization

[Design system](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/DESIGN_SYSTEM.md) · [Stylesheet](../calligraphy-card.css) · [Token contract](../design/tokens.json)

## Palette and hierarchy

This atelier panel shares a rice-paper ground, dark ink typography, and vermilion/lavender accents. Original illustration communicates atmosphere, while real native controls and text feedback communicate behavior.

Keep the data-dir attribute and its styling relationship intact when changing writing mode. The color input affects #ink, not the page palette. Leave enough space for vertical/horizontal text, particularly with longer phrases.

| CSS token | Current declared value |
| --- | --- |
| `--ink` | `#22202b` |
| `--jade` | `#a93235` |
| `--paper` | `#faf5e9` |
| `--cream` | `#fff9e8` |
| `--red` | `#a93235` |
| `--gold` | `#9b79b6` |

## Safe customization

Add overrides after the supplied stylesheet in a copy you control. Start with a single palette change, inspect focus outlines, disabled buttons and summary/message contrast, and repeat the actual panel scenario. Do not remove labels, native semantics or reduced-motion handling to achieve a screenshot aesthetic. Keep the layout usable at 930, 390 and 320 CSS pixels. If redistributing software, supply your own authorized decoration or the neutral staged assets; the underlying anime imagery is excluded from the original-code MIT license.

## Review before changing a token

Use the [machine-readable design token map](../design/tokens.json) to keep the developer contract consistent when changing source values. Report specific visual regression screenshots with viewport/device context; original art is not a screenshot of functional state.
