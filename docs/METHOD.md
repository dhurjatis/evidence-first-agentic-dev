# The method

Two halves, one gate.

**Front half: spec-driven development** (Spec Kit). Constitution, specify, clarify, plan, tasks. A human approves the spec and the plan.

**Back half: evidence** (this repo). Tests-first and locked, build, converge, trace, mutation check, independent verification, evidence pack, ship gate, learn.

![Layers](img/layers.png)

## Six practices

1. **Intent is a spec a human approved**, with operating constraints: autonomy tier, change budget, rollback.
2. **Tests first, cited by requirement.** Each `FR-nnn` has a test named for it. `trace` enforces it.
3. **The build cannot edit what defines done.** `lock` hashes the constitution, spec, tests and mutations; `pack` fails if they changed.
4. **Verification is independent.** A fresh session, ideally another model, reports findings and never fixes. In the workflow this is the `verifier_model` input.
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
