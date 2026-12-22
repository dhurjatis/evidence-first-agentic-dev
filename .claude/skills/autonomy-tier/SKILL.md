---
name: autonomy-tier
description: Choose how much freedom an agent gets for a change, based on blast radius. Use when writing a contract, setting up CI, or deciding whether an agent may merge or deploy on its own.
---

# Autonomy tier

| Tier | What the agent may do | Human role |
| --- | --- | --- |
| T0 | Suggest only | Does the work |
| T1 | Open a change on a branch | Reviews the evidence, merges |
| T2 | Merge preclassified, reversible, low-risk change types after automated gates pass | Samples afterwards |
| T3 | Act in production inside budgets | Owns the kill switch |

## Steps
1. Start every change type at T1.
2. Ask: what is the worst realistic outcome if this change is wrong, and how fast can it be undone? Anything touching money, auth, data deletion, or customer-facing behaviour stays at T1 or below.
3. Promote a change type to T2 only after a run of clean T1 changes with no escapes, and write the promotion in `templates/AUTONOMY_TIERS.md`.
4. Demote at once after an escape. Record why.

Record the tier in the contract. The tier is a human decision; an agent may propose a tier but never raise its own.
