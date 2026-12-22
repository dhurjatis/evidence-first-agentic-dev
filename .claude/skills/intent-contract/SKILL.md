---
name: intent-contract
description: Write or review an intent contract (INTENT.md) before any agent writes code. Use at the start of every change, when a request is vague, or when asked to "plan" or "scope" work.
---

# Intent contract

A contract turns a wish into something that can fail. Write it before code, and get a human to approve it.

## Steps
1. Copy `templates/INTENT.md` next to the code being changed.
2. Fill in: goal (one sentence), **acceptance checks** (numbered, each one observable and testable), **out of scope**, **autonomy tier** (see the `autonomy-tier` skill), **change budget** (max files, max lines, new dependencies allowed or not), **rollback** (how to undo).
3. Reject your own draft if any acceptance check says "works", "good" or "clean". Rewrite it as something a test or a browser run can show.
4. Stop and ask the human to approve the contract. Do not start building on an unapproved contract.

## Rules
- Once approved, the agent never edits the contract to make a check pass. If a check is wrong, stop and ask.
- Every acceptance check must map to at least one test or one trace in the evidence pack.
