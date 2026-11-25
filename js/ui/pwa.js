/* Install as an app (Android / desktop Chrome, Edge) and offline support.
   iOS has no install prompt, so the app shows Safari's Share → Add to Home Screen steps. */
(function () {
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const standalone = () => native || (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  let deferred = null;
  const listeners = [];
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; listeners.forEach(f => f()); });
  window.addEventListener('appinstalled', () => { deferred = null; OL.set('ol-installed', '1'); listeners.forEach(f => f()); });

  if ('serviceWorker' in navigator && !native && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* not allowed here (for example inside a preview frame) */ }); });
  }

  const canInstall = () => !standalone() && (!!deferred || isIOS);
  function install() {
    if (deferred) { deferred.prompt(); return deferred.userChoice.then(() => { deferred = null; listeners.forEach(f => f()); }); }
    if (isIOS) iosSheet();
    return Promise.resolve();
  }
  function iosSheet() {
    const bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><h2>${__t('Install on iPhone or iPad', 'iPhone හෝ iPad හි ස්ථාපනය කරන්න', "iPhone அல்லது iPad இல் நிறுவுக")}</h2>
      <ol><li>${__t('Open this page in Safari.', 'මෙම පිටුව Safari හි විවෘත කරන්න.', "இப்பக்கத்தை Safari இல் திறக்க.")}</li>
      <li>${__t('Tap the Share button', 'Share බොත්තම ඔබන්න', "Share பொத்தானைத் தொடுக")} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="vertical-align:-3px"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8"/></svg>.</li>
      <li>${__t('Choose “Add to Home Screen”, then tap Add.', '“Add to Home Screen” තෝරා Add ඔබන්න.', "“Add to Home Screen” ஐத் தெரிவுசெய்து Add ஐத் தொடுக.")}</li></ol>
      <p class="sub">${__t('EduLab OL Maths then opens from your home screen like an app and works without the internet.', 'ඉන්පසු EduLab OL Maths යෙදුමක් ලෙස මුල් තිරයෙන් විවෘත වන අතර අන්තර්ජාලය නොමැතිවද ක්‍රියා කරයි.', "அதன் பின்னர் EduLab OL Maths உங்கள் முகப்புத் திரையிலிருந்து ஒரு செயலி போலத் திறக்கும்; இணையம் இல்லாமலும் இயங்கும்.")}</p>
      <button type="button" class="btn pri block" style="margin-top:12px">${__t('OK', 'හරි', "சரி")}</button></div>`;
    bg.onclick = e => { if (e.target === bg || e.target.tagName === 'BUTTON') bg.remove(); };
    document.body.appendChild(bg);
  }
  OL.pwa = { canInstall, install, isIOS, native, standalone, onChange: f => listeners.push(f) };
})();
