# Archive Loan Desk: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `archive-loan-desk/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Request the same folio twice. The one-copy availability limit prevents duplicate loans.

Expected: `1 ON LOAN` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.
