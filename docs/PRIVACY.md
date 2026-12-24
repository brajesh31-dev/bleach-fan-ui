# Privacy by design

The local controls use fictional data in the current browser page. The project does not require user accounts, tracking, server-side storage or network APIs. A gallery preview loads a same-origin component page; developer examples retrieve a relative local JSON fixture only.

Exports are generated as explicitly initiated local downloads. Do not enter personal, financial or confidential information. Reloading a component returns its default state; local downloads remain in your device's download directory. GitHub Pages and GitHub Packages are separate hosted services subject to their own policies.

## Data inventory by interaction class

| Interaction | What the browser holds | Outside the current component? |
| --- | --- | --- |
| Archive Curator, classroom maps and grid controls | Fictional items, assignments and sometimes undo snapshots | No; reload clears the model |
| Search/index/reading list | Filter text and sample completion state | No; neither search nor filter queries a remote index |
| Scroll tags | Selected sample strings | Only an explicit local JSON download |
| School Attendance | Five fictional names and present booleans | Explicit local JSON download |
| Reflection Journal | Date, note and theme fields saved in the page; search state | Explicit local JSON download of all saved notes, including hidden matches |
| Bulletin/poster/SVG previews | Input text, colors or geometry | No publication or upload |

Use the supplied fictional defaults. Although labels in an interface may resemble a school or archive workflow, the design has no real account verification, storage encryption, retention controls, administrative access policy or audit log. No user should rely on this collection for confidential records.

## Hosting distinction and browser effects

Opening GitHub Pages or GitHub sends a request to those hosted services; service-level logs, browser caching and network metadata are outside the local UI code. Inspect applicable provider policies if that matters for you. Once a component and all its assets are available in a local folder, standalone interactions do not require a network API. The executable example intentionally uses a local relative HTTP fetch for its scenario JSON. Hosting a derivative on another service can introduce its own request logs or analytics; the project does not guarantee the behavior of external modifications.

Local export uses a browser Blob and an initiated download. The temporary URL is revoked after the action. The downloaded file remains on the device until managed by the user, and can be opened or sent by other applications later. Deleting a visible entry after an export does not change an earlier downloaded snapshot; the application does not have access to remove it. In particular Reflection Journal exports its full saved array even if current search shows zero matching rows.

## Avoid privacy regressions in contributions

Adding persistent storage, server logging, uploads or analytics changes the purpose of the component and its threat boundary. It must be explicitly justified and separately reviewed rather than slipped into a UI refactor. Keep text rendering literal and use fictional test data. Reports should contain expected/actual behavior and component-specific fixture steps, not exported sensitive data or credentials. If a suspected issue involves private information, use [SECURITY.md](../SECURITY.md) instead of a public bug form.

See [threat model](THREAT_MODEL.md) for trust boundaries, workflow risk, release artifacts and residual concerns.
