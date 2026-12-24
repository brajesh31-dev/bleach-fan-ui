# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package staging rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=archive-curator`. Contract tests can also be run directly with `node --test archive-curator/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.
