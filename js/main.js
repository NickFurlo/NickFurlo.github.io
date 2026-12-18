(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');

  // Footer year
  var year = doc.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var uptime = doc.getElementById('uptime');
  if (!('IntersectionObserver' in window)) {
    if (uptime) uptime.classList.add('go');
    return;
  }

  // Career timeline: bars grow in once when the chart comes into view
  if (uptime) {
    var tlIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { uptime.classList.add('go'); tlIO.disconnect(); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
    tlIO.observe(uptime);
  }

  // Highlight the current section in the header nav
  var links = {};
  doc.querySelectorAll('.top nav ul a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var a = links[en.target.id];
      if (!a || !en.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
      a.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  Object.keys(links).forEach(function (id) { var s = doc.getElementById(id); if (s) spy.observe(s); });
})();
