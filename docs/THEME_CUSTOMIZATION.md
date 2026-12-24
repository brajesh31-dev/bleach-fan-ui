# Theme customization and visual change workflow

The archive style uses quiet editorial panels, original decorative artwork, black-ink text, rice paper, lavender and vermilion. Customization is possible because each independent component has its own CSS, HTML and script. You can also reuse the code-only edition with neutral decoration instead of the fan artwork.

## 1. Start with a verified visual baseline

Open [Archive Curator](../archive-curator/index.html) from a local static server and test an actual assignment. Before changing the appearance, confirm the example expects 1/5 ASSIGNED. Identify the native controls and dynamic state labels. Inspect [the component stylesheet](../archive-curator/archive-curator.css) and [its token map](../archive-curator/design/tokens.json).

The six custom properties are currently repeated in each standalone stylesheet. Override them after the existing style in a derivative page or your own local CSS:

```css
:root {
  --ink: #24252d;
  --paper: #faf7ed;
  --cream: #fffdf3;
  --jade: #643f84;
  --red: #643f84;
  --gold: #8ea3bd;
}
```

This is an illustrative override, not a tested accessible palette. The historical jade/gold names are not literal hue labels in the original. Review contrast, text size, disabled/select states and focus before adopting any palette. Many backgrounds/borders are literal CSS properties and will require explicit review as well.

## 2. Preserve state selectors and readability

Curator reader selection uses aria-pressed, and desk correctness is written into data-correct. Do not remove these attributes or change the logic just to simplify CSS selectors. Maintain names and actual summary even when tokens or portraits are changed. The portrait crop is five equally spaced positions, so a new single image is not directly interchangeable with the original strip without adaptation.

For [Ink Swatches](../ink-swatches/docs/design-tokens.md) keep opacity on swatch shapes rather than their text labels. For [Calligraphy Card](../calligraphy-card/docs/design-tokens.md), preserve the orientation marker #card[data-dir]. For [Archive Exhibit Poster](../archive-exhibit-poster/docs/design-tokens.md), distinguish dark Ink and Rice paper themes without relying only on color. For [Paper Screen Grid](../paper-screen-grid/docs/design-tokens.md), keep the viewbox responsive and distinguish cell count from line count.

## 3. Replace decoration legitimately

The illustrated source displays original unofficial fan-inspired art. Do not redistribute it as if the original-code MIT license included anime imagery. For a reusable package choose the code-only distribution which substitutes original neutral geometric SVGs. Keep its relative paths and labels coherent, or supply rights-cleared art you own. Do not remove attribution notices or add official artwork merely to improve a thumbnail. The underlying component logic should still be usable without recognizing the subject of decorative art.

## 4. Verify one change at a time

If updating repository source CSS token values, update the corresponding token JSON in a separate meaningful commit and test the final coherent state. Review actual UI at 930, 390 and 320 CSS pixels, check keyboard focus, selected/disabled states, labels and error feedback. Run the component test and example after editing; a change in appearance should not alter expected state count, export data or selector semantics. If behavior changes intentionally, document the new model and add an appropriate regression.

Use the [design system](DESIGN_SYSTEM.md) as the palette and hierarchy reference, [accessibility](ACCESSIBILITY.md) as manual review guidance, and [testing](TESTING.md) for exact test commands.
