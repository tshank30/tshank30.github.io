(function () {
  'use strict';
  var body = document.body;
  if (!body.classList.contains('home') || !('IntersectionObserver' in window)) return;
  var preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {rootMargin: '0px 0px 60px 0px', threshold: 0.08});
  document.querySelectorAll('[data-reveal]').forEach(function (element) { observer.observe(element); });
  body.classList.add('motion-ready');
  function stopMotion(event) {
    if (!event.matches) return;
    body.classList.remove('motion-ready');
    observer.disconnect();
  }
  if (preference.addEventListener) preference.addEventListener('change', stopMotion);
})();
