# Evidence-first agentic development

A small, dependency-free kit for working with coding agents when passing tests are not enough.

**The idea:** humans own intent, constraints and accountability. Agents do the work. Evidence, not agent confidence, moves the work forward.

![Two loops and a human gate](docs/img/loop.png)

## What is in the box

| Piece | Where | What it does |
| --- | --- | --- |
| Agent skills | `.claude/skills/` | Eight short skills a coding agent loads: intent contract, small-batch build, independent verifier, mutation check, evidence pack, autonomy tier, learn from escape, container deploy |
| Templates | `templates/` | Intent contract, agent rules, evidence pack, human gate checklist, autonomy tiers |
| Mutation runner | `tools/mutate.js` | Breaks your code on purpose and reports whether your tests notice |
| Evidence pack | `tools/evidence-pack.js` | Runs the checks, verifies the contract/tests/checks were not edited, writes `EVIDENCE.md` |
| Worked example | `examples/todo-app/` | A to-do app built under the method, with real numbers. A standalone version with Docker deployment and a stage-by-stage git history lives in [evidence-first-todo-demo](https://github.com/dhurjatis/evidence-first-todo-demo) |
| Docs | `docs/` | [Method](docs/METHOD.md), [tutorial](docs/TUTORIAL.md), [related reading](docs/RELATED.md) |

Needs Node 18 or newer. No packages to install.

## Try it in two minutes

```bash
git clone https://github.com/dhurjatis/evidence-first-agentic-dev
cd evidence-first-agentic-dev
npm test            # 11 tests, static check, 17 mutations
npm run evidence    # writes examples/todo-app/EVIDENCE.md
```

Expected: 11 of 11 tests pass; 16 of 17 mutants killed; 1 equivalent mutant, named and explained in `examples/todo-app/evidence.config.json`.

## Use it with a coding agent

1. Open your own project with Claude Code (or any agent that reads `AGENTS.md` and `SKILL.md` files).
2. Copy `.claude/skills/`, `templates/` and `tools/` into it. Copy `templates/AGENTS.md` to the project root and fill in the commands.
3. Ask the agent: *"Use the intent-contract skill to write a contract for <change>."* Approve it.
4. Ask it to build with `small-batch-build`. Run `node tools/evidence-pack.js --lock` before it starts so edits to the contract, tests or checks are caught.
5. Ask a separate session to use `independent-verifier`. Review `EVIDENCE.md` against `templates/GATE_CHECKLIST.md`, then decide.

Other agents: the skills are plain Markdown. Paste a skill's steps into your agent's rules file.

## The method in one screen

- **Build loop:** Intent, Context, Build, Verify. **Human gate** at the crossing. **Run loop:** Deploy, Run, Observe, Learn. Learn feeds the next Intent.
- **Six practices:** intent contract before work; independent verification (builder is not verifier); autonomy by blast radius; evals as tests; small budgeted batches; context as a versioned artifact.
- **Tiers:** T0 suggest, T1 branch plus human merge, T2 auto-merge of preclassified low-risk types, T3 act in production inside budgets. Start at T1.

Full write-up: [docs/METHOD.md](docs/METHOD.md).

## Honest limits

- The method is the author's synthesis of existing practice (Agile, CI/CD, harness engineering, mutation testing). It has not been tested at scale and no benchmarks are claimed.
- In the example, one agent session wrote both the code and the checks. A real team should use a different verifier, ideally a different model or a person.
- `mutate.js` uses plain text replacement on a small file. For real projects use a mature tool (Stryker, mutmut, PIT, cargo-mutants) and keep this one as a teaching aid.
- `evidence-pack.js` detects edits by hash. It does not stop an agent with write access from editing the lock file, so keep the lock in a reviewed commit and verify in CI.

## Related work

See [docs/RELATED.md](docs/RELATED.md). This repo is independent and original; it does not copy code from other projects.

## License

MIT. See [LICENSE](LICENSE).
