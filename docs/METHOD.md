# The method

**Principle.** Humans own intent, constraints and accountability. Agents perform the work. Evidence, not agent confidence, moves the work forward.

## Two loops and a human gate

![Two loops](img/loop.png)

| # | Stage | Owner | Artifact | Exit criterion |
| --- | --- | --- | --- | --- |
| 1 | Intent | Human | `INTENT.md` | Contract approved; tier and budget set |
| 2 | Context | Human + agent | `AGENTS.md`, docs | Rules current and testable |
| 3 | Build | Agent | Branch, tests, code | Inside budget; checks green |
| 4 | Verify | Independent verifier | `EVIDENCE.md` | Pack generated and passing |
| Gate | Decide | Human | Gate checklist | Merge, send back or stop |
| 5 | Deploy | Pipeline | Release | Rollback tested |
| 6 | Run | System | Production | Inside budgets |
| 7 | Observe | Agent + human | Traces, metrics | Anomalies surfaced |
| 8 | Learn | Human + agent | New test, new rule | Every escape becomes a test; feeds the next Intent |

## Six practices

1. **Intent contract before the agent starts.** Goal, numbered acceptance checks, out of scope, tier, change budget, rollback. Skill: `intent-contract`.
2. **Independent verification.** The builder is not the verifier. The agent cannot edit the tests, the checks or its own logs. Skill: `independent-verifier`; tool: `evidence-pack.js --lock`.
3. **Autonomy by blast radius.** Skill: `autonomy-tier`.
4. **Evals as tests.** If behaviour cannot be checked by a command, it is not an acceptance check yet. Test the tests with `mutate.js`. Skill: `mutation-check`.
5. **Small, budgeted batches.** Limits on files, lines, dependencies, cost and runtime. Skill: `small-batch-build`.
6. **Context as a versioned artifact.** `AGENTS.md` changes through review. Skill: `learn-from-escape` feeds it.

## Autonomy tiers

| Tier | Agent may | Human |
| --- | --- | --- |
| T0 | Suggest only | Does the work |
| T1 | Open a change on a branch | Reviews evidence, merges |
| T2 | Merge preclassified, reversible, low-risk change types after automated gates | Samples afterwards |
| T3 | Act in production inside budgets | Owns the kill switch |

Start everything at T1. Earn T2 per change type. Demote after an escape.

## Evidence pack

Diff, acceptance-test results, mutation score, security checks, browser or API traces, policy violations, change-budget compliance, rollback instructions, and what was not checked.

## Measures worth tracking

Escape rate, first-pass verify rate, review minutes per change, rework rate, policy blocks, tier mix. No benchmark values are claimed here; measure your own baseline first.

## Anti-patterns

- The agent writes the code and the only checks.
- Approving a contract after the build.
- Promoting a tier because the demo went well.
- A pack that is typed by the agent instead of generated.
- Counting coverage as quality.

## What is borrowed, what is new, what is unproven

Borrowed: the loops from Agile and CI/CD; harness thinking; mutation testing; blast-radius thinking from operations. New here: the explicit gate between the two loops, tiers attached to change types, and a generated evidence pack as the unit of review. Unproven: all of it at team scale.
