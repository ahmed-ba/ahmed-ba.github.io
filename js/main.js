// Header background once the hero has scrolled away, and the current section in the nav.
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;

  var header = document.querySelector('.site-header');
  var hero = document.querySelector('.hero');
  if (header && hero) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle('is-scrolled', !entries[entries.length - 1].isIntersecting);
    }, { rootMargin: '-56px 0px 0px 0px' }).observe(hero);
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
