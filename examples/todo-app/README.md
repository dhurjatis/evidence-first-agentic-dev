# To-do app, built under the method

Open `index.html` in a browser. Logic is in `todo.js` (pure functions); `index.html` is the UI.

Run from this folder:
```bash
node --test                      # 11 acceptance tests
node check.js                    # banned patterns, line budget, no package.json
node ../../tools/mutate.js --src todo.js --tests todo.test.js --mutations mutations.json --allow "parse accepts non-array"
node ../../tools/evidence-pack.js   # writes EVIDENCE.md, verifies protected.lock.json
```
Recorded result: 17 injected bugs; first run 14 killed and 3 survived (2 real test gaps, 1 equivalent). After adding two tests: 16 killed, 1 equivalent (`parse accepts non-array`, caught by a try/catch so behaviour cannot differ).

Caveat: one agent session wrote the code and the checks. See the main README for limits.
