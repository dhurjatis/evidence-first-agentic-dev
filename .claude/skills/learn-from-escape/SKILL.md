---
name: learn-from-escape
description: Turn a bug that reached users, or a survivor from a mutation check, into a permanent test and a context update. Use after any incident, escape, bug report, or post-merge surprise.
---

# Learn from an escape

An escape is a defect that got past the checks. The goal is that the same kind of defect cannot get past again.

## Steps
1. Reproduce it with a failing test. No fix before the test fails.
2. Fix it in a small change under a normal contract.
3. Ask why the checks missed it. Add a mutation to `mutations.json` that mimics the bug, and confirm it is killed.
4. Update `AGENTS.md` if a rule would have prevented it. Keep the rule one line and testable.
5. Review the tier of the change type that allowed it. Demote if needed.
6. Note it in the next intent contract's "lessons" line.
