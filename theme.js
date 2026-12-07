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

    // Mobile navigation dropdown toggle
    var header = document.querySelector('.site-header');
    var menuToggle = document.getElementById('mobile-menu-toggle');
    var siteNav = document.getElementById('site-nav');

    function setMenuOpen(isOpen) {
      if (!header || !menuToggle) return;
      if (isOpen) {
        header.setAttribute('data-menu-open', 'true');
        menuToggle.setAttribute('aria-expanded', 'true');
      } else {
        header.removeAttribute('data-menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }

    if (header && menuToggle && siteNav) {
      menuToggle.addEventListener('click', function () {
        var open = header.getAttribute('data-menu-open') === 'true';
        setMenuOpen(!open);
      });

      header.addEventListener('click', function (e) {
        var link = e.target && e.target.closest ? e.target.closest('a') : null;
        if (link && header.getAttribute('data-menu-open') === 'true') {
          setMenuOpen(false);
        }
      });

      document.addEventListener('click', function (e) {
        if (header.getAttribute('data-menu-open') === 'true' && !header.contains(e.target)) {
          setMenuOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && header.getAttribute('data-menu-open') === 'true') {
          setMenuOpen(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 920 && header.getAttribute('data-menu-open') === 'true') {
          setMenuOpen(false);
        }
      });
    }

    // Proportional scaling for the desktop window preview on mobile/tablet viewports
    var BASE_PREVIEW_WIDTH = 1060;
    var stage = document.getElementById('isoforge-window-stage');
    var win = document.getElementById('isoforge-window-preview');

    function syncPreviewScale() {
      if (!stage || !win) return;
      var availableWidth = stage.clientWidth;
      if (!availableWidth) return;

      if (availableWidth < BASE_PREVIEW_WIDTH) {
        var scale = availableWidth / BASE_PREVIEW_WIDTH;
        var nextTransform = 'scale(' + scale + ')';
        if (win.style.position !== 'absolute') {
          win.style.position = 'absolute';
          win.style.top = '0';
          win.style.left = '0';
          win.style.margin = '0';
        }
        if (win.style.transform !== nextTransform) {
          win.style.transform = nextTransform;
        }
        var nextHeight = Math.ceil(win.offsetHeight * scale) + 'px';
        if (stage.style.height !== nextHeight) {
          stage.style.height = nextHeight;
        }
      } else {
        if (win.style.transform || win.style.position) {
          win.style.position = '';
          win.style.top = '';
          win.style.left = '';
          win.style.margin = '';
          win.style.transform = '';
        }
        if (stage.style.height) {
          stage.style.height = '';
        }
      }
    }

    syncPreviewScale();

    if (stage && win) {
      if (typeof ResizeObserver !== 'undefined') {
        var ro = new ResizeObserver(function () {
          syncPreviewScale();
        });
        ro.observe(stage);
        ro.observe(win);
      } else {
        window.addEventListener('resize', syncPreviewScale);
      }
    }

    // Interactive Read / Edit mode toggle inside the IsoForge window preview
    var btnRead = document.getElementById('mockup-btn-read');
    var btnEdit = document.getElementById('mockup-btn-edit');
    if (win && btnRead && btnEdit) {
      btnRead.addEventListener('click', function () {
        win.setAttribute('data-mockup-mode', 'read');
        btnRead.classList.add('nh-mode-btn--active');
        btnEdit.classList.remove('nh-mode-btn--active');
        syncPreviewScale();
      });
      btnEdit.addEventListener('click', function () {
        win.setAttribute('data-mockup-mode', 'edit');
        btnEdit.classList.add('nh-mode-btn--active');
        btnRead.classList.remove('nh-mode-btn--active');
        syncPreviewScale();
      });
    }
  });
})();
