// Tamil (தமிழ்) support. Translations live in i18n/ta/*.json as { "<English source literal>": "<Tamil text>" }.
// The key is the English literal exactly as written in src/ (with its quotes or backticks).
// For template literals the Tamil text keeps every ${...} placeholder unchanged.
const fs = require('fs'), path = require('path'), acorn = require('acorn'), walk = require('acorn-walk');
const TA_FNS = { __t: 2, B: 2, BI: 2, Wb: 4, Vb: 4 }; // function name -> index where the Tamil argument goes
function loadTA(dir = 'i18n/ta') {
  const m = new Map();
  if (!fs.existsSync(dir)) return m;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    const o = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const k in o) if (o[k]) m.set(k, o[k]);
  }
  return m;
}
const isStr = n => n && (n.type === 'Literal' && typeof n.value === 'string' || n.type === 'TemplateLiteral');
const placeholders = s => (s.match(/\$\{[^}]*\}/g) || []).sort().join('|');
// every ${...} in the Tamil must also be in the English (Tamil may leave out, e.g., English plural endings)
// string literals inside a placeholder may be translated, e.g. ${F('value', 'total')} -> ${F('பெறுமானம்', 'மொத்தம்')}
const norm = x => x.replace(/'[^']*'|"[^"]*"/g, "''");
// a Tamil placeholder may also be a new expression, as long as it only uses identifiers the English placeholders use,
// e.g. ${dir} -> ${dir === 'up' ? 'மேலே' : 'கீழே'}
const ids = x => norm(x).match(/[A-Za-z_$][\w$]*/g) || [];
const subset = (ta, en) => {
  const eph = en.match(/\$\{[^}]*\}/g) || [], e = eph.map(norm), eid = new Set(eph.flatMap(ids));
  return (ta.match(/\$\{[^}]*\}/g) || []).every(x => e.includes(norm(x)) || ids(x.slice(2, -1)).every(i => eid.has(i)));
};
// Render the Tamil text as a JS literal of the same kind as the English one.
function taLiteral(enRaw, ta) {
  if (enRaw[0] === '`') return '`' + ta.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\\\\(?=\$\{)/g, '\\') + '`';
  return JSON.stringify(ta);
}
// List [{start,end,fn,raw,argIndex,insertAt}] of call sites that can carry Tamil.
function sites(src) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest' }), out = [];
  walk.full(ast, n => {
    if (n.type !== 'CallExpression' || n.callee.type !== 'Identifier' || !(n.callee.name in TA_FNS)) return;
    const a = n.arguments, at = TA_FNS[n.callee.name];
    if (a.length < 2 || !isStr(a[0]) || a.length > at) return; // already has a Tamil argument
    out.push({ fn: n.callee.name, raw: src.slice(a[0].start, a[0].end), args: a, at, end: n.end, src });
  });
  return out;
}
// Insert Tamil arguments into source; returns { src, done, total }.
function inject(src, TA) {
  let list;
  try { list = sites(src); } catch (e) { return { src, done: 0, total: 0 }; }
  list.sort((x, y) => y.end - x.end);
  let done = 0;
  for (const s of list) {
    const ta = TA.get(s.raw);
    if (!ta) continue;
    if (!subset(ta, s.raw)) { console.warn('TA placeholder mismatch, skipped:', s.raw.slice(0, 80)); continue; }
    const lastArg = s.args[s.args.length - 1];
    let ins = '';
    for (let i = s.args.length; i < s.at; i++) ins += ', undefined';
    ins += ', ' + taLiteral(s.raw, ta);
    src = src.slice(0, lastArg.end) + ins + src.slice(lastArg.end);
    done++;
  }
  return { src, done, total: list.length };
}
module.exports = { loadTA, inject, sites, placeholders, TA_FNS };
