// Makes www/ (the files that go into the website and the Android and iOS apps) from the project:
// the scripts are made smaller and joined into a few files, so the app opens faster. The project's own files stay readable.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), esbuild = require('esbuild');
const out = 'www';
fs.rmSync(out, { recursive: true, force: true });
for (const f of ['privacy.html', 'manifest.webmanifest', 'auth-config.js', 'css', 'fonts', 'icons', 'vendor']) if (fs.existsSync(f)) fs.cpSync(f, path.join(out, f), { recursive: true });
fs.mkdirSync(path.join(out, 'js'));
/* names used by more than one file stay as they are; only spaces and syntax are made shorter */
const small = (code, loader = 'js') => esbuild.transformSync(code, { loader, minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: false, charset: 'utf8', target: loader === 'css' ? ['chrome87', 'safari15'] : 'es2020', legalComments: 'none' }).code;
let html = fs.readFileSync('index.html', 'utf8');
const list = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>\n/g)].map(m => m[1]).filter(f => f !== 'js/boot.js');
/* the order matters, so the files are joined in the order of index.html, into parts of about 1.2 MB */
const parts = []; let cur = '', n = 0;
for (const f of list) { const c = small(fs.readFileSync(f, 'utf8')); if (n && n + c.length > 1.2e6) { parts.push(cur); cur = ''; n = 0; } cur += c + (/;\s*$/.test(c) ? '' : ';'); n += c.length; }
parts.push(cur);
const names = parts.map((c, i) => { const f = `js/app-${i + 1}.js`; fs.writeFileSync(path.join(out, f), c); return f; });
fs.writeFileSync(path.join(out, 'js/boot.js'), small(fs.readFileSync('js/boot.js', 'utf8')));
fs.copyFileSync('js/quest3d.js', path.join(out, 'js/quest3d.js'));
fs.writeFileSync(path.join(out, 'css/app.css'), small(fs.readFileSync('css/app.css', 'utf8'), 'css'));
html = html.replace(/<script src="js\/(?!boot\.js)[^"]+"><\/script>\n/g, '').replace('<script src="auth-config.js"></script>\n', `<script defer src="auth-config.js"></script>\n${names.map(f => `<script defer src="${f}"></script>`).join('\n')}\n`)
  .replace('<link rel="stylesheet"', '<link rel="preload" href="fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet"');
fs.writeFileSync(path.join(out, 'index.html'), html);
/* the list of files kept on the phone for use without the internet */
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
const shell = ['index.html', 'manifest.webmanifest', 'auth-config.js', 'css/app.css', ...walk(path.join(out, 'js')), ...walk(path.join(out, 'fonts')).filter(f => f.endsWith('.woff2')), ...walk(path.join(out, 'icons'))].map(f => f.replace(/^www[\\/]/, '').split(path.sep).join('/'));
const h = crypto.createHash('sha256'); shell.forEach(f => h.update(f).update(fs.readFileSync(path.join(out, f))));
const ver = h.digest('hex').slice(0, 10);
const sw = fs.readFileSync('sw.js', 'utf8').replace(/const CACHE = '[^']*'/, `const CACHE = 'olmaths-${ver}'`).replace(/const FILES = \[.*\];/, `const FILES = ${JSON.stringify(shell)};`);
fs.writeFileSync(path.join(out, 'sw.js'), sw);
const size = walk(out).reduce((a, f) => a + fs.statSync(f).size, 0);
console.log(`www/ ready: ${list.length} scripts joined into ${names.length}, ${(size / 1048576).toFixed(1)} MB, version ${ver}`);
