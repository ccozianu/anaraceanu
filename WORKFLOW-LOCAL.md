# Local Workflow: anaraceanu

This is the project's own half of the workflow. `WORKFLOW.md` beside it is the
installed generic definition and binds wherever it speaks; this file governs
wherever it is silent. See *The Project's Local Workflow* in `WORKFLOW.md`.

## Version Scheme

None: the website is an unversioned static site.

## Release Policy

None: the project cuts no versioned releases. Publishing will be a static file
deployment once placeholders and hosting target are finalized.

## Validation Commands

Every command below runs from the repository root (`/workspace/anaraceanu` inside DevCapsule).

- **Environment**: Python 3 (present in the DevCapsule base image) and the `browser-automation` capability (`/opt/playwright/venv/bin/python` with headless Chromium, declared in `.devcapsule/devcapsule.toml`). No `npm install` or build step is needed for the static site.
- **Unit tests**: `none` — static HTML/CSS/JS presentation site with no isolated business-logic modules.
- **Integration tests**: `none` — there is no compilation or packaging step.
- **End-to-end tests**:
  ```bash
  /opt/playwright/venv/bin/python site/checks/check.py
  ```
  Starts an ephemeral local HTTP server against `site/` and verifies zero HTTP/console errors, uniform desktop folio height, no horizontal overflow on desktop (`1440×920`) or mobile (`390×844`), 3D chapter turning across all six tabs, keyboard arrow navigation, and `#pregatire` deep-linking. Summarize output in `CURRENT-STATUS.md`.
- **Smoke test**:
  ```bash
  python3 -m http.server 8000 --bind 0.0.0.0 --directory site
  ```
  Confirm `curl -I http://localhost:8000/` returns `200 OK`.
- **Gate**: Before a checkpoint and before integration: for changes under `site/`, run `/opt/playwright/venv/bin/python site/checks/check.py` and `git diff --check`. For documentation-only changes, check added Markdown links and run `git diff --check`.

## Host Capabilities

- `browser-automation` capability (required in `.devcapsule/devcapsule.toml`): provides `/opt/playwright/venv/bin/python` and Chromium for `site/checks/check.py`.
- `host-browser` access (recommended in `.devcapsule/devcapsule.toml`): allows `devcapsule host-open http://localhost:8000/` to open the local preview in the developer's host browser.

## Exceptions

None.
