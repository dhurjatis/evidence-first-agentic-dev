# Intent contract: to-do list app

**Goal:** A single-page to-do list that runs offline in a browser. Users can add, complete, edit, delete and filter tasks, and tasks survive a page reload.

**Non-goals:** accounts, sync, network calls, dependencies, drag-and-drop, due dates.

**Autonomy tier:** T1. The agent writes files on a branch; a human reviews the evidence pack and decides.

**Change budget:** at most 4 files, 300 lines in total, zero runtime dependencies.

**Allowed tools:** file read/write in this folder, `node` to run tests. No network.

## Acceptance checks (written before any build)

1. Adding trims the text; empty or whitespace-only text is rejected; text over 200 characters is rejected.
2. Every task gets a unique id.
3. Toggle changes only the targeted task; remove deletes only that task; unknown ids change nothing.
4. Editing follows the same text rules as adding.
5. Filters `all`, `active`, `completed` return the right tasks; an unknown filter throws.
6. Clear-completed removes done tasks only; the remaining count counts active tasks only.
7. No function mutates the list it receives.
8. Saved data round-trips; corrupt JSON loads as an empty list; invalid items are dropped.
9. The UI never inserts user text as HTML (no innerHTML, outerHTML, insertAdjacentHTML, document.write, eval).
10. Budget check: file count, line count and dependencies stay inside the contract.
