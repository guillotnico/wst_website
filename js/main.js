/* We Spot Turtles! — interactions légères, accessibles, sans dépendance */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    // Ferme le menu après un clic sur un lien (ancres internes)
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });

    // Échap referme le menu et rend le focus au bouton
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ---------- Header immergé après la surface ---------- */
  var header = document.querySelector('.site-header');
  var hero = document.querySelector('.hero');

  if (header && hero && 'IntersectionObserver' in window) {
    var headerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        header.classList.toggle('is-submerged', !entry.isIntersecting);
      });
    }, { rootMargin: '-64px 0px 0px 0px', threshold: 0 });
    headerObserver.observe(hero);
  }

  /* ---------- Révélations au scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');

  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    revealables.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Profondimètre (décoratif) ---------- */
  var meter = document.querySelector('[data-depth-meter]');
  var meterValue = document.querySelector('[data-depth-value]');

  if (meter && meterValue) {
    meter.hidden = false;

    var MAX_DEPTH = 40; // abysse (section données)
    var raf = null;

    var update = function () {
      raf = null;
      var doc = document.documentElement;
      var scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) { return; }
      var progress = Math.min(1, Math.max(0, window.scrollY / scrollable));

      // Descente jusqu'à 65 % de la page, puis remontée vers la plage
      var depth;
      if (progress <= 0.65) {
        depth = Math.round((progress / 0.65) * MAX_DEPTH);
      } else {
        depth = Math.round((1 - (progress - 0.65) / 0.35) * MAX_DEPTH);
      }
      meterValue.textContent = depth === 0 ? '0 m' : '−' + depth + ' m';
    };

    window.addEventListener('scroll', function () {
      if (raf === null) { raf = window.requestAnimationFrame(update); }
    }, { passive: true });

    update();
  }
})();
