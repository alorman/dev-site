// Slideshow galleries and the "view fullsize" lightbox. No dependencies.
(function () {
  if (window.__alexlormanSite) return;  // safe to include twice
  window.__alexlormanSite = true;
  document.querySelectorAll('.slideshow').forEach(function (ss) {
    var slides = ss.querySelectorAll('.slide');
    if (!slides.length) return;
    var i = 0, timer = null;
    function show(n) {
      slides[i].classList.remove('active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('active');
    }
    slides[0].classList.add('active');
    // Eager-load the first two slides so the frame is not empty.
    [0, 1].forEach(function (k) { var im = slides[k] && slides[k].querySelector('img'); if (im) im.loading = 'eager'; });
    ss.querySelector('.ss-prev').addEventListener('click', function () { stop(); show(i - 1); });
    ss.querySelector('.ss-next').addEventListener('click', function () { stop(); show(i + 1); });
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if (ss.dataset.autoplay) timer = setInterval(function () { show(i + 1); }, 5000);
  });

  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest('img[data-full]');
    if (!img || img.closest('a')) return;
    var box = document.createElement('div');
    box.className = 'lightbox';
    var big = document.createElement('img');
    big.src = img.dataset.full;
    big.alt = img.alt;
    box.appendChild(big);
    function close() { box.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
  });
})();
