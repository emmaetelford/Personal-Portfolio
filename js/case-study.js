/* Case study progress rail.
   The white line fills downward as you scroll. A dot lights when the fill
   reaches it, and that phase fades in. Works for any number of phases. */
(function () {
  var journey = document.querySelector('.journey');
  if (!journey) return;
  var rail = journey.querySelector('.rail');
  var track = rail.querySelector('.rail-track');
  var fill = rail.querySelector('.rail-fill');
  var phases = journey.querySelectorAll('.phase');
  var dots = [];
  var dotY = [];

  // One dot per phase, created here so adding a phase needs no extra markup
  phases.forEach(function () {
    var d = document.createElement('span');
    d.className = 'rail-dot';
    rail.appendChild(d);
    dots.push(d);
  });

  // Line each dot up with the middle of its phase
  function place() {
    var top = journey.getBoundingClientRect().top;
    dotY = [];
    phases.forEach(function (p, i) {
      var r = p.getBoundingClientRect();
      var pad = parseFloat(getComputedStyle(p).paddingBottom) || 0;
      var y = r.top - top + (r.height - pad) / 2;
      dotY.push(y);
      dots[i].style.top = y + 'px';
    });
    track.style.top = fill.style.top = dotY[0] + 'px';
    track.style.height = (dotY[dotY.length - 1] - dotY[0]) + 'px';
    update();
  }

  // The fill follows a line 70% of the way down the screen, so each phase
  // lights up as its middle comes into view
  function update() {
    var line = window.innerHeight * 0.7 - journey.getBoundingClientRect().top;
    var len = Math.max(0, Math.min(line - dotY[0], dotY[dotY.length - 1] - dotY[0]));
    fill.style.height = len + 'px';
    dots.forEach(function (d, i) {
      var lit = line >= dotY[i];
      d.classList.toggle('is-lit', lit);
      if (lit) phases[i].classList.add('is-visible');
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  place();
})();
