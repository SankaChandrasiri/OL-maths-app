// Makes src/sci/guide.js: exam points, questions and 3D models that EduLab Quest added after comparing the lessons with the NIE teacher's guides.
// All wording is original. Quest (repo edulab-quest-app) is only read. Use: node tools/quest-guide.mjs /path/to/edulab-quest-app
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { extra } = await import(pathToFileURL(path.resolve(process.argv[2] || '../edulab-quest-app', 'tools/guide-extra.mjs')).href), out = {};
/* wording made more exact in this app: [lesson, old text, new text] for each language */
const FIX = JSON.parse(fs.readFileSync(new URL('./quest-guide-fixes.json', import.meta.url), 'utf8'));
for (const [id, l, a, b] of FIX) { const m = extra[id].more.find(x => x[l].includes(a)); if (!m) throw new Error('fix not found: ' + id + ' ' + a); m[l] = m[l].replace(a, b); }
const tri = x => { if (!Array.isArray(x) || x.length !== 3 || x.some(v => !v)) throw new Error('not in three languages: ' + JSON.stringify(x)); return x; };
let p = 0, q = 0, v = 0;
for (const [id, e] of Object.entries(extra)) { const o = out[id] = {}; if (e.more) { o.p = e.more.map(tri); p += o.p.length; } if (e.model) { o.v = e.model; v++; } if (e.q) { o.q = e.q.map(([a, r, w, y]) => ({ q: tri(a), o: [r, ...w].map(tri), a: 0, ...(y ? { e: tri(y) } : {}) })); q += o.q.length; } }
fs.writeFileSync('src/sci/guide.js', `/* Made by tools/quest-guide.mjs from EduLab Quest. Do not edit by hand.\n   p: exam points [en, si, ta]; q: questions (the right option first); v: the 3D model shown beside the points. */\n(function () {\n  const G = OL.guide = {\n${Object.entries(out).map(([k, x]) => JSON.stringify(k) + ': ' + JSON.stringify(x)).join(',\n')}\n  };\n  /* Science lessons take the points and questions like their own; Maths lessons read them from OL.guide */\n  Object.entries(G).forEach(([id, g]) => { if (id[0] === 's') OL.sci.more({ [id]: { more: g.p, q: g.q } }); });\n})();\n`);
console.log('lessons', Object.keys(out).length, 'points', p, 'questions', q, 'models', v);
