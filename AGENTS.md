# Repository guidance

## Project layout

- `FE/` is the Create React App frontend. Pages and reusable UI live under
  `FE/src/pages/` and `FE/src/components/`; API and browser-database helpers
  live under `FE/src/api/` and `FE/src/dbUtility/`.
- `BE/` is the Express backend. Its routes and server setup are currently in
  `BE/server.js`.
- The frontend and backend have separate `package.json` files. Run npm
  commands from the relevant package directory.

## Change conventions

- Keep changes in the package that owns the behavior, and follow its existing
  JavaScript and React patterns.
- Preserve the data shapes passed between the dashboard, components, API
  helpers, and backend routes when changing one of those layers.
- Do not add credentials or API keys to source code. Use the existing
  configuration approach only after checking how the affected package loads
  its environment.

## Validation

- Frontend tests: `cd FE && npm test -- --watchAll=false`
- Frontend production build: `cd FE && npm run build`
- Backend syntax check: `node --check BE/server.js`
- `BE/package.json` currently has no test script; do not treat its placeholder
  `npm test` command as a passing backend test suite.
- The current `FE/src/App.test.js` renders `App`, whose effects request live
  news and backend data. Account for those external dependencies when running
  that test.

## Trade-offs

Keep shared project guidance in this root file so contributors have one
starting point for both packages, rather than duplicating overlapping rules in
separate frontend and backend instruction files. The cost is that package-
specific guidance can become less visible as the project grows; add a
package-local instruction file only when that package needs distinct,
substantial guidance.

For validation, prefer the frontend's production build plus a lightweight
backend syntax check. The existing frontend test renders the live-data
dashboard, so running it can depend on external services; the backend also has
no configured test suite. This keeps routine validation lightweight, but it
does not replace integration testing of the frontend/backend flow.
