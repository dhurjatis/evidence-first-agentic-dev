---
name: mutation-check
description: Test the tests by breaking the code on purpose. Use when tests pass but you need to know whether they would notice a bug, or when a reviewer asks how good the test suite is.
---

# Mutation check

Passing tests only show the tests agree with the code. A mutation check shows whether they would disagree with a bug.

## Steps
1. List 10 to 20 plausible bugs for the file under test: off-by-one limits, inverted conditions, skipped validation, shared-state mutation, id reuse, swallowed errors.
2. Put them in `mutations.json` as `{ "name", "from", "to" }`, where `from` is exact text in the source. See `examples/todo-app/mutations.json`.
3. Run `node tools/mutate.js --src <file> --tests <test file> --mutations mutations.json`.
4. For every survivor, decide: **real gap** (add a test that kills it) or **equivalent mutant** (the change cannot alter behaviour; name it in `--allow` and say why in the evidence pack).
5. Re-run until every survivor is explained.

## Rules
- Do not weaken a mutation to make it die. Do not delete a mutation that survives.
- Report the counts honestly: injected, killed, equivalent, survived.
