# Working on this repo

This repo is an extension, a preset and a workflow for GitHub Spec Kit, plus one dependency-free Node script.

- `extension/scripts/evidence.js` has no dependencies. Keep it that way. Run `npm test` after any change.
- Command prompts in `extension/commands/` should delegate every pass/fail decision to `evidence.js`, not to the agent's judgement.
- Before changing the manifests, install them into a scratch project with the real CLI (`specify extension add --dev`, `specify preset add --dev`, `specify workflow add`). CI does the same.
- Do not claim results this repo has not measured, and say what was not run.
