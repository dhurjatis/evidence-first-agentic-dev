# Tutorial: build a small feature with a coding agent, evidence first

You will run the whole method on the to-do example in about 30 minutes of attention. Node 18+ only.

## 1. Look at what exists
```bash
cd examples/todo-app
cat INTENT.md AGENTS.md
```
`INTENT.md` has ten acceptance checks, tier T1, and a change budget (4 files, 300 lines, zero dependencies).

## 2. Lock the protected files
```bash
node ../../tools/evidence-pack.js --lock
```
This records hashes of the contract, tests, checks and mutations. Commit `protected.lock.json`.

## 3. Add a feature as a new contract
Ask your agent: *"Use the intent-contract skill. Add due dates to tasks."* Read the draft. Every acceptance check must be testable. Approve it, then re-lock after you add the new tests yourself or approve them.

## 4. Build in small batches
Ask: *"Use small-batch-build to implement the approved contract."* Watch for budget overruns and any edit to a protected file.

## 5. Run the checks
```bash
node --test
node check.js
```

## 6. Test the tests
Add mutations for the new code to `mutations.json` (copy the shape of existing entries), then:
```bash
node ../../tools/mutate.js --src todo.js --tests todo.test.js --mutations mutations.json --allow "parse accepts non-array"
```
Every survivor is either a test gap (add a test) or an equivalent mutant (name it, explain it).

## 7. Generate the pack and decide
```bash
node ../../tools/evidence-pack.js
```
Open `EVIDENCE.md` and `templates/GATE_CHECKLIST.md`. Open a fresh agent session and run `independent-verifier`. Then merge, send back, or stop.

## 8. Learn
Any bug that appears later: use `learn-from-escape`. Failing test first, then fix, then a mutation that mimics it.

## Troubleshooting
| Symptom | Cause |
| --- | --- |
| `Control run failed` | The unmodified code does not pass its tests; fix that first |
| `SKIPPED ... text not found` | Source changed; update the `from` text in `mutations.json` |
| `CHANGED OR MISSING` | A protected file was edited; review why, then re-lock only if a human approves |
| `check.js` reports a package.json | The example folder must stay dependency-free |
