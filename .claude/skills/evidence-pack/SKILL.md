---
name: evidence-pack
description: Produce the evidence pack a human reviews at the gate. Use when a change is ready for review, before merge, or when asked "is this ready".
---

# Evidence pack

The reviewer reads evidence, not the agent's confidence.

## Steps
1. Make sure `evidence.config.json` lists the checks (tests, static check, mutation check) and the protected files (contract, tests, check scripts, mutations).
2. Before the agent starts work, run `node tools/evidence-pack.js --lock` once to record hashes of the protected files.
3. When the change is ready, run `node tools/evidence-pack.js`. It writes `EVIDENCE.md` and exits non-zero if any check fails or any protected file changed.
4. Add by hand what the tool cannot know: browser or API traces, the diff summary, change-budget numbers, rollback steps. Use `templates/EVIDENCE_PACK.md` as the shape.
5. Hand `EVIDENCE.md` to the human at the gate with `templates/GATE_CHECKLIST.md`.

## Rules
- A failing pack is not a draft. Fix the cause or stop.
- State what was not checked. An honest gap beats a clean-looking pack.
