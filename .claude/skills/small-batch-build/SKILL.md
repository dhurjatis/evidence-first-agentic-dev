---
name: small-batch-build
description: Implement an approved intent contract in small, budgeted steps with tests first. Use when building or changing code under an INTENT.md.
---

# Small-batch build

## Before you start
- Read `INTENT.md` and `AGENTS.md`. Confirm the contract is approved and the tier is set.
- Run `node --test` first. For new behaviour the tests should fail for the right reason (missing feature, not a typo).

## Loop
1. Pick one acceptance check. Write or confirm its test.
2. Write the smallest code that passes it.
3. Run the tests and the static check. Commit one logical change.
4. Compare against the change budget (files, lines, dependencies). If you would exceed it, stop and ask for a split.

## Never
- Edit the contract, the tests that came with it, or the check scripts to make something pass.
- Add a dependency the contract did not allow.
- Claim something works without a command output that shows it.
