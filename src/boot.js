/* Applied before first paint: theme, calm motion and grade. */
(function () {
  var g = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var th = g('ol-theme') || 'system', de = document.documentElement;
  var dark = th === 'dark' || (th === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  de.dataset.theme = th === 'sepia' ? 'sepia' : dark ? 'dark' : 'light';
  de.dataset.accent = g('ol-accent') || 'teal';
  de.dataset.size = g('ol-size') || 'm';
  var mo = g('ol-motion');
  if (mo === 'calm') document.documentElement.classList.add('calm');
  if (mo === 'full') document.documentElement.classList.add('motion');
  window.GRADE = g('ol-grade') === '11' ? '11' : '10';
  /* the logged-in student's progress is stored under their own key */
  try { var us = JSON.parse(g('ol-users') || '[]'), me = us.filter(function (u) { return u.id === g('ol-user'); })[0]; window.UK = me ? me.k || '' : ''; } catch (e) { window.UK = ''; }
})();
