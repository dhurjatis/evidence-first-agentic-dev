# Evidence-first principles for a Spec Kit constitution

Paste the text below into `/speckit-constitution` (or merge it into your existing
`.specify/memory/constitution.md`). Keep each rule short and checkable: a rule nobody can
check is a wish. Spec Kit treats the constitution as advisory, so the evidence layer backs the
rules that matter with commands that exit non-zero (see `extension/`).

---

## Core Principles

### I. Intent is approved before the build starts (NON-NEGOTIABLE)
No production code is written until a human has approved the spec and the plan. The spec states
its operating constraints: autonomy tier, change budget and rollback.

### II. Tests first, and every test cites a requirement
Every functional requirement `FR-nnn` has at least one test whose name starts with that ID. Tests
are written first and must fail for the right reason before implementation begins.

### III. Edits to what defines done are detected
The constitution, the approved `spec.md`, the tests and `mutations.json` are locked before
implementation. A locked file that is wrong stops the build; a human decides, and only a human
re-locks. The lock is a tripwire, not a security boundary; enforcing it needs branch protection, CODEOWNERS and a required CI check.

### IV. Verification is independent
The agent session that builds a change does not verify it. Verification runs in a fresh session,
preferably on a different model, and reports findings without fixing them.

### V. Tests are tested
Passing tests are not evidence on their own. A mutation check injects plausible bugs; every
survivor is either closed by a new test or named as an equivalent mutant with a reason.

### VI. Autonomy is earned, by blast radius
Every change type starts at tier T1 (the agent opens a change, a human merges). A change type moves
to T2 only after a run of clean T1 changes, as a recorded human decision, and moves back after any
escape. An agent never raises its own tier.

### VII. Small, budgeted changes
Each change states its budget (files, lines, dependencies, runtime or cost). Exceeding the budget
stops the work and goes back to a human.

### VIII. Every escape becomes a test
A defect that reaches users gets a failing test first, then a fix, then a mutation that would have
caught it, then, if a rule would have prevented it, a constitution amendment.

## Evidence and Gates

The ship decision is made by a human who reads a generated `EVIDENCE.md`. The pack lists every check
that ran, every locked file's status and, explicitly, what was not checked. An agent may not edit the
pack or mark the gate approved.

## Governance

Amendments to this constitution are proposed by an agent or a person and approved by a person.
Version and date every amendment.
