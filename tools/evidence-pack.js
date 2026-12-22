#!/usr/bin/env node
// Runs the checks listed in evidence.config.json and writes one EVIDENCE.md a reviewer can read in a minute.
//
// Usage (from the folder that holds evidence.config.json):
//   node ../../tools/evidence-pack.js --lock     # record SHA-256 hashes of the protected files
//   node ../../tools/evidence-pack.js            # run checks, verify protected files, write EVIDENCE.md
//
// evidence.config.json:
//   {
//     "title": "to-do app",
//     "protected": ["INTENT.md", "AGENTS.md", "todo.test.js", "check.js"],
//     "checks": [ { "name": "Acceptance tests", "cmd": "node --test" }, ... ],
//     "notChecked": [ "Browser run: needs a human or a browser runner" ]   (optional, listed in the pack)
//   }
//
// "protected" files are the contract, the tests and the checks. The agent must not change them, so a
// changed hash fails the pack. Exit code 0 only when every check passes and no protected file changed.

'use strict';
const fs = require('fs');
const crypto = require('crypto');
const cp = require('child_process');

const config = JSON.parse(fs.readFileSync('evidence.config.json', 'utf8'));
const LOCK = 'protected.lock.json';
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');

if (process.argv.includes('--lock')) {
  const lock = {};
  for (const f of config.protected || []) lock[f] = sha(f);
  fs.writeFileSync(LOCK, JSON.stringify(lock, null, 2) + '\n');
  console.log('Locked ' + Object.keys(lock).length + ' protected files in ' + LOCK);
  process.exit(0);
}

const lines = [];
let failed = 0;
lines.push('# Evidence pack: ' + (config.title || 'change'));
lines.push('');
lines.push('Generated: ' + new Date().toISOString());
lines.push('');
lines.push('| Check | Result | Last line of output |');
lines.push('| --- | --- | --- |');
for (const c of config.checks) {
  const r = cp.spawnSync(c.cmd, { shell: true, encoding: 'utf8' });
  const ok = r.status === 0;
  if (!ok) failed++;
  const tail = ((r.stdout || '') + (r.stderr || '')).trim().split('\n').filter(Boolean).pop() || '';
  lines.push('| ' + c.name + ' | ' + (ok ? 'PASS' : 'FAIL') + ' | ' + tail.replace(/\|/g, '/').slice(0, 120) + ' |');
}

lines.push('');
lines.push('## Protected files');
lines.push('');
if (!fs.existsSync(LOCK)) {
  lines.push('No ' + LOCK + ' found. Run with --lock before the agent starts, then rerun.');
  failed++;
} else {
  const lock = JSON.parse(fs.readFileSync(LOCK, 'utf8'));
  for (const [f, h] of Object.entries(lock)) {
    const same = fs.existsSync(f) && sha(f) === h;
    if (!same) failed++;
    lines.push('- ' + f + ': ' + (same ? 'unchanged' : 'CHANGED OR MISSING'));
  }
}
if ((config.notChecked || []).length) {
  lines.push('');
  lines.push('## Not checked by this pack');
  lines.push('');
  for (const n of config.notChecked) lines.push('- ' + n);
}
lines.push('');
lines.push('Verdict: ' + (failed ? 'NOT READY. ' + failed + ' problem(s) above.' : 'all checks passed. A human still decides at the gate.'));
fs.writeFileSync('EVIDENCE.md', lines.join('\n') + '\n');
console.log(lines.join('\n'));
process.exit(failed ? 1 : 0);
