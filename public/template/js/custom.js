/* Conference — vanilla JS (jQuery removed) */
(function () {
  'use strict';
  function hidePreloader() {
    var pre = document.getElementById('preloader');
    if (!pre || pre.dataset.h) return;
    pre.dataset.h = '1';
    pre.style.transition = 'opacity .6s ease';
    pre.style.opacity = '0';
    setTimeout(function () { pre.style.display = 'none'; }, 600);
  }
  function initSticky() {
    var nav = document.querySelector('nav.navbar');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      nav.classList.toggle('sticky-nav', window.scrollY >= 50);
    }, { passive: true });
  }
  function initSmoothScroll() {
    document.querySelectorAll('a.page-scroll[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href === '#') return;
        var t = document.querySelector(href);
        if (!t) return;
        e.preventDefault();
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
        var c = document.querySelector('.navbar-collapse.show');
        if (c && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(c).hide();
      });
    });
  }
  document.addEventListener('DOMContentLoaded', function () { initSticky(); initSmoothScroll(); });
  window.addEventListener('load', function () { setTimeout(hidePreloader, 200); });
  setTimeout(hidePreloader, 3000);
})();
