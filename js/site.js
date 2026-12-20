/* ARC #6014 - site behaviour: external links, the two slideshows on Projects,
   and the glide-up of each block the first time the page is scrolled. */
(function () {
  'use strict';

  /* ---- external links (addresses come from js/links.js) ---- */
  var links = window.ARC_LINKS || {};
  document.querySelectorAll('[data-link]').forEach(function (el) {
    var url = (links[el.getAttribute('data-link')] || '').trim();
    if (!url) return;
    el.setAttribute('href', url);
    if (/^https?:/i.test(url)) { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener'); }
  });

  /* ---- slideshows ---- */
  function onActivate(el, fn) {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); }
    });
  }
  function slideshow(box, img, onChange) {
    var slides = box.getAttribute('data-slides').split('|'), index = 0;
    slides.forEach(function (src) { var pre = new Image(); pre.src = src; });
    function show(i) {
      index = (i + slides.length) % slides.length;
      img.src = slides[index];
      if (onChange) onChange(index);
    }
    return { show: show, step: function (d) { show(index + d); } };
  }
  document.querySelectorAll('.amm-frame[data-slides]').forEach(function (frame) {   // Anatolian Maker Movement: arrows
    var s = slideshow(frame, frame.querySelector('img'));
    frame.querySelectorAll('.frame-arrow').forEach(function (arrow) {
      onActivate(arrow, function () { s.step(Number(arrow.getAttribute('data-dir'))); });
    });
  });
  document.querySelectorAll('.game-slides[data-slides]').forEach(function (box) {   // Arcopolis: dots
    var dots = box.querySelectorAll('.dot');
    var s = slideshow(box, box.querySelector('.pic img'), function (i) {
      dots.forEach(function (d, n) { d.classList.toggle('on', n === i); });
    });
    dots.forEach(function (dot, n) { onActivate(dot, function () { s.show(n); }); });
  });

  /* ---- first scroll: blocks glide up into place once (they are never hidden) ---- */
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm) {
    var SHIFT = 28;                                                    // the same distance as .rv in css/refine.css
    var GRIDS = '.mission-cards, .robots, .grid2, .apps, .books-row, .card3, .sub-grid, .expect-grid, .sponsor-grid';
    var waiting = [], fold = window.innerHeight;
    var add = function (el, delay) {
      if (el.getBoundingClientRect().top <= fold) return;              // what is on screen when the page opens stays put
      if (delay) el.style.setProperty('--d', delay.toFixed(2) + 's');
      el.classList.add('rv'); waiting.push(el);
    };
    document.querySelectorAll('main .band .wrap').forEach(function (wrap) {
      [].forEach.call(wrap.children, function (child) {
        if (!child.matches(GRIDS)) { add(child, 0); return; }
        var cols = Math.max(1, getComputedStyle(child).gridTemplateColumns.split(' ').length);   // cards in a row follow one another
        [].forEach.call(child.children, function (card, i) { add(card, (i % cols) * 0.06); });
      });
    });
    var queued = false;
    var check = function () {
      queued = false;
      var line = window.innerHeight * 0.94;
      waiting = waiting.filter(function (el) {
        if (el.getBoundingClientRect().top - SHIFT > line) return true;   // not reached yet
        el.classList.add('in');
        setTimeout(function () { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 1200);   // afterwards the block is exactly as designed again
        return false;
      });
      if (!waiting.length) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }
    };
    var onScroll = function () { if (!queued) { queued = true; requestAnimationFrame(check); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }
})();
