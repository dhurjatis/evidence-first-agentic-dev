const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');

const EV = path.resolve(__dirname, '../extension/scripts/evidence.js');
const run = (args, cwd) => cp.spawnSync(process.execPath, [EV, ...args], { cwd, encoding: 'utf8' });
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ev-test-'));
const write = (d, f, s) => { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), s); };

const SPEC = '- **FR-001**: System MUST add items\n- **FR-002**: System MUST remove items\n';

test('trace passes when every requirement is cited and none are stale', () => {
  const d = tmp(); write(d, 'spec.md', SPEC);
  write(d, 't.test.js', "// FR-001 add\n// FR-002 remove\n");
  const r = run(['trace', '--spec', 'spec.md', '--tests', 't.test.js'], d);
  assert.strictEqual(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /requirements: 2, unmapped: 0, stale citations: 0/);
});

test('trace fails on an unmapped requirement', () => {
  const d = tmp(); write(d, 'spec.md', SPEC); write(d, 't.test.js', '// FR-001 only\n');
  const r = run(['trace', '--spec', 'spec.md', '--tests', 't.test.js'], d);
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /Unmapped: FR-002/);
});

test('trace fails on a stale citation', () => {
  const d = tmp(); write(d, 'spec.md', SPEC); write(d, 't.test.js', '// FR-001 FR-002 FR-009\n');
  const r = run(['trace', '--spec', 'spec.md', '--tests', 't.test.js'], d);
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /FR-009/);
});

test('trace exits 2 when the spec has no requirements', () => {
  const d = tmp(); write(d, 'spec.md', '# empty\n'); write(d, 't.test.js', '');
  assert.strictEqual(run(['trace', '--spec', 'spec.md', '--tests', 't.test.js'], d).status, 2);
});

function mutFixture() {
  const d = tmp();
  write(d, 'lib.js', "exports.isAdult = (age) => age >= 18;\nexports.same = (a) => a === a;\n");
  write(d, 'lib.test.js', "const t=require('node:test'),a=require('node:assert'),L=require('./lib.js');\n" +
    "t('adult', () => { a.strictEqual(L.isAdult(18), true); a.strictEqual(L.isAdult(17), false); });\n");
  return d;
}
const muts = (list) => JSON.stringify(list);

test('mutate kills a mutant the tests notice and exits 0', () => {
  const d = mutFixture();
  write(d, 'm.json', muts([{ name: 'off by one', from: 'age >= 18', to: 'age > 18' }]));
  const r = run(['mutate', '--src', 'lib.js', '--tests', 'lib.test.js', '--mutations', 'm.json'], d);
  assert.strictEqual(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /killed: 1, survived: 0/);
});

test('mutate reports a survivor and exits 1', () => {
  const d = mutFixture();
  write(d, 'm.json', muts([{ name: 'unused fn', from: 'a === a', to: 'a !== a' }]));
  const r = run(['mutate', '--src', 'lib.js', '--tests', 'lib.test.js', '--mutations', 'm.json'], d);
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /SURVIVED unused fn/);
});

test('mutate lets a named equivalent mutant pass', () => {
  const d = mutFixture();
  write(d, 'm.json', muts([{ name: 'unused fn', from: 'a === a', to: 'a !== a' }]));
  const r = run(['mutate', '--src', 'lib.js', '--tests', 'lib.test.js', '--mutations', 'm.json', '--allow', 'unused fn'], d);
  assert.strictEqual(r.status, 0);
  assert.match(r.stdout, /equivalent \(allowed\): 1/);
});

test('mutate fails on a mutation whose text is not in the source', () => {
  const d = mutFixture();
  write(d, 'm.json', muts([{ name: 'ghost', from: 'nope', to: 'x' }]));
  const r = run(['mutate', '--src', 'lib.js', '--tests', 'lib.test.js', '--mutations', 'm.json'], d);
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /SKIPPED  ghost/);
});

test('mutate refuses to run when the control run fails', () => {
  const d = mutFixture();
  write(d, 'lib.test.js', "require('node:test')('bad', () => { throw new Error('red'); });\n");
  write(d, 'm.json', muts([{ name: 'x', from: 'age >= 18', to: 'age > 18' }]));
  const r = run(['mutate', '--src', 'lib.js', '--tests', 'lib.test.js', '--mutations', 'm.json'], d);
  assert.strictEqual(r.status, 2);
  assert.match(r.stderr, /Control run failed/);
});

function packFixture() {
  const d = tmp();
  write(d, 'spec.md', SPEC); write(d, 'rules.md', 'a\n');
  write(d, 'evidence.config.json', JSON.stringify({
    title: 'fixture', protected: ['spec.md', 'rules.md'],
    checks: [{ name: 'always passes', cmd: 'node -e "0"' }, { name: 'trace', cmd: '$EVIDENCE trace --spec spec.md --tests rules.md' }],
    notChecked: ['the browser']
  }));
  write(d, 'rules.md', '// FR-001 FR-002\n');
  return d;
}

test('lock then pack passes and lists what was not checked', () => {
  const d = packFixture();
  assert.strictEqual(run(['lock'], d).status, 0);
  const r = run(['pack'], d);
  assert.strictEqual(r.status, 0, r.stdout + r.stderr);
  assert.match(fs.readFileSync(path.join(d, 'EVIDENCE.md'), 'utf8'), /the browser/);
});

test('pack fails when a protected file changed after the lock', () => {
  const d = packFixture();
  run(['lock'], d);
  write(d, 'rules.md', '// FR-001 FR-002 edited\n');
  const r = run(['pack'], d);
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /rules\.md: CHANGED OR MISSING/);
});

test('pack fails when there is no lock file', () => {
  const d = packFixture();
  const r = run(['pack'], d);
  assert.strictEqual(r.status, 1);
  assert.match(r.stdout, /No protected\.lock\.json/);
});

test('pack fails when any check fails', () => {
  const d = packFixture();
  const cfg = JSON.parse(fs.readFileSync(path.join(d, 'evidence.config.json'), 'utf8'));
  cfg.checks.push({ name: 'fails', cmd: 'node -e "process.exit(3)"' });
  write(d, 'evidence.config.json', JSON.stringify(cfg));
  run(['lock'], d);
  assert.strictEqual(run(['pack'], d).status, 1);
});

test('config root: paths and checks resolve from root, lock and pack output stay beside the config', () => {
  const d = tmp();
  write(d, 'src/rules.md', '// FR-001\n');
  write(d, 'specs/001/spec.md', '- **FR-001**: System MUST x\n');
  write(d, 'specs/001/evidence.config.json', JSON.stringify({
    title: 'rooted', root: '../..', protected: ['src/rules.md', 'specs/001/spec.md'],
    checks: [{ name: 'trace', cmd: '$EVIDENCE trace --spec specs/001/spec.md --tests src' }]
  }));
  assert.strictEqual(run(['lock', '--config', 'specs/001/evidence.config.json'], d).status, 0);
  assert.ok(fs.existsSync(path.join(d, 'specs/001/protected.lock.json')));
  const r = run(['pack', '--config', 'specs/001/evidence.config.json'], d);
  assert.strictEqual(r.status, 0, r.stdout + r.stderr);
  assert.ok(fs.existsSync(path.join(d, 'specs/001/EVIDENCE.md')));
  write(d, 'src/rules.md', '// FR-001 tampered\n');
  assert.strictEqual(run(['pack', '--config', 'specs/001/evidence.config.json'], d).status, 1);
});

test('pack includes a hand-written notes file under "Added by hand"', () => {
  const d = packFixture();
  const cfg = JSON.parse(fs.readFileSync(path.join(d, 'evidence.config.json'), 'utf8'));
  cfg.notes = 'EVIDENCE-notes.md';
  write(d, 'evidence.config.json', JSON.stringify(cfg));
  write(d, 'EVIDENCE-notes.md', 'Rollback: git revert, not tried.\n');
  run(['lock'], d);
  assert.strictEqual(run(['pack'], d).status, 0);
  const out = fs.readFileSync(path.join(d, 'EVIDENCE.md'), 'utf8');
  assert.match(out, /## Added by hand/);
  assert.match(out, /Rollback: git revert, not tried\./);
});
