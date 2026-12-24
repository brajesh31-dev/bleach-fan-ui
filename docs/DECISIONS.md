# Implementation decisions and tradeoffs

These notes capture the architecture evident in the repository so later maintainers have a reasoned basis for changes. They describe current implementation, not historical meeting minutes or previously approved decisions beyond the code's actual scope.

## Decision 1: standalone static components

Each panel contains independent HTML/CSS/JS, artwork, metadata and tested example. This makes individual reuse possible without installing another package or bundling a framework. Native input behaviors are available in the document itself. The downside is repeated CSS patterns and separate declarations; changes to shared visual conventions need careful consistency review. A runtime framework would need a clear benefit, tests and updated package/security assumptions. Current code has zero production runtime dependencies.

## Decision 2: gallery previews through an iframe

The gallery switches one active iframe, not a collection of simultaneous live applications. Component scripts maintain their own document-local state and IDs. That avoids cross-panel collisions and allows standalone deployment. It introduces an origin boundary and fit/scroll considerations: the current parent uses a same-origin ResizeObserver and calculated height, while the example harness specifically relies on same-origin DOM access. Cross-origin embedding can still be a view, but is not a supported fixture-control API.

## Decision 3: contracts tied to actual controls

Metadata, selector unions, fixtures and design tokens document an implemented page, not an abstract data schema. The actual JS still owns private state. Static tests check coherence while real browser scenarios exercise behaviors and outputs. This keeps fixture tests transparent but requires updates when IDs or behavior intentionally change. If a future public JavaScript state API is needed, it should be explicitly designed and tested; don't expose closures incidentally for convenience.

## Decision 4: fewer, distinct workflows with meaningful gates

Continuous Pages verification is separate from scheduled read-only security review and manual code-only release/package dispatch. Deployment has narrowly scoped permissions; security audit does not silently generate PRs or mutate code. The one-main policy means maintenance should avoid autonomous branch-generating version/update workflows. These choices reduce surprise and keep release decisions deliberately gated. The cost is that maintainer dispatch and post-run verification are necessary; a successful local build isn't equivalent to a shipped package.

## Decision 5: illustrated source distinct from code-only distribution

The public source and Pages contain original unofficial fan-inspired illustrations; the MIT notice is limited to original code and does not grant anime IP or fan-art rights. Registry and explicit release assets are produced with neutral original geometric SVG decoration and verified separate output. Source manifests retain their private publication guard, while only staged copies are adjusted for GitHub's npm registry. This avoids accidental licensing expansion and wrong registry targets at the price of two projections that both need tests. The code-only edition is intentionally visually different and transparently labeled.

## Decision 6: precise evidence rather than inflated counts

One file per genuine commit is a review/history constraint, not a license to manufacture changes. Additional component and collection docs are valuable only when they teach use, state semantics, integration, failure handling or a real maintenance process. Existing tests use fixed fictional examples and checked expected outputs so conclusions are reproducible. User-visible milestone reporting distinguishes local readiness, verified remote deployment and actual release/registry availability.

For the resulting implementation map read [architecture](ARCHITECTURE.md), [testing](TESTING.md) and [packages](PACKAGES.md). A proposal to change these tradeoffs should describe the concrete requirement, impact on existing component contracts and evidence of the improved result.
