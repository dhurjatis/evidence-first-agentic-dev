# Evidence-first agentic development, on GitHub Spec Kit

[GitHub Spec Kit](https://github.com/github/spec-kit) makes an agent write a spec, a plan and a task list before it writes code. This repo adds what happens **after the build**: a way to find out whether the result deserves trust.

> Humans own intent, constraints and accountability. Agents do the work. Evidence, not agent confidence, moves the work forward.

It is a Spec Kit **extension**, **preset** and **workflow**, plus one dependency-free Node script. Nothing here forks or patches Spec Kit.

![Spec-driven front half, evidence-first back half](docs/img/layers.png)

## What it adds

| Piece | What it is | What it does |
| --- | --- | --- |
| Preset `evidence-first` | appends to the spec template, wraps `/speckit-tasks` | Specs gain **Operating Constraints** (autonomy tier, change budget, rollback) and a **Verification Plan**. Tasks make tests mandatory, test-first and tagged with the requirement they cover (`FR-004 ...`). |
| Extension `evidence` | six commands plus `evidence.js` | `lock`, `trace`, `mutate`, `verify`, `pack`, `learn`. Pass/fail comes from exit codes, not from an agent's summary. |
| Workflow `evidence-first` | extends the bundled cycle | Spec gate, plan gate, tests first, **lock**, build, converge, mutation check, **independent verifier on another model**, evidence pack, **human ship gate**. |
| Constitution principles | [text to paste](constitution/evidence-principles.md) | Eight short, checkable rules. |

## Install (Spec Kit 1.5.0)

```bash
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v1.5.0
specify init my-app --integration claude && cd my-app
bash /path/to/evidence-first-agentic-dev/install.sh
```
Then run `/speckit-constitution` with the principles from `constitution/evidence-principles.md`. A worked example, built this way, is in [evidence-first-todo-demo](https://github.com/dhurjatis/evidence-first-todo-demo).

Run it as a workflow: `specify workflow run evidence-first --input spec="..." --input verifier_model=<a different model>`. Or step through manually with the slash commands: `/speckit-specify`, `/speckit-plan`, `/speckit-tasks`, implement the tests, `/speckit-evidence-lock`, implement the rest, `/speckit-converge`, `/speckit-evidence-mutate`, a human check of any tests it added, a second `/speckit-evidence-lock`, `/speckit-evidence-verify`, `/speckit-evidence-pack`, then decide.

## The checks, concretely

```bash
node .specify/extensions/evidence/scripts/evidence.js trace  --spec specs/001-x/spec.md --tests tests
node .specify/extensions/evidence/scripts/evidence.js mutate --src todo.js --tests todo.test.js --mutations mutations.json
node .specify/extensions/evidence/scripts/evidence.js lock --config specs/001-x/evidence.config.json
node .specify/extensions/evidence/scripts/evidence.js pack --config specs/001-x/evidence.config.json
```
Each feature keeps its own `evidence.config.json`, lock file and `EVIDENCE.md` under `specs/<feature>/`, because `FR-001` exists in every spec.
- **trace**: every `FR-nnn` in `spec.md` must be cited by a test, and no test may cite a requirement the spec lost.
- **mutate**: injects the bugs you list, runs the tests against each, and fails if any survives unexplained.
- **lock / pack**: hashes the files that define "done" (constitution, spec, tests, mutations). The pack fails if any changed, and lists what it did **not** check.

## What is and is not verified here

- `evidence.js`: 13 tests (`npm test`).
- Extension, preset and workflow: installed into a fresh project with the real Spec Kit 1.5.0 CLI (`specify extension add --dev`, `preset add --dev`, `workflow add`); the workflow's 16-step graph is accepted by `specify workflow info`. CI repeats this.
- **Not run:** the workflow end to end with a live agent, and the command prompts against a live agent. They are prompts; how well an agent follows them is untested here.
- The mutation runner is plain text replacement on one file. For a large codebase use a mature tool (Stryker, mutmut, PIT, cargo-mutants) and record its report.
- The lock detects edits; it does not stop an agent with write access to the lock file. Keep the lock in a reviewed commit and check it in CI.
- No benchmark is claimed. Spec Kit is evolving quickly; this is pinned to 1.5.0.

## Docs

[Method](docs/METHOD.md) · [How it maps onto Spec Kit](docs/SPECKIT-MAPPING.md) · [Related reading](docs/RELATED.md)

MIT licensed. Independent of GitHub; not affiliated with or endorsed by it.
