(function () {
  'use strict';

  // ---- Mobile nav toggle ----
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.setAttribute('data-open', String(!open));
    });
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        nav.setAttribute('data-open', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.getAttribute('data-open') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.setAttribute('data-open', 'false');
        toggle.focus();
      }
    });
  }

  // ---- Scrollspy: highlight the current section in the nav ----
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function setActive() {
    var y = window.scrollY + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= y) current = s; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { setActive(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', setActive);
  setActive();

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---- Publication filters ----
  var buttons = document.querySelectorAll('.pub-filter__btn');
  var pubs = Array.prototype.slice.call(document.querySelectorAll('.pub'));
  var count = document.getElementById('pub-count');

  function applyFilter(filter) {
    var lastYear = null;
    var shown = 0;
    pubs.forEach(function (p) {
      var types = (p.getAttribute('data-type') || '').split(' ');
      var visible = filter === 'all' || types.indexOf(filter) !== -1;
      p.hidden = !visible;
      if (!visible) return;
      shown++;
      // Show the year label only on the first visible paper of each year
      var year = p.getAttribute('data-year');
      var label = p.querySelector('.pub__year');
      if (year !== lastYear) {
        label.textContent = year;
        label.removeAttribute('aria-hidden');
      } else {
        label.textContent = '';
        label.setAttribute('aria-hidden', 'true');
      }
      lastYear = year;
    });
    if (count) count.textContent = shown + ' publication' + (shown === 1 ? '' : 's') + ' shown';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  // ---- Spam-protected email: reassemble the reversed parts in the browser ----
  document.querySelectorAll('.js-email').forEach(function (link) {
    var rev = function (s) { return s.split('').reverse().join(''); };
    var addr = rev(link.getAttribute('data-u') || '') + '@' + rev(link.getAttribute('data-d') || '');
    link.setAttribute('href', 'mai' + 'lto:' + addr);
    // The visible text stays in "at / dot" form; only the click target is a real address.
    var text = link.querySelector('.js-email__text');
    if (text) text.textContent = addr.replace('@', ' at ').replace(/\./g, ' dot ');
  });

  // ---- Footer year ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
