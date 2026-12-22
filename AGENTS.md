# Working on this repo

This repo is a methodology kit. Keep it small and honest.

- Tools live in `tools/` and have no dependencies. Keep them that way.
- Skills live in `.claude/skills/<name>/SKILL.md`. Each has a name, a one-line description that says when to use it, and short steps.
- The worked example is `examples/todo-app`. Its `check.js` fails if a `package.json` exists in that folder.
- Before you change a tool, run `npm test` from the repo root.
- Do not claim benchmarks or results this repo has not measured.
