# Archive Curator: visual system and customization

[Design system](https://github.com/brajesh31-dev/bleach-fan-ui/blob/main/docs/DESIGN_SYSTEM.md) · [Stylesheet](../archive-curator.css) · [Token contract](../design/tokens.json)

## Palette and hierarchy

This archive panel shares a rice-paper ground, dark ink typography, and vermilion/lavender accents. Original illustration communicates atmosphere, while real native controls and text feedback communicate behavior.

Preserve equal-width portrait strip positions (0%, 25%, 50%, 75%, 100%); replacing art with a single portrait would break the visual mapping. The reading and desk button borders must still distinguish selected/checked/pending under a changed palette.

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
