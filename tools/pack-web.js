// Copy the web app into www/ for the Android and iOS (Capacitor) builds.
const fs = require('fs'), path = require('path');
const out = 'www';
fs.rmSync(out, { recursive: true, force: true });
for (const f of ['index.html', 'privacy.html', 'manifest.webmanifest', 'auth-config.js', 'sw.js', 'css', 'js', 'fonts', 'icons', 'vendor']) {
  if (fs.existsSync(f)) fs.cpSync(f, path.join(out, f), { recursive: true });
}
console.log('www/ ready');
