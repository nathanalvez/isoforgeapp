(function () {
  var STORAGE_KEY = 'isoforge_site_theme';

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (_) {}
  // Default is strictly Dark Mode unless user explicitly chose light
  applyTheme(saved === 'light' ? 'light' : 'dark');

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
        applyTheme(next);
      });
    }

    // Interactive Read / Edit mode toggle inside the IsoForge window preview
    var win = document.getElementById('isoforge-window-preview');
    var btnRead = document.getElementById('mockup-btn-read');
    var btnEdit = document.getElementById('mockup-btn-edit');
    if (win && btnRead && btnEdit) {
      btnRead.addEventListener('click', function () {
        win.setAttribute('data-mockup-mode', 'read');
        btnRead.classList.add('nh-mode-btn--active');
        btnEdit.classList.remove('nh-mode-btn--active');
      });
      btnEdit.addEventListener('click', function () {
        win.setAttribute('data-mockup-mode', 'edit');
        btnEdit.classList.add('nh-mode-btn--active');
        btnRead.classList.remove('nh-mode-btn--active');
      });
    }
  });
})();
