(function () {
  var root = document.documentElement;

  // --- Language toggle ---
  // The first choice is made by the small script in each page's <head>.
  var buttons = document.querySelectorAll('[data-set-lang]');

  function applyLang(lang) {
    root.lang = lang;
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
    // Pages with data-title-da / data-title-en on <html> get a tab title in the chosen language.
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyLang(button.dataset.setLang);
      try { localStorage.setItem('lang', button.dataset.setLang); } catch (e) {}
    });
  });

  applyLang(root.lang);

  // --- Menu button (only shown on phones) ---
  var header = document.querySelector('.site-header');
  var menuButton = document.querySelector('.nav-toggle');

  if (header && menuButton) {
    var setMenu = function (open) {
      header.classList.toggle('nav-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    };

    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    // Close it again: Escape, tapping a link, or tapping anywhere outside the header.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setMenu(false);
        menuButton.focus();
      }
    });
    header.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('click', function (event) {
      if (!header.contains(event.target)) setMenu(false);
    });
  }

  // --- SQL window: "Run" replays the animation ---
  var sqlWindow = document.getElementById('sql-window');
  var sqlRun = document.getElementById('sql-run');

  if (sqlWindow && sqlRun) {
    sqlRun.addEventListener('click', function () {
      sqlWindow.classList.remove('play');
      void sqlWindow.offsetWidth; // Makes the browser notice the removal, so the animation restarts.
      sqlWindow.classList.add('play');
    });
  }

  // --- Projects: "N rows returned" counts the cards, so it stays right when cards are added ---
  var cards = document.querySelectorAll('.project-card');
  document.querySelectorAll('.row-count').forEach(function (count) {
    count.textContent = cards.length;
  });

  // --- Contact form: sends in the background and shows the result on the page ---
  var form = document.getElementById('contact-form');

  if (form) {
    var submit = form.querySelector('button[type="submit"]');
    var states = form.querySelectorAll('[data-state]');

    var showState = function (name) {
      states.forEach(function (state) {
        state.hidden = state.dataset.state !== name;
      });
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      showState('sending');
      submit.disabled = true;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (response) {
        if (!response.ok) throw new Error('Status ' + response.status);
        form.reset();
        showState('sent');
      }).catch(function () {
        showState('error');
      }).finally(function () {
        submit.disabled = false;
      });
    });
  }
})();
