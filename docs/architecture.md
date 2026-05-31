# Architecture

The platform separates recruiter UI, public candidate application pages, and workflow automation.

Recruiter-only actions use JWT-protected Express routes. Public candidate application routes post resumes to `/candidates/upload`, which creates a candidate and immediately starts the workflow defined in `specs/workflow/default-hiring-workflow.json`.

Agents are intentionally independent modules under `server/src/agents`. Shared business configuration is loaded through `server/src/utils/specLoader.js`, keeping thresholds and workflow ordering outside source code.
