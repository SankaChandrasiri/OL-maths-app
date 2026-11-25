/* Language switch: English, Sinhala or Tamil. Chosen language is kept on this device.
   Text without a Tamil translation falls back to English. */
var LANG = (function () { try { var l = localStorage.getItem('ol-lang'); return l === 'si' || l === 'ta' ? l : 'en'; } catch (e) { return 'en'; } })();
function __t(en, si, ta) { return LANG === 'si' ? si : LANG === 'ta' ? (ta === undefined || ta === null ? en : ta) : en; }
document.documentElement.lang = LANG;
