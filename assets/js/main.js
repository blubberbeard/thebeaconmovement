/* The Beacon Movement · Homepage interactions
   - Mobile menu toggle
   - Tabbed carousels (Our expertise, Four ways to train): tabs, dots, swipe
   - Scroll carousels (Stories, Inside the studio): dots follow scroll, arrows scroll */
(function () {
  'use strict';

  /* Mobile menu */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      menu.hidden = open;
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  /* Tabbed carousels: on desktop every slide shows; on mobile only .is-active */
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var tabs = root.querySelectorAll('[role="tab"]');
    var slides = root.querySelectorAll('[data-slide]');
    var dots = root.querySelectorAll('.dots i');
    var current = 0;

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === current); });
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', k === current ? 'true' : 'false');
        t.tabIndex = k === current ? 0 : -1;
      });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === current); });
    }

    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          show(current + (e.key === 'ArrowRight' ? 1 : -1));
          tabs[current].focus();
        }
      });
    });

    /* swipe left/right on the card */
    var track = root.querySelector('[data-slides]');
    var x0 = null, y0 = null;
    track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
      x0 = y0 = null;
    });

    show(0);
  });

  /* Scroll carousels */
  document.querySelectorAll('[data-scroller]').forEach(function (root) {
    var track = root.querySelector('[data-track]');
    var dots = root.querySelectorAll('.dots i');
    var prev = root.querySelector('[data-prev]');
    var next = root.querySelector('[data-next]');

    function step() {
      var first = track.children[0];
      if (!first) return 0;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      return first.getBoundingClientRect().width + gap;
    }

    if (dots.length) {
      var raf = null;
      track.addEventListener('scroll', function () {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var i = Math.round(track.scrollLeft / (step() || 1));
          dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
        });
      }, { passive: true });
    }
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step() * 2, behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step() * 2, behavior: 'smooth' }); });
  });
})();
