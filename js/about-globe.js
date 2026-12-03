/* ============================================================================
   TaxTami — the rotating globe for the first two stops of the About timeline
   ----------------------------------------------------------------------------
   Paris 1850 and Accra 1973 sit before Zimbabwe enters the story, so the
   province map has nothing to say at those stops. This draws a slowly turning
   globe instead:

     stop 1  Zimbabwe green, France blue, a marker on Paris and on Harare, and
             a live arc running between them — the idea travelling, and with it
             the goods, the services and the tax law that follows them
     stop 2  Paris, Accra and Harare chained — the ILO's Kenya mission coined
             "informal sector" in 1972 and Keith Hart's fieldwork was in Accra,
             so the idea now travels Paris to Accra to Harare, one leg at a time

   From stop 3 (independence, 1980) the province map takes over unchanged.

   Canvas, not SVG. An orthographic projection has to be recomputed for every
   vertex on every frame; 1,200-odd points through the DOM would thrash it,
   while a canvas redraw is a single call. Cost: no CSS styling of countries,
   so the palette is read from the stylesheet's custom properties once at
   startup and kept in step with the light/dark tokens.
   ============================================================================ */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var RAD = Math.PI / 180;

  function palette(root) {
    var cs = getComputedStyle(root);
    function v(name, fallback) {
      var x = (cs.getPropertyValue(name) || '').trim();
      return x || fallback;
    }
    return {
      ocean:    v('--zw-map-bg', '#f6faf7'),
      land:     v('--zw-land', '#dde8e1'),
      border:   v('--zw-line', '#e3ece7'),
      lit:      v('--zw-green', '#2c724f'),
      litInk:   v('--zw-green-2', '#1f5c3d'),
      blue:     v('--zw-blue', '#1f6fd0'),
      blueInk:  v('--zw-blue-2', '#14508f'),
      blueLand: v('--zw-blue-soft', '#bcd6f2'),
      grid:     v('--zw-line-2', '#d3e0d8'),
      rim:      v('--zw-line-2', '#d3e0d8'),
      ink:      v('--zw-strong', '#12281e')
    };
  }

  /* ── projection ──────────────────────────────────────────────────────────
     Orthographic: the view from infinitely far away, which is what a globe
     looks like. Returns null for points on the far side so they are not drawn
     folded onto the near face. `h` lifts a point off the surface — the arc
     flies above the sphere rather than being painted on it. */
  function project(lon, lat, rot, tilt, cx, cy, r, h) {
    var p = (lon - rot) * RAD, t = lat * RAD, k = tilt * RAD;
    var x = Math.cos(t) * Math.sin(p);
    var y = Math.cos(k) * Math.sin(t) - Math.sin(k) * Math.cos(t) * Math.cos(p);
    var z = Math.sin(k) * Math.sin(t) + Math.cos(k) * Math.cos(t) * Math.cos(p);
    if (z < 0) return null;                       // behind the horizon
    var s = r * (1 + (h || 0));
    return [cx + s * x, cy - s * y, z];
  }

  function ringPath(ctx, ring, rot, tilt, cx, cy, r) {
    var started = false, drew = false;
    for (var i = 0; i < ring.length; i++) {
      var p = project(ring[i][0], ring[i][1], rot, tilt, cx, cy, r, 0);
      if (!p) { started = false; continue; }      // the ring crosses the limb
      if (!started) { ctx.moveTo(p[0], p[1]); started = true; }
      else { ctx.lineTo(p[0], p[1]); drew = true; }
    }
    return drew;
  }

  /* Great-circle interpolation between two lon/lat points.

     Interpolating longitude and latitude separately would bend the wrong way on
     a sphere. Slerp on the unit vectors gives the path an aircraft or a cable
     actually takes, which is the whole point of drawing it on a globe. */
  function unit(lon, lat) {
    var a = lon * RAD, b = lat * RAD;
    return [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)];
  }
  function toLonLat(v) {
    return [Math.atan2(v[1], v[0]) / RAD, Math.asin(v[2]) / RAD];
  }
  function greatCircle(a, b, n) {
    var u = unit(a[0], a[1]), w = unit(b[0], b[1]);
    var dot = Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1] + u[2] * w[2]));
    var om = Math.acos(dot), out = [];
    for (var i = 0; i <= n; i++) {
      var t = i / n, p;
      if (om < 1e-6) { p = u; }
      else {
        var s1 = Math.sin((1 - t) * om) / Math.sin(om);
        var s2 = Math.sin(t * om) / Math.sin(om);
        p = [u[0] * s1 + w[0] * s2, u[1] * s1 + w[1] * s2, u[2] * s1 + w[2] * s2];
      }
      out.push(toLonLat(p));
    }
    return out;
  }

  function init() {
    var host = document.querySelector('.zw-globe');
    var LAND = window.TT_LAND || window.TT_AFRICA;
    if (!host || !LAND) return;

    var canvas = host.querySelector('canvas');
    if (!canvas) { canvas = document.createElement('canvas'); host.appendChild(canvas); }
    var ctx = canvas.getContext('2d');
    var stage = document.querySelector('.zw-stage') || document.documentElement;
    var col = palette(stage);

    var reduced = window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Longitude and tilt the globe settles on. Africa runs roughly 17W to 51E,
       so 20E centres the continent. A stop that also has to show Paris pulls
       the view north — hence the per-stop overrides passed to ttGlobeShow. */
    var HOME = 20, TILT = 8;

    // Start with the subject off the near face entirely. Measured, not guessed:
    // at HOME-55 the whole of Africa is still visible, so it would only slide.
    // At HOME-140 none of it faces the viewer (HOME-120 still leaves 11%).
    var APPROACH = 140;
    var rot = HOME - APPROACH;

    var lit = [];        // countries filled green
    var litBlue = [];    // countries filled blue
    var cities = [];     // [{name, lon, lat, tone, side}]
    var links = [];      // [{pts, a, b}] — great-circle legs between two cities

    var spin = reduced ? 0 : 0.9;   // degrees per frame on the approach
    var settled = reduced;

    function size() {
      var box = host.getBoundingClientRect();
      var d = Math.max(120, Math.min(box.width, box.height));
      var dpr = window.devicePixelRatio || 1;
      canvas.width = d * dpr;
      canvas.height = d * dpr;
      canvas.style.width = d + 'px';
      canvas.style.height = d + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return d;
    }

    var D = size();
    window.addEventListener('resize', function () { D = size(); });

    function fillCountries(names, fill, stroke, halo, cx, cy, r) {
      if (!names.length) return;
      for (var i = 0; i < LAND.length; i++) {
        var f = LAND[i];
        if (names.indexOf(f.n) === -1) continue;
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.1;
        for (var j = 0; j < f.r.length; j++) {
          ctx.beginPath();
          if (ringPath(ctx, f.r[j], rot, TILT, cx, cy, r)) {
            ctx.closePath();
            if (halo) {
              // a soft halo so a small country still reads at globe scale
              ctx.save();
              ctx.shadowColor = fill;
              ctx.shadowBlur = 10;
              ctx.fill();
              ctx.restore();
            } else {
              ctx.fill();
            }
            ctx.stroke();
          }
        }
      }
    }

    function drawLinks(t, cx, cy, r) {
      if (!links.length) return;
      for (var L = 0; L < links.length; L++) drawLeg(links[L], L, t, cx, cy, r);
    }

    function drawLeg(leg, index, t, cx, cy, r) {
      var LIFT = 0.075;                 // the arc's height at its midpoint
      var path = leg.pts, pts = [], i, p, h;
      for (i = 0; i < path.length; i++) {
        h = LIFT * Math.sin((i / (path.length - 1)) * Math.PI);
        p = project(path[i][0], path[i][1], rot, TILT, cx, cy, r, h);
        pts.push(p);                    // null where the arc passes the limb
      }

      // the path itself, running from the colour of one city to the other
      var a = null, b = null;
      for (i = 0; i < pts.length; i++) { if (pts[i]) { a = pts[i]; break; } }
      for (i = pts.length - 1; i >= 0; i--) { if (pts[i]) { b = pts[i]; break; } }
      if (!a || !b) return;
      var ca = leg.a.tone === 'blue' ? col.blue : col.lit;
      var cb = leg.b.tone === 'blue' ? col.blue : col.lit;
      var grad = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
      grad.addColorStop(0, ca);
      grad.addColorStop(1, cb);

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.85;
      ctx.setLineDash([5, 6]);
      ctx.lineDashOffset = -t * 220;    // the dashes run in the leg's direction
      ctx.beginPath();
      var started = false;
      for (i = 0; i < pts.length; i++) {
        if (!pts[i]) { started = false; continue; }
        if (!started) { ctx.moveTo(pts[i][0], pts[i][1]); started = true; }
        else ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.stroke();
      ctx.restore();

      /* Travelling pulses. With more than one leg the clock is divided between
         them, so a pulse crosses the first leg, then the second — the idea is
         relayed rather than arriving everywhere at once. Within its own window
         each leg still carries three pulses, because the traffic is continuous. */
      var span = 1 / links.length;
      var local = (t - index * span) / span;
      if (local < 0 || local >= 1) return;
      for (var k = 0; k < 3; k++) {
        var u = (local + k / 3) % 1;
        p = pts[Math.round(u * (pts.length - 1))];
        if (!p) continue;
        var fade = Math.sin(u * Math.PI);           // dim at both ends
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.75 * fade;
        ctx.fillStyle = u < 0.5 ? ca : cb;
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p[0], p[1], 2.6, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    }

    function drawCities(t, cx, cy, r) {
      for (var i = 0; i < cities.length; i++) {
        var c = cities[i];
        var p = project(c.lon, c.lat, rot, TILT, cx, cy, r, 0.004);
        if (!p) continue;
        var tone = c.tone === 'blue' ? col.blue : col.lit;
        var pulse = 1 + 0.5 * (1 + Math.sin(t * TAU));

        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = tone;
        ctx.beginPath();
        ctx.arc(p[0], p[1], 3 * pulse, 0, TAU);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = tone;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p[0], p[1], 3.4, 0, TAU);
        ctx.fill();
        ctx.stroke();

        // The label is stroked in white before it is filled, so it stays
        // legible whether it lands on land, ocean or the arc.
        ctx.font = '600 12px "Work Sans", system-ui, sans-serif';
        ctx.textBaseline = 'middle';
        var dx = c.side === 'left' ? -8 : 8;
        ctx.textAlign = c.side === 'left' ? 'right' : 'left';
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#ffffff';
        ctx.strokeText(c.name, p[0] + dx, p[1] - 8);
        ctx.fillStyle = col.ink;
        ctx.fillText(c.name, p[0] + dx, p[1] - 8);
      }
    }

    function draw(t) {
      var d = D, cx = d / 2, cy = d / 2, r = d / 2 - 10;
      ctx.clearRect(0, 0, d, d);

      // the sphere
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      var g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(1, col.ocean);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = col.rim;
      ctx.lineWidth = 1;
      ctx.stroke();

      // graticule every 20°, drawn from maths rather than data
      ctx.strokeStyle = col.grid;
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.7;
      var a, b, p, started;
      for (a = -80; a <= 80; a += 20) {           // parallels
        ctx.beginPath(); started = false;
        for (b = -180; b <= 180; b += 4) {
          p = project(b, a, rot, TILT, cx, cy, r, 0);
          if (!p) { started = false; continue; }
          if (!started) { ctx.moveTo(p[0], p[1]); started = true; }
          else ctx.lineTo(p[0], p[1]);
        }
        ctx.stroke();
      }
      for (a = -180; a < 180; a += 20) {          // meridians
        ctx.beginPath(); started = false;
        for (b = -90; b <= 90; b += 4) {
          p = project(a, b, rot, TILT, cx, cy, r, 0);
          if (!p) { started = false; continue; }
          if (!started) { ctx.moveTo(p[0], p[1]); started = true; }
          else ctx.lineTo(p[0], p[1]);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Land: the whole set first, then the lit countries on top, so a
      // highlight never leaves a seam against its neighbour
      var i, j, f;
      ctx.fillStyle = col.land;
      ctx.strokeStyle = col.border;
      ctx.lineWidth = 0.6;
      for (i = 0; i < LAND.length; i++) {
        f = LAND[i];
        for (j = 0; j < f.r.length; j++) {
          ctx.beginPath();
          if (ringPath(ctx, f.r[j], rot, TILT, cx, cy, r)) { ctx.closePath(); ctx.fill(); ctx.stroke(); }
        }
      }

      fillCountries(litBlue, col.blueLand, col.blueInk, false, cx, cy, r);
      fillCountries(lit, col.lit, col.litInk, true, cx, cy, r);

      drawLinks(t, cx, cy, r);
      drawCities(t, cx, cy, r);
    }

    function frame() {
      // one shared 0-1 clock, so dashes, pulses and markers stay in phase
      var t = reduced ? 0 : (Date.now() % 2600) / 2600;
      if (!settled) {
        var gap = HOME - rot;
        // ease into the home longitude rather than stopping dead
        rot += Math.abs(gap) > 0.6 ? Math.max(0.12, Math.min(spin, gap * 0.035)) : gap;
        if (Math.abs(HOME - rot) < 0.05) { rot = HOME; settled = true; }
      } else if (!reduced) {
        // a slow drift once settled, so the globe never looks frozen
        rot = HOME + Math.sin(Date.now() / 9000) * 6;
      }
      draw(t);
      window.requestAnimationFrame(frame);
    }

    /* ── the page tells us which stop is showing ───────────────────────────
       cfg = { green: [], blue: [], cities: [{name, lon, lat, tone, side}],
               links: [[0, 1], [1, 2]], lon: 20, tilt: 8 }
       `links` holds pairs of indexes into `cities`, so a stop can chain three
       places as easily as two. `link: true` is the old two-city shorthand, and
       a bare array still works and means "fill these green". */
    window.ttGlobeShow = function (cfg) {
      if (Object.prototype.toString.call(cfg) === '[object Array]') cfg = { green: cfg };
      cfg = cfg || {};
      lit = cfg.green || [];
      litBlue = cfg.blue || [];
      cities = cfg.cities || [];
      var pairs = cfg.links || (cfg.link && cities.length > 1 ? [[0, 1]] : []);
      links = [];
      for (var i = 0; i < pairs.length; i++) {
        var A = cities[pairs[i][0]], B = cities[pairs[i][1]];
        if (!A || !B) continue;
        links.push({ a: A, b: B,
                     pts: greatCircle([A.lon, A.lat], [B.lon, B.lat], 96) });
      }

      HOME = typeof cfg.lon === 'number' ? cfg.lon : 20;
      TILT = typeof cfg.tilt === 'number' ? cfg.tilt : 8;

      // Re-run the approach each time the reader lands on a globe stop. Under
      // reduced motion there is no approach, so jump straight to the framing —
      // otherwise the globe stays parked where the spin would have started and
      // those readers see an empty sphere.
      settled = reduced;
      rot = reduced ? HOME : HOME - APPROACH;
      draw(0);
    };

    draw(0);
    window.requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
