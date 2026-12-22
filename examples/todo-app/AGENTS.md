# Repo guidelines for agents

- Logic lives in `todo.js` as pure functions. No DOM access there.
- `index.html` is the only UI file. Render user text with `textContent` only.
- No dependencies, no network calls, no `eval`.
- Tests use `node --test` and the built-in `node:assert`. Run `node --test` and `node check.js` before reporting done.
- Never edit `todo.test.js` or `INTENT.md` to make a failing check pass. Report the failure instead.
- Report: files changed, line count, and the full test output.
