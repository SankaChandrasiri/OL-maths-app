// Copy the Google iOS client ID from auth-config.js into the iOS app (the URL scheme Google needs to return to the app).
// Run after editing auth-config.js: node tools/native-auth.js   (the GitHub workflows run it for you)
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('auth-config.js', 'utf8'), ctx);
const id = ((ctx.window.EDULAB_AUTH || {}).google || {}).iOSClientId || '';
const plist = 'ios/App/App/Info.plist';
if (!fs.existsSync(plist)) { console.log('no iOS project'); process.exit(0); }
let s = fs.readFileSync(plist, 'utf8');
s = s.replace(/\n\t<key>CFBundleURLTypes<\/key>\n\t<array>\n\t\t<dict>\n\t\t\t<key>CFBundleURLName<\/key>\n\t\t\t<string>google-sign-in<\/string>[\s\S]*?\n\t<\/array>/, '');
if (id) {
  const scheme = id.split('.').reverse().join('.');
  const block = `\n\t<key>CFBundleURLTypes</key>\n\t<array>\n\t\t<dict>\n\t\t\t<key>CFBundleURLName</key>\n\t\t\t<string>google-sign-in</string>\n\t\t\t<key>CFBundleURLSchemes</key>\n\t\t\t<array>\n\t\t\t\t<string>${scheme}</string>\n\t\t\t</array>\n\t\t</dict>\n\t</array>`;
  if (/<key>CFBundleURLTypes<\/key>/.test(s)) { console.log('Info.plist already has other URL types; add this scheme by hand:', scheme); }
  else s = s.replace(/<dict>/, '<dict>' + block);
  console.log('iOS Google URL scheme:', scheme);
} else console.log('no Google iOS client ID set');
fs.writeFileSync(plist, s);
