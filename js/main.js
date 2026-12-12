// Header background once the hero has scrolled away, the lattice dimming below the hero, and the current section in the nav.
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;

  var header = document.querySelector('.site-header');
  var hero = document.querySelector('.hero');
  if (header && hero) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle('is-scrolled', !entries[entries.length - 1].isIntersecting);
    }, { rootMargin: '-56px 0px 0px 0px' }).observe(hero);

    // Dim the lattice once most of the hero has scrolled away (see #lattice in the CSS).
    new IntersectionObserver(function (entries) {
      var e = entries[entries.length - 1];
      document.documentElement.classList.toggle('past-hero', e.intersectionRatio < 0.5);
    }, { threshold: [0, 0.5, 1] }).observe(hero);
  }

  var links = {};
  Array.prototype.forEach.call(document.querySelectorAll('.site-nav a[href^="#"]'), function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var a = links[e.target.id];
      if (!a) return;
      a.classList.toggle('is-active', e.isIntersecting);
      if (e.isIntersecting) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(links).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();
