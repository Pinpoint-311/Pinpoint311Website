// Background dot grid. Static by default; on a mouse-driven screen the dots near
// the pointer brighten a little. No movement, no animation loop when idle.
(function () {
  var c = document.createElement('canvas'); c.className = 'bg-grid'; c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  var x = c.getContext('2d'), dpr = 1, w = 0, h = 0, GAP = 26;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var px = -999, py = -999, tx = -999, ty = -999, raf = 0;
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; draw(); }
  function draw() {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    var R = 150, ox = (w % GAP) / 2, oy = (h % GAP) / 2;
    for (var gy = oy; gy < h; gy += GAP) for (var gx = ox; gx < w; gx += GAP) {
      var d = Math.hypot(gx - px, gy - py), k = d < R ? 1 - d / R : 0; k = k * k * (3 - 2 * k);
      x.fillStyle = 'rgba(165,180,252,' + (0.13 + 0.45 * k).toFixed(3) + ')';
      x.beginPath(); x.arc(gx, gy, 1 + 0.9 * k, 0, 6.2832); x.fill();
    }
  }
  function step() { px += (tx - px) * 0.18; py += (ty - py) * 0.18; draw(); raf = (Math.abs(tx - px) + Math.abs(ty - py) > 0.5) ? requestAnimationFrame(step) : 0; }
  if (fine && !still) {
    addEventListener('pointermove', function (e) { if (px < -900) { px = e.clientX; py = e.clientY; } tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(step); }, { passive: true });
    document.addEventListener('pointerleave', function () { tx = ty = -999; px = py = -999; draw(); });
  }
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(size, 120); });
  size();
})();
