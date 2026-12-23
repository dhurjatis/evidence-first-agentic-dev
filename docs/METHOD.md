# The method

Two halves, one gate.

**Front half: spec-driven development** (Spec Kit). Constitution, specify, clarify, plan, tasks. A human approves the spec and the plan.

**Back half: evidence** (this repo). Tests-first and locked, build, converge, trace, mutation check, independent verification, evidence pack, ship gate, learn.

![Layers](img/layers.png)

## Six practices

1. **Intent is a spec a human approved**, with operating constraints: autonomy tier, change budget, rollback.
2. **Tests first, cited by requirement.** Each `FR-nnn` has a test named for it. `trace` enforces it.
3. **Edits to what defines done are detected.** `lock` hashes the constitution, spec, tests and mutations; `pack` fails if they changed. This is a tripwire, not a security boundary: the script lives in the same repo, so anyone with write access could re-lock. To enforce it, protect the branch, put CODEOWNERS on the spec and the checks, and run the pack as a required status check from a trusted CI job.
4. **Verification is independent.** A fresh session, ideally another model, reports findings and never fixes. A second session alone is not independence: it can share the builder's blind spots, so lean on different authority, different methods and deterministic checks. In the workflow this is the `verifier_model` input.
5. **Tests are tested.** The mutation check is the only measurement here of whether the tests would notice a bug.
6. **Autonomy is earned by blast radius.** T0 suggest, T1 branch and human merge, T2 auto-merge of preclassified reversible low-risk change types, T3 act in production inside budgets. Start at T1; demote after any escape; an agent never raises its own tier.

## The evidence pack

Check results, locked-file status, trace matrix, mutation counts, and an explicit **not checked** list. A human adds what a tool cannot know (traces from a browser run, rollback tried or not).

## Measures worth tracking

Escape rate, first-pass verify rate, review minutes per change, rework rate, tier mix. No values are claimed here; measure your own baseline.

## Anti-patterns

- One session writes the code and the only checks.
- Approving the spec after the build.
- Promoting a tier because a demo went well.
- A pack typed by the agent instead of generated.
- Counting coverage as quality.
- Letting the verifier "just fix" what it finds.

## Unproven

The combination has been exercised on one small app by one author. Treat it as a hypothesis to try on your own work.

## Known limits
- **Tests first does not make the spec complete.** If the spec never asks whether one user can read another user's data, a perfect test suite will not either. Have the spec challenged by a reviewer before the build.
- **The lock is a tripwire** (see practice 3).
- **Independence is not automatic** (see practice 4).
- **Mutation score is one signal.** Seventeen hand-picked mutants are not a general score; use tool-generated mutants, calibrated thresholds and a recorded process for equivalent mutants.
- **Not every change needs a new test.** The preset makes tests mandatory for feature tasks; a refactor, an infrastructure change or a hotfix needs the evidence that fits it.
