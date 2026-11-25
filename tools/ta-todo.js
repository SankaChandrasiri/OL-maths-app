// List English strings that still need Tamil, in file order: node tools/ta-todo.js [outdir]
// Writes <outdir>/<file>.json = [englishLiteral, ...] (unique, not yet in i18n/ta).
const fs = require('fs'), path = require('path'), { loadTA, sites } = require('./ta.js');
const TA = loadTA(), out = process.argv[2] || '/tmp/ta';
fs.mkdirSync(out, { recursive: true });
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []);
const seen = new Set(); let total = 0, todo = 0;
const order = ['js/ui', 'js/app.js', 'js/content.js', 'js/g11/content.js', 'js/core.js', 'js/viz', 'js/g11/viz.js', 'js/examples1.js', 'js/examples2.js', 'js/examples3.js', 'js/narr.js', 'js/g11/examples.js', 'js/g11/narr.js', 'js/qbank1.js', 'js/qbank2.js', 'js/qbank3.js', 'js/g11/qbank.js'];
const files = [...new Set(order.flatMap(p => fs.statSync(p).isDirectory() ? walk(p) : [p]))];
const report = [];
for (const f of files) {
  const list = []; let s;
  try { s = sites(fs.readFileSync(f, 'utf8')); } catch (e) { continue; }
  for (const x of s) { if (seen.has(x.raw)) continue; seen.add(x.raw); total++; if (!TA.has(x.raw)) { list.push(x.raw); todo++; } }
  const name = f.replace(/^js\//, '').replace(/\//g, '_').replace(/\.js$/, '');
  fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(list, null, 0));
  report.push(`${f}: ${list.length} to do`);
}
console.log(report.join('\n')); console.log(`unique ${total}, translated ${total - todo}, to do ${todo}`);
