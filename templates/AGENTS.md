# Agent rules for this repo

Context is a versioned artifact. Change it in a reviewed commit, like code.

## Working agreement
- Read `INTENT.md` first. Do not start without an approved contract.
- Build in small steps. Run the tests after each one.
- Never edit `INTENT.md`, the contract's tests, `check.js` or `mutations.json` to make a check pass. If one is wrong, stop and ask.
- Never claim something works without command output that shows it.

## Code rules
- <project rules, one line each, each testable>

## Commands
- Tests: `<cmd>`
- Static check: `<cmd>`
- Mutation check: `<cmd>`
- Evidence pack: `<cmd>`
