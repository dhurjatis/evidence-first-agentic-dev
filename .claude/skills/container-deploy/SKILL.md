---
name: container-deploy
description: Package and deploy a small app as a Docker container under its own intent contract. Use when asked to dockerize, containerize, ship or deploy an app, or to write a Dockerfile or compose file.
---

# Container deploy

Deployment is a change like any other: it gets its own contract, evidence and human gate. The agent prepares files; a human holds registry and host credentials.

## Steps
1. Write `INTENT-DEPLOY.md` from `templates/INTENT.md`. Acceptance checks should cover: pinned base image, non-root user, only the needed files in the image, a HEALTHCHECK, security headers, a locked-down runtime (read-only filesystem, dropped capabilities), and a one-command rollback by image tag.
2. Write the Dockerfile, `.dockerignore` (deny everything, allow named files) and compose file. Do not change application code in this step.
3. Write a static check (see `deploy/check-deploy.js` in the demo) for everything that can be verified without a daemon, and a smoke script (`deploy/smoke.sh`) for what needs a running container: status codes, blocked paths, headers, health, non-root.
4. Add both to `evidence.config.json`; list anything that did not run under `notChecked`.
5. Stop at the gate. A human builds, runs the smoke script and deploys. Never invent smoke-test results.

## Rules
- Never `latest`. Never root. Never copy tests, contracts, `.git` or secrets into the image.
- Keep the previous tag deployable: rollback is `TODO_TAG=<previous> docker compose up -d` or the equivalent.
- If a Docker daemon is not available, say so plainly and ship the script instead of a claimed result.
