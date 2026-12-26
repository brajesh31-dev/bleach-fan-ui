# Package editions and original-code boundaries

The existing repository contains 25 independent source chapters, 26 HTML documents including the gallery and 26 fan-inspired WebP assets. Its private source manifests protect artwork-bearing folders from accidental registry publication.

| Edition | Status | Archive boundary |
|---|---|---|
| Illustrated source | Existing native source/gallery | Complete chapter HTML, CSS, JavaScript, local illustrations, examples and developer aid files. Artwork is not included in MIT original-code grant. |
| Historical v0.1.0 | Preserve earlier release/package versions | Historical neutral geometric artwork and HTML archive design, not verified v0.1.1. |
| Verified v0.1.1 | 24 new public GitHub versions/releases verified; public npm submissions deferred | 23 verified original JS/CSS runtimes, audited existing type-only declarations and approved code-focused docs/license/metadata; no HTML, art, neutral replacements or examples. |
| Source-only holds | Archive Curator and School Attendance | Curator pairs named character identities with artwork CSS atlas; Attendance contains named character records. Preserve exact existing source, not candidate artifacts. |

The 23 eligible controls plus umbrella (24 GitHub artifacts) passed exact path review. The full 25-control illustrated gallery remains intact. Do not substitute neutral artwork or move held code into the umbrella to work around scope. Historical package and release versions must remain immutable.

## Source and proposed candidate boundaries

The old stage-code-packages.cjs and publisher script belong to historical neutral-edition verification. Their full markup/artwork archive layout does not match verified v0.1.1. Legacy offline source packs include local illustration assets and examples, for local inspection only; do not upload them. Automatic GitHub tag source snapshots may likewise include existing artwork.

For the deferred original-code-only candidate review exact original JS/CSS files, existing declaration bytes and valid original-code documents/license and necessary packaging metadata. Exclude component HTML, gallery, original images, replacement SVGs, examples, named-character held runtimes and any unapproved content. Runtime creation of original decorative SVG geometry is distinct from packaging an SVG artwork file, and does not grant rights in other visual material.

## Consumer contract verification

When separately authorized, build only an explicit reviewed allowlist. Compare exact digest/manifest identity and install the actual local archive into a clean consumer offline with lifecycle scripts disabled. A host must provide compatible native markup and own appropriately licensed visuals; existing IIFEs require expected DOM IDs and have no mounting or framework import API. Use separate authorized source markup/art test fixtures outside the package. Test that browser actually loads installed JS/CSS from exact path and exact original bytes, compare native output and declarations, and reject runtime fallback to the source checkout.

## Verified GitHub distribution and deferred public npm

Public npm staging, registry login/polling and submission remain deferred. Offline compatible scope variants are local preparation/verification. GitHub Packages v0.1.1 names and versions are independently verified. Do not invoke historical publisher, overwrite earlier versions, change package visibility or incur costs without separate approval. A later authorized publication requires exact artifact and destination, real source/installed verification and independent remote confirmation.

Read [installation](INSTALLATION.md), [release](RELEASE.md), [testing](TESTING.md) and [notice](../NOTICE.md).

## Exact-source archive preparation

The [source audit](../tools/source-audit.json) identifies the 23 individually eligible original JS/CSS controls, their original audited type-only declarations and the two source-only holds. Run `node tools/build-bleach-code-packages.mjs --source . --output /tmp/bleach-code-only` against an empty destination then `node tools/verify-bleach-code-packages.mjs --source . --output /tmp/bleach-code-only`. All 72 three-scope archives installed offline, with 414 original source/type byte comparisons, 624 resolved package exports, and 147 deterministic replay files verified. Source HTML, artwork, media, neutral replacements and examples are excluded. Public npm submission remains deferred; historical v0.1.0 is preserved.

See [distribution inventory](STAGING-INVENTORY.md) for actual publication and evidence.
