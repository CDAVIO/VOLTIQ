(function () {
  'use strict';
  // Screens: swap the picture when a tab is chosen.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs button'));
  var shot = document.getElementById('tabShot');
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === b ? 'true' : 'false'); });
      shot.style.opacity = '0';
      var img = new Image();
      img.onload = function () { shot.src = img.src; shot.alt = b.dataset.alt; shot.style.opacity = '1'; };
      img.src = 'shots/' + b.dataset.shot + '.jpg';
    });
  });

  // Copy the Terminal line.
  var copy = document.getElementById('copy');
  copy.addEventListener('click', function () {
    var text = document.getElementById('line').textContent;
    var done = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
  });

  // Dock: mark the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.dock a'));
  var ids = links.map(function (a) { return a.getAttribute('href').slice(1); });
  function mark() {
    var mid = window.innerHeight * 0.4, cur = ids[0];
    ids.forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= mid) cur = id; });
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + cur); });
  }
  window.addEventListener('scroll', mark, { passive: true });
  mark();

  // Sections rise into view once.
  var items = document.querySelectorAll('.block > *, .hero > .window');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(items, function (el) { el.classList.add('reveal'); io.observe(el); });
  }

})();
