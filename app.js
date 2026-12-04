// Renaissance Labs · foundation.renaissancelabs.eu

(function () {
  // 1. Bilingual EN / SV toggle (persists in localStorage & URL ?lang=sv)
  const langButtons = document.querySelectorAll('[data-set-lang]');
  if (langButtons.length) {
    const params = new URLSearchParams(window.location.search);
    const saved = params.get('lang') || localStorage.getItem('sfm-lang') || 'en';

    function applyLang(lang) {
      const active = lang === 'sv' ? 'sv' : 'en';
      document.documentElement.lang = active;
      localStorage.setItem('sfm-lang', active);

      document.querySelectorAll('[data-lang]').forEach((el) => {
        el.hidden = el.getAttribute('data-lang') !== active;
      });

      langButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === active ? 'true' : 'false');
      });
    }

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-set-lang'));
      });
    });

    applyLang(saved);
  }

  // 2. Interactive tabs (Model Tracks)
  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[role="tab"]');
    const panels = group.querySelectorAll('[role="tabpanel"]');

    function selectTab(targetId) {
      buttons.forEach((btn) => {
        const active = btn.getAttribute('aria-controls') === targetId;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectTab(btn.getAttribute('aria-controls'));
      });
    });
  });
})();
