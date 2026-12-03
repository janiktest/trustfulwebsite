/* Dark/Beige-Umschalter für trustful.uk.
   Ohne Auswahl folgt die Seite der Systemeinstellung. Die Auswahl bleibt nur im localStorage dieses Browsers. */
(function () {
  var KEY = 'trustful-theme';
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  } catch (e) { /* z. B. privater Modus */ }

  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function render(btn) {
    var dark = current() === 'dark';
    btn.innerHTML = dark ? '☀<span class="tl"> beige</span>' : '☾<span class="tl"> dark</span>';
    btn.setAttribute('aria-label', dark ? 'Zum hellen Beige-Modus wechseln' : 'Zum Dark-Modus wechseln');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.theme-toggle');
    buttons.forEach(function (btn) {
      render(btn);
      btn.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(KEY, next); } catch (e) {}
        buttons.forEach(render);
      });
    });
    if (window.matchMedia) {
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { buttons.forEach(render); });
    }
  });
})();
