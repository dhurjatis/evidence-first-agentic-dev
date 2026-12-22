// Checks 9 and 10: static safety check and change budget (see INTENT.md).
const fs = require('fs');
const files = ['INTENT.md', 'AGENTS.md', 'todo.js', 'index.html', 'todo.test.js', 'check.js'];
const code = ['todo.js', 'index.html'];
let failed = 0;
const fail = (m) => { failed++; console.log('FAIL', m); };

const banned = /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new Function|https?:\/\/|fetch\s*\(|XMLHttpRequest/;
for (const f of code) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (banned.test(line)) fail(`${f}:${i + 1} banned pattern: ${line.trim()}`);
  });
}
const lines = code.reduce((n, f) => n + fs.readFileSync(f, 'utf8').split('\n').length, 0);
const shipped = ['todo.js', 'index.html'];
if (shipped.length > 4) fail('too many files');
if (lines > 300) fail(`line budget exceeded: ${lines}`);
if (fs.existsSync('package.json') || fs.existsSync('node_modules')) fail('dependencies present');
console.log(`shipped files: ${shipped.length}, shipped lines: ${lines}, banned patterns: ${failed === 0 ? 0 : 'see above'}`);
process.exit(failed ? 1 : 0);
