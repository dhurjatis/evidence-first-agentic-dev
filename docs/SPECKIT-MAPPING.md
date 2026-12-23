# How this maps onto Spec Kit 1.5.0

Checked against the `v1.5.0` source (tagged 9 December 2026), not only against write-ups.

| Spec Kit | What it does | Gap this layer closes |
| --- | --- | --- |
| `constitution` | Project principles the agent is asked to follow | Prose only. The preset's principles are backed by hashes (`lock`) and exit codes (`trace`, `mutate`, `pack`). |
| `specify`, `clarify` | Spec with user stories, acceptance scenarios, `FR-` requirements, success criteria | Preset appends **Operating Constraints** (tier, budget, rollback) and a **Verification Plan** per requirement. |
| bundled workflow: `review-spec`, `review-plan` gates | Human approval of the spec and of the plan | Kept as is. Nothing in the bundled workflow gates the *result* of the build. |
| `plan`, `tasks` | Technical plan and ordered tasks. The tasks template says tests are optional. | Preset wraps `/speckit-tasks`: tests mandatory, test-first, named by requirement ID. |
| `implement` | Executes the tasks | Hook after implement runs the requirement **trace** automatically. Tests are **locked** before the build. |
| `converge` | An agent compares code to spec, plan and tasks and appends missing tasks | Still useful. Not a verifier: the agent checks its own work against prose. Added: trace, mutation check and an independent verifier. |
| (none) | | **Ship gate**: a human decision on a generated `EVIDENCE.md`. |
| (none) | | **Learn**: an escape becomes a failing test, a mutation and a proposed amendment. |

## Where the layers meet

- Hooks: `after_implement` runs `trace` (mandatory) and offers `verify`; `after_converge` offers `pack`.
- Preset layers compose at resolve time (`specify preset resolve spec-template` shows the chain), so core templates stay untouched.
- The workflow reuses the core `gate` and `command` step types and adds deterministic `shell` steps.

## What Spec Kit does better

Clarifying questions, brownfield context, 40+ agent integrations, and a large community of extensions. If you need a different process for bug fixes, Spec Kit ships that too. This layer assumes you want the SDD front half and only adds trust-building after it.
