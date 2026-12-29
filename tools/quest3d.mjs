// Builds js/quest3d.js: the 3D scenes and shared models of EduLab Quest, for the lessons, cue cards and 3D Explorer of this app.
// Quest (repo edulab-quest-app) is only read, never changed.
// Use: node tools/quest3d.mjs /path/to/edulab-quest-app     (run again when Quest's models change)
import fs from 'node:fs'; import path from 'node:path'; import esbuild from 'esbuild';
const Q = path.join(process.argv[2] || '../edulab-quest-app', 'www'), rd = f => fs.readFileSync(path.join(Q, f), 'utf8').replace(/^'use strict';/, '');
const cut = (s, a, b) => { const i = s.indexOf(a), j = b ? s.indexOf(b, i) : s.length; if (i < 0 || j < 0) throw new Error('not found: ' + a.slice(0, 50)); return s.slice(i, j); };
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); return s.replace(a, b); };
const core = rd('core.js'), qa = rd('quests-a.js'), qb = rd('quests-b.js'), games = rd('games.js'), maths = rd('maths3d.js');
let stage = rd('three-scenes.js'); stage = stage.slice(0, stage.indexOf("/* the student's boat"));
stage = must(stage, "'vendor/three.bundle.mjs'", "'vendor/three/three.bundle.mjs'").replace("GFX = 'quest-gfx'", "GFX = 'ol-gfx'");
/* the predict-then-watch scenes: keep every p3(...) of quests-b.js and science3d.js, leave the other games out */
const p3s = []; { let i = 0; while ((i = qb.indexOf("\np3('", i)) >= 0) { let j = qb.indexOf('\n});', i); if (j < 0) j = qb.indexOf('\n', i + 1); else j += 4; p3s.push(qb.slice(i, j)); i = j; } }
const ex = rd('explorers.js'), src = `
const LANG_ = () => (typeof LANG === 'string' ? LANG : 'en');
const st = { get lang() { return LANG_(); }, snd: false, ex: {}, sec: {}, cd: {} }, save = () => {}, tone = () => {};
const t = (en, si, ta) => st.lang === 'si' ? si : st.lang === 'ta' ? ta : en, tt = a => t(a[0], a[1], a[2]);
${cut(core, 'const $ =', 'const esc')}
${cut(core, 'const esc', 'const calmQ')}
const calm = () => { const c = document.documentElement.classList; return c.contains('calm') || (!c.contains('motion') && matchMedia('(prefers-reduced-motion:reduce)').matches); };
${cut(core, 'const rint', 'const today')}
const EN = {}, EIC = {}, E = new Proxy({}, { get: () => () => () => {} }), GAMES = {}, W = '#fff', K = '#13203F', no3d = () => {}, EASE_IN = 'ease-out', Avatar = () => ({ g: { position: { set() {} }, rotation: {}, scale: { setScalar() {} } } });
const OLM = { M: {}, show() { return null; } };
const qd = (id, eng, sec, n, c) => { GAMES[id] = { eng, n, secs: [].concat(sec), cfg: c }; };
const pin = () => {};
let CP = { LESSONS: new Proxy({}, { get: (o, id) => ({ m3: window.OL && OL.sci && OL.sci.byId[id] ? OL.sci.byId[id].m3 : undefined }) }) };
${cut(rd('avatar.js'), 'function mergeParts', '\n}')}
}
${cut(games, 'const conf =', '\n')}
const rd = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n, til = (make, ok) => { let v; do v = make(); while (!ok(v)); return v; }, AV0 = { extra: 'none', skin: '#C68A5E', tcol: '#EE7D66' };
const any = a => a[Math.floor(Math.random() * a.length)];
const loadJS = () => Promise.resolve();
${stage}
${rd('qmodels.js')}
${cut(maths, 'const label3', '\n')}
${rd('scenery.js')}
${rd('labprops.js')}
${rd('science3d.js')}
${p3s.join('\n')}
/* the scene with Quest's own character is left out; that lesson uses the shared model */
for (const k in GAMES) if (GAMES[k].secs.includes('s10-4-3')) delete GAMES[k];
${rd('cards3d.js')}
${ex.slice(0, ex.indexOf('/* ---------- the explorer screen'))}
${rd('x3dlist.js')}
const partText = f => t(f[0][0].toUpperCase() + f[0].slice(1) + '.', f[1] + ' කොටස.', f[2] + ' பகுதி.');
window.Q3D = {
  TIER, close: closeStages, keys: X3D.keys, cols: X3D.c, pick: M3D.pick, calm,
  /* an explorer: a shared model with named parts */
  explorer: k => XPL[k] && { sec: XPL[k].sec, name: tt(XPL[k].n), parts: XPL[k].parts.map(p => ({ name: tt(p[0]), text: partText(p[1]) })) },
  explorerOf: id => Object.keys(XPL).find(k => XPL[k].sec === id) || null,
  async openExplorer(host, k) { const S = await Stage(host, { cam: [0, .4, 8.2], look: [0, 0, 0], spin: true, rest: true }); S.touched = true; const m = await XPL[k].model(S); if (S.dead) return null;
    const P = XPL[k].parts.map(p => { const v = new S.T.Vector3(...p[2]); return typeof m === 'function' ? m(v) : v; }), w = new S.T.Vector3();
    return { S, at: i => { const [x, y] = S.xy(w.copy(P[i]).applyEuler(S.root.rotation)); return [x, y, w.z]; }, face(i) { const v = P[i]; S.ease(S, { ry: Math.max(-.55, Math.min(.55, -Math.atan2(v.x, Math.max(.6, v.z + 1.2)))) }, 520); } }; },
  /* the model of a lesson: { t: 'm' } a shared model to turn, { t: 'poe' } a scene to predict and then watch, { t: 'ol' } a model of this app */
  caption: id => M3D.caption(id), canTurn: id => M3D.canTurn(id),
  async openLesson(host, id) { const p = M3D.pick(id);
    if (p.t !== 'poe') { const R = await M3D.show(host, id); return R && { S: R.S }; }
    const c = GAMES[p.k].cfg, S = await Stage(host, { cam: c.cam || [0, 2.6, 8.2], look: c.look || [0, 1.1, 0], fov: 40, spin: !!c.spin }); let g, run, F = [], r, n = 0;
    const build = () => { if (S.dead) return; if (g) S.free(g); S.ticks = S.ticks.filter(x => !F.includes(x)); F = []; g = new S.T.Group(); S.root.add(g); run = c.scene(S, g, r, x => { F.push(x); S.ticks = [...S.ticks, x]; }, kit(S, g)); };
    return { S, name: tt(GAMES[p.k].n), round() { r = c.r(n++); build(); return r; }, play() { build(); run && run(); }, cheer() { S.burst(0, 1.2, 1); } }; }
};`;
const patched = src.replace(/E\.(poe|mol|key3)\s*=\s*c =>/g, 'const _$1 = c =>');
fs.writeFileSync('/tmp/quest3d.src.js', patched);
const r = await esbuild.build({ stdin: { contents: patched, resolveDir: process.cwd() }, bundle: true, format: 'iife', minify: true, treeShaking: true, charset: 'utf8', target: 'es2020', outfile: 'src/quest3d.js', external: ['*'], banner: { js: '/* Made by tools/quest3d.mjs from EduLab Quest. Do not edit by hand. */' } });
fs.copyFileSync(path.join(Q, 'x3d.webp'), 'icons/x3d.webp');
console.log('scenes', p3s.length, 'size', fs.statSync('src/quest3d.js').size);
