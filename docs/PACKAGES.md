# Package editions

| Edition | Where | Contains art? | Intended use |
| --- | --- | --- | --- |
| Illustrated source | Repository / Pages / local npm pack | Original unofficial WebP with rights notice | Browse or run local fan project |
| GitHub Packages | GitHub's npm registry, scoped to brajesh31-dev | Neutral original geometric SVG, no fan WebPs | Reuse original software |
| GitHub Release | Release assets | Code-only archives and checksum manifest | Offline download |

Raw source manifests are private to prevent accidental direct publish. Staging creates a separate directory, removes fan WebP files, replaces artwork references with neutral vector decoration and creates explicit GitHub-only publishConfig metadata. It does not alter or relicense the illustrated source. Gallery, workflows and tests remain independently reviewable.

Never run `npm publish` from the illustrated source. Only the maintainer's manually dispatched, tested GitHub Packages workflow publishes staged archives; it does not target npmjs.org. GitHub's default package visibility and repository access must be checked after first publication.

**Billing and visibility:** the first personal-account package defaults to private; repository association does not automatically make the package public. Check available private-package storage/transfer quota before dispatch and verify package visibility after publication. Making a package public cannot be undone. Review the [official visibility guidance](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility) and [billing guidance](https://docs.github.com/en/billing/concepts/product-billing/github-packages). The project does not authorize charges.

## What's in the umbrella versus standalone package

The umbrella source manifest lists the gallery, all 25 component directories, cover and shared developer documentation. A single component manifest has its own entry page, stylesheet, script, asset, license, readme, metadata/contracts/types and integration examples/tests. The packages are independently useful: there is no runtime dependency on the umbrella package. A component can be loaded directly in a static browser without importing the gallery.

A source clone also contains tools and GitHub workflows needed for maintainer verification. The staged publishable distribution removes root developer scripts because the source toolchain is not a supported runtime dependency of an installed package.

## Why the code-only stage is separate

`tools/stage-code-packages.cjs` builds in a separate empty destination. It walks allowlisted paths, declines symlinks/unexpected materials, substitutes original neutral SVG geometry for WebPs and rewrites relative artwork references in text files. It rewrites staged manifests for the GitHub npm registry and removes their private guard only inside the stage. The original illustrated source files stay unchanged.

For verification, the script packs the umbrella plus 25 independent archives with explicit offline and ignore-scripts flags; each installs in a fresh temporary folder with an isolated npm cache. It checks expected HTML/CSS/JS/asset/license paths and rejects WebP/secret/git/node_modules paths in the resulting code-only archive. Each resulting archive receives SHA256 and SHA512 integrity metadata; the artifact manifest is an evidence record, not merely a list of package names.

## Local package candidate (no registry write)

From the repository checkout, select a new staging directory. A preexisting nonempty destination is rejected:

```sh
node tools/stage-code-packages.cjs /tmp/bleach-code-only-candidate
cd /tmp/bleach-code-only-candidate/archives
sha256sum -c SHA256SUMS
```

Inspect the code-only archive contents with `tar -tzf` and install one locally with explicit offline/ignore-scripts. Run the browser tests against the staged component/gallery and examples by pointing COMPONENT_ROOT, GALLERY_ROOT and EXAMPLE_ROOT to the sibling staged directory. This verifies runtime functionality after art substitution and package metadata changes, rather than assuming these changes are harmless.

## Public GitHub Packages are not the public npm registry

The publish script requires CI identity, main ref and the workflow token, and fixes the registry to https://npm.pkg.github.com. It checks each candidate's SHA512 and verifies the existing named version before publishing. An existing exact integrity match may be skipped; a conflicting existing version stops the operation rather than overwriting it. Authentication or other lookup failure is not treated as proof that a package is absent.

The project owner has chosen public code-only packages; initial GitHub package visibility still needs to be checked. Public visibility is a separate site setting and may not be reversible. The provider's included storage/transfer allowance must be rechecked before dispatch; nothing here authorizes payment or new billing commitments. No anime art redistribution rights are granted; the original public repository and illustrated Pages links are distinct from the original-code-only package contents.

[Installation](INSTALLATION.md) covers consumer authentication and static usage. [Release](RELEASE.md) covers tagging and integrity checks. Do not equate a candidate manifest with an actual published version.
