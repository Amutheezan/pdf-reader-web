// The icon style of the web version (Plain, Detailed, Soft, Glass): the page's icon, and the one an iPhone takes when the app is
// added to the home screen. The choice stays in the browser. The pictures (web-icons\) are made by ClaudeLoginBrowser's
// tools\export_icons.py. publish-web.ps1 copies this file as icon-style.js; the desktop page uses assets\seasonal-icon.js instead.
(function () {
  'use strict';
  var STYLES = [['plain', 'Plain'], ['detailed', 'Detailed'], ['soft', 'Soft'], ['glass', 'Glass']], KEY = 'pdf-reader-icon-style', style = 'plain';
  try {
    var saved = localStorage.getItem(KEY);
    if (STYLES.some(function (s) { return s[0] === saved; })) style = saved;
  } catch (e) { }
  function file(name, size) { return name === 'plain' ? 'icon-' + size + '.png' : 'icons/' + name + '-' + size + '.png'; }
  function wear() {
    ['touchIcon', 'tabIcon'].forEach(function (id) { var link = document.getElementById(id); if (link) link.href = file(style, 180); });
  }
  wear();
  document.addEventListener('DOMContentLoaded', function () {
    wear();
    var pick = document.getElementById('iconStyle');
    if (!pick) return;
    STYLES.forEach(function (s) { var o = document.createElement('option'); o.value = s[0]; o.textContent = s[1] + ' icon'; pick.appendChild(o); });
    pick.value = style;
    pick.title = 'Icon style. An iPhone takes the icon when you add the app to the home screen: choose the style first.';
    pick.addEventListener('change', function () {
      style = pick.value;
      try { localStorage.setItem(KEY, style); } catch (e) { }
      wear();
    });
  });
}());
