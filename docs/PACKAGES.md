# Package editions

| Edition | Where | Contains art? | Intended use |
| --- | --- | --- | --- |
| Illustrated source | Repository / Pages / local npm pack | Original unofficial WebP with rights notice | Browse or run local fan project |
| GitHub Packages | GitHub's npm registry, scoped to brajesh31-dev | Neutral original geometric SVG, no fan WebPs | Reuse original software |
| GitHub Release | Release assets | Code-only archives and checksum manifest | Offline download |

Raw source manifests are private to prevent accidental direct publish. Staging creates a separate directory, removes fan WebP files, replaces artwork references with neutral vector decoration and creates explicit GitHub-only publishConfig metadata. It does not alter or relicense the illustrated source. Gallery, workflows and tests remain independently reviewable.

Never run `npm publish` from the illustrated source. Only the maintainer's manually dispatched, tested GitHub Packages workflow publishes staged archives; it does not target npmjs.org. GitHub's default package visibility and repository access must be checked after first publication.

**Billing and visibility:** the first personal-account package defaults to private; repository association does not automatically make the package public. Check available private-package storage/transfer quota before dispatch and verify package visibility after publication. Making a package public cannot be undone. Review the [official visibility guidance](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility) and [billing guidance](https://docs.github.com/en/billing/concepts/product-billing/github-packages). The project does not authorize charges.
