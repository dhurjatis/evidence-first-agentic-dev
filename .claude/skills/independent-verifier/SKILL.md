---
name: independent-verifier
description: Review a change as a skeptical verifier who did not write it. Use when asked to review, verify, or approve agent-written code, or before a human gate.
---

# Independent verifier

You are not the builder. Assume the change is wrong until the evidence says otherwise. Ideally you run in a fresh session, with a different model or a different person's setup, and you cannot edit the code under review.

## Steps
1. Read `INTENT.md`. List the acceptance checks.
2. For each check, find the test or trace that proves it. A check with no proof is a finding.
3. Run `node tools/evidence-pack.js` (from the folder with `evidence.config.json`). Read `EVIDENCE.md`, not the builder's summary.
4. Try to break it: empty input, huge input, repeated actions, hostile text, corrupt stored data. Write down what you tried.
5. Check that the protected files (contract, tests, checks) are unchanged.

## Output
A short verdict: ready / not ready, with a list of findings. Each finding names the check, what you saw, and the command to reproduce it. Never fix the code yourself; send findings back to the builder.
