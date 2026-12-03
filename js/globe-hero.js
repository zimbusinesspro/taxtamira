/**
 * Globe Hero — Vanilla JS COBE globe for lesson hero sections
 * Uses the COBE library (loaded via CDN ESM) to render interactive 3D globes.
 * Falls back gracefully when the CDN import fails (e.g. on mobile networks).
 */

var GLOBE_CONFIG = {
    devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    phi: 0,
    theta: 0.3,
    dark: 0,
    diffuse: 0.4,
    mapSamples: 16000,
    mapBrightness: 1.2,
    baseColor: [1, 1, 1],
    markerColor: [110 / 255, 193 / 255, 228 / 255],
    glowColor: [0.08, 0.12, 0.18],
    markers: [
        { location: [-17.8292, 31.0522], size: 0.12 },   // Harare
        { location: [-20.1500, 28.5833], size: 0.08 },   // Bulawayo
        { location: [-26.2041, 28.0473], size: 0.06 },   // Johannesburg
        { location: [-33.9249, 18.4241], size: 0.05 },   // Cape Town
        { location: [-15.3875, 28.3228], size: 0.05 },   // Lusaka
        { location: [-25.9692, 32.5732], size: 0.04 },   // Maputo
        { location: [-24.6282, 25.9231], size: 0.04 },   // Gaborone
        { location: [30.0444, 31.2357],  size: 0.05 },   // Cairo
        { location: [6.5244, 3.3792],    size: 0.06 },   // Lagos
        { location: [-1.2921, 36.8219],  size: 0.05 },   // Nairobi
        { location: [51.5074, -0.1278],  size: 0.06 },   // London
        { location: [40.7128, -74.006],  size: 0.06 },   // New York
        { location: [39.9042, 116.4074], size: 0.05 },   // Beijing
    ],
};

function showFallback(wrap) {
    /* When the globe library cannot load, reveal the canvas-wrap
       so the hero still looks intentional (the CSS fallback gradient
       defined in globe-hero.css becomes visible). */
    if (!wrap) return;
    var canvas = wrap.querySelector('canvas');
    if (canvas) canvas.style.opacity = '0';   // keep canvas hidden
    wrap.classList.add('globe-fallback');      // CSS handles the visual
}

function initGlobe(createGlobe, canvasEl) {
    var phi = 0;
    var width = canvasEl.offsetWidth;
    var pointerInteracting = null;
    var pointerMovement = 0;
    var r = 0;

    function onRender(state) {
        if (pointerInteracting === null) { phi += 0.005; }
        state.phi    = phi + r;
        state.width  = width * 2;
        state.height = width * 2;
    }

    function onResize() { width = canvasEl.offsetWidth; }
    window.addEventListener('resize', onResize);
    onResize();

    var globe = createGlobe(canvasEl, {
        width:          width * 2,
        height:         width * 2,
        onRender:       onRender,
        devicePixelRatio: GLOBE_CONFIG.devicePixelRatio,
        phi:            GLOBE_CONFIG.phi,
        theta:          GLOBE_CONFIG.theta,
        dark:           GLOBE_CONFIG.dark,
        diffuse:        GLOBE_CONFIG.diffuse,
        mapSamples:     GLOBE_CONFIG.mapSamples,
        mapBrightness:  GLOBE_CONFIG.mapBrightness,
        baseColor:      GLOBE_CONFIG.baseColor,
        markerColor:    GLOBE_CONFIG.markerColor,
        glowColor:      GLOBE_CONFIG.glowColor,
        markers:        GLOBE_CONFIG.markers,
    });

    /* Fade the canvas in once the globe is ready */
    setTimeout(function () { canvasEl.style.opacity = '1'; }, 100);

    canvasEl.addEventListener('pointerdown', function (e) {
        pointerInteracting = e.clientX - pointerMovement;
        canvasEl.style.cursor = 'grabbing';
    });
    canvasEl.addEventListener('pointerup',  function () { pointerInteracting = null; canvasEl.style.cursor = 'grab'; });
    canvasEl.addEventListener('pointerout', function () { pointerInteracting = null; canvasEl.style.cursor = 'grab'; });
    canvasEl.addEventListener('mousemove',  function (e) {
        if (pointerInteracting !== null) {
            var delta = e.clientX - pointerInteracting;
            pointerMovement = delta;
            r = delta / 200;
        }
    });
    canvasEl.addEventListener('touchmove', function (e) {
        if (e.touches[0] && pointerInteracting !== null) {
            var delta = e.touches[0].clientX - pointerInteracting;
            pointerMovement = delta;
            r = delta / 200;
        }
    });

    return globe;
}

/* ── Bootstrap ─────────────────────────────────────────────────────────────
   Use dynamic import() inside a try/catch so any CDN or network failure
   degrades gracefully instead of leaving every canvas invisible.          */
(function () {
    var wraps = document.querySelectorAll('.globe-hero-canvas-wrap');
    if (!wraps.length) return;

    import('https://cdn.jsdelivr.net/npm/cobe@0.6.3/dist/index.esm.js')
        .then(function (mod) {
            var createGlobe = mod.default;
            wraps.forEach(function (wrap) {
                var canvas = wrap.querySelector('canvas');
                if (canvas) { initGlobe(createGlobe, canvas); }
            });
        })
        .catch(function () {
            /* CDN unreachable — apply visible fallback to every wrap */
            wraps.forEach(function (wrap) { showFallback(wrap); });
        });
}());
