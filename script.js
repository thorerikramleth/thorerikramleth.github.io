// Sticky logo: fades gradually from 100% to 40% over the first 300px of scrolling.
(function () {
  var logo = document.querySelector('.site-header .logo');
  if (!logo) return;
  var FADE_DISTANCE = 300;
  var MIN_OPACITY = 0.4;
  var ticking = false;
  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var t = Math.min(Math.max(y / FADE_DISTANCE, 0), 1);
    logo.style.opacity = String(1 - (1 - MIN_OPACITY) * t);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
