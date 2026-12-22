#!/usr/bin/env node
// Hand-rolled mutation check: break the code on purpose and see whether the tests notice.
//
// Usage (run from the folder that holds your source and tests):
//   node ../../tools/mutate.js --src todo.js --tests todo.test.js --mutations mutations.json [--allow "name one,name two"]
//
// mutations.json is a list of { "name": "...", "from": "exact text in the source", "to": "broken text" }.
// For each entry the source is copied to a temp folder with `from` replaced by `to`, the test files are
// copied next to it, and `node --test` is run there.
//   tests fail  -> the mutant is "killed" (good)
//   tests pass  -> the mutant "survived" (a gap in your tests, or an equivalent change)
// Survivors named in --allow are reported as "equivalent" and do not fail the run.
// Exit code: 0 when every survivor is allowed, 1 otherwise, 2 on usage or input errors.

'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');

function parseArgs(argv) {
  const out = { tests: [], allow: [] };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    const v = argv[i + 1];
    if (a === '--src') { out.src = v; i++; }
    else if (a === '--tests') { out.tests = v.split(',').map((s) => s.trim()).filter(Boolean); i++; }
    else if (a === '--mutations') { out.mutations = v; i++; }
    else if (a === '--allow') { out.allow = v.split(',').map((s) => s.trim()).filter(Boolean); i++; }
    else { console.error('Unknown argument: ' + a); process.exit(2); }
  }
  if (!out.src || !out.tests.length || !out.mutations) {
    console.error('Usage: node mutate.js --src FILE --tests FILE[,FILE] --mutations FILE.json [--allow "name,name"]');
    process.exit(2);
  }
  return out;
}

const args = parseArgs(process.argv);
const source = fs.readFileSync(args.src, 'utf8');
const mutations = JSON.parse(fs.readFileSync(args.mutations, 'utf8'));

// A control run first: the unmodified code must pass, or the whole check means nothing.
function runIn(dir) {
  return cp.spawnSync(process.execPath, ['--test'], { cwd: dir, encoding: 'utf8' });
}
function stage(code) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mutant-'));
  fs.writeFileSync(path.join(dir, path.basename(args.src)), code);
  for (const t of args.tests) fs.copyFileSync(t, path.join(dir, path.basename(t)));
  return dir;
}
const control = runIn(stage(source));
if (control.status !== 0) {
  console.error('Control run failed: the unmodified code does not pass its tests. Fix that first.');
  process.exit(2);
}

const result = { killed: [], survived: [], allowed: [], skipped: [] };
for (const m of mutations) {
  if (!source.includes(m.from)) { result.skipped.push(m.name); console.log('SKIPPED  ' + m.name + ' (text not found)'); continue; }
  const r = runIn(stage(source.replace(m.from, m.to)));
  if (r.status !== 0) { result.killed.push(m.name); console.log('killed   ' + m.name); }
  else if (args.allow.includes(m.name)) { result.allowed.push(m.name); console.log('equivalent ' + m.name + ' (allowed)'); }
  else { result.survived.push(m.name); console.log('SURVIVED ' + m.name); }
}

const total = result.killed.length + result.survived.length + result.allowed.length;
console.log('\nmutants: ' + total + ', killed: ' + result.killed.length +
  ', survived: ' + result.survived.length + ', equivalent (allowed): ' + result.allowed.length +
  ', skipped: ' + result.skipped.length);
if (result.skipped.length) console.log('Warning: skipped mutations mean the source changed; update mutations.json.');
process.exit(result.survived.length || result.skipped.length ? 1 : 0);
