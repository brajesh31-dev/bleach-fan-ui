# Installation

## Illustrated source

Clone the public repository and start a local static HTTP server from its root:

```sh
git clone https://github.com/brajesh31-dev/bleach-fan-ui.git
cd bleach-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`. The default gallery searches and previews independent panels. A component HTML file may also be opened directly; local fixture examples require HTTP. No build step or authentication is required.

For local archives, from the repository root:

```sh
npm pack ./archive-curator --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-bleach-archive-curator-0.1.0.tgz --ignore-scripts
```

For the umbrella illustrated package replace `./archive-curator` with `.` and use the corresponding archive filename.

## GitHub Packages (code-only edition)

Only when the release and package version are visible in GitHub, configure npm authentication with a GitHub classic PAT with the minimum `read:packages` permission to your local environment. Do not enter the token in project source or share it. In your user-level npm configuration use an environment-variable reference, not a literal token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set NODE_AUTH_TOKEN privately by your normal secret-management approach and run:

```sh
npm install @brajesh31-dev/bleach-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/bleach-archive-curator@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Every component has its exact command in the catalog and its README. Use the installed HTML, CSS and JS together; this is static software, not a framework module with an import API. The registry package contains neutral decorative art; browse Pages for the unofficial illustrated version.

[Official authentication details](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).
