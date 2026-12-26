# Design system

The illustrated gallery uses tranquil Japanese archive and stationery imagery with ivory paper, near-black ink, vermilion accents and lavender. Preserve legible text and distinguish action state from visual decoration. Each component's design token file is a snapshot of its actual CSS custom properties; if a CSS update changes a token, update its contract too.

Historical v0.1.0 neutral SVG was distinct from fan illustration. Proposed v0.1.1 lacks HTML/art, neutral fallback and examples. Supply compatible original host markup and licensed art; Archive Curator and School Attendance remain source-only.

## Current component styling contract

Each standalone stylesheet declares these six custom properties. They are repeated intentionally within independent component files so one panel can be copied without importing a common CSS package.

| Token | Default | Intended visual role |
| --- | --- | --- |
| --ink | #22202b | dark text and ink elements |
| --jade | #a93235 | accent used for selected buttons (historical name; color is red) |
| --paper | #faf5e9 | main paper surface |
| --cream | #fff9e8 | lighter control surface |
| --red | #a93235 | headings, labels and accent |
| --gold | #9b79b6 | lavender accent (historical name) |

The names and values are captured in each component's design/tokens.json. Not every color in a stylesheet comes from those properties: borders, body surround and shadows may be literal colors in current CSS. A theme change that updates a token doesn't automatically recolor every accent, so inspect actual output rather than claiming a complete design system API.

Look at the [Archive Curator tokens](../archive-curator/docs/design-tokens.md), [Lantern Colors tokens](../lantern-colors/docs/design-tokens.md) and [Ink Swatches tokens](../ink-swatches/docs/design-tokens.md) for three different issues. The curator has portraits cut from a horizontal strip; the lantern programmatically draws SVG fills and strokes from input; the swatches apply one shared opacity to child swatches, not text. They share a palette concept without sharing the same render model.

## Hierarchy and interaction styling

The gallery uses image-led chapter cards with separate descriptions and Try panel/standalone destinations. Cards are a browsing mechanism, not the component itself. Panel pages distinguish the illustrated spread from the work region, with a control group and visible output. Native form controls are styled but remain native; use minimum target sizes and keyboard focus indicators as part of the design rather than decorative afterthoughts.

Selected reader or active filter styling must remain distinguishable via state attributes and actual text. Hover effects must not be the only route to an action. Disabled buttons also need correct native disabled semantics; do not simply fade an enabled button to suggest inability. Preserve visible feedback for rejected input or a duplicate operation.

## Responsible customization

Create a local copy of a panel and a CSS override loaded after its own style. Use the [theme customization guide](THEME_CUSTOMIZATION.md) for examples. Verify font size and wrapping on a narrow viewport, focus for every control, and contrast in both default and user-chosen colors. Actual color-picker combinations are not all audited. Reduced-motion preferences must still suppress unnecessary gallery transitions. Decoration produced for the code-only stage is intentionally neutral; never convert official artwork into a different format to disguise its source.

## Consistency across independent packages

When changing a token in component CSS, update that component's token JSON and keep the one-path commit rule. A staged publication can contain multiple independently valid commits while each individual commit changes just one file. Run the contract and browser tests on the final integrated state. If a visual change adds an asset path, verify the root catalog, gallery chapter array, package allowlist, Pages build and stage transformations. Consider each consumer rather than assuming the live gallery and an archived package share the same file projection.

[Accessibility](ACCESSIBILITY.md) discusses how to interpret existing evidence without describing the collection as universally accessible, and [performance](PERFORMANCE.md) describes width and decode checks rather than unsupported visual-performance claims.
