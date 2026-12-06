(function () {
  'use strict';

  /* ---------- Dark / light toggle ---------- */
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- BibTeX: toggle + copy ---------- */
  document.querySelectorAll('.bib').forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'bib-wrap';
    wrap.hidden = true;
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    pre.hidden = false;

    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy';
    copy.textContent = 'Copy';
    wrap.appendChild(copy);
    copy.addEventListener('click', function () {
      var text = pre.textContent;
      var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });

    var btn = wrap.parentNode.querySelector('.bib-btn');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function () {
        wrap.hidden = !wrap.hidden;
        btn.setAttribute('aria-expanded', String(!wrap.hidden));
      });
    }
  });

  /* ---------- News: show the latest few ---------- */
  var SHOWN = 5;
  var items = [].slice.call(document.querySelectorAll('#news-list li'));
  var more = document.querySelector('.more');
  if (more) {
    if (items.length <= SHOWN) { more.hidden = true; }
    else {
      var set = function (open) {
        items.forEach(function (li, i) { li.classList.toggle('is-hidden', !open && i >= SHOWN); });
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? 'Show less' : 'Show all news (' + items.length + ')';
      };
      set(false);
      more.addEventListener('click', function () { set(more.getAttribute('aria-expanded') !== 'true'); });
    }
  }

  /* ---------- Highlight the current section in the top bar ---------- */
  var links = [].slice.call(document.querySelectorAll('.top nav a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) obs.observe(s); });
  }
})();
