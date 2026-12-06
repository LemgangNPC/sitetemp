(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  if (stored === 'dark' || stored === 'light') {
    root.setAttribute('data-theme', stored);
  } else {
    root.setAttribute('data-theme', 'dark');
  }

  function isDark() {
    return root.getAttribute('data-theme') === 'dark';
  }

  function init() {
    var nav = document.querySelector('nav');
    if (!nav) return;

    var actions = document.createElement('div');
    actions.className = 'header-actions';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';

    function paint() {
      var dark = isDark();
      btn.textContent = dark ? 'Light mode' : 'Dark mode';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }

    btn.addEventListener('click', function () {
      var dark = !isDark();
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      paint();
    });

    paint();
    nav.parentNode.insertBefore(actions, nav);
    actions.appendChild(nav);
    actions.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();