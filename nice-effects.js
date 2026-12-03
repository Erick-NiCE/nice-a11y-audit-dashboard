/*!
 * NiCE Designer - reusable canvas effects
 * -------------------------------------------------------------
 * Two drop-in visual effects, each applied to any container with
 * a single call. Designed to be portable into the NiCE Designer
 * plugin later - no framework, no build step.
 *
 *   NiceEffects.liquidFill(container, { color });
 *   NiceEffects.lightning(container, { color });
 *
 * liquidFill  - on hover, a pool of small particles (Matter.js physics)
 *               fills the container in `color` and sloshes with the cursor.
 *               Requires Matter.js to be loaded on the page.
 *
 * lightning   - a plasma-ball effect: filaments in `color` radiate from a
 *               central electrode, flicker, and bend toward the cursor.
 *               Optional floating light motes drift around the edges.
 *
 * Both return a handle with `.destroy()`. Both auto-pause when the
 * container scrolls off-screen.
 */
(function (global) {
  'use strict';

  var DPR = Math.min(global.devicePixelRatio || 1, 2);

  /* ---------- shared helpers ---------- */

  // Inject the metaball "goo" SVG filter once (used by liquidFill).
  function ensureGoo() {
    if (document.getElementById('nice-goo-defs')) return;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('id', 'nice-goo-defs');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;';
    svg.innerHTML =
      '<filter id="nice-goo">' +
        '<feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="blur" />' +
        '<feColorMatrix in="blur" mode="matrix" ' +
          'values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />' +
        '<feBlend in="SourceGraphic" in2="goo" />' +
      '</filter>';
    document.body.appendChild(svg);
  }

  // Make `container` a positioning context that clips, and lift its current
  // children above the effect canvases we insert as the first child.
  function prep(container) {
    var cs = getComputedStyle(container);
    if (cs.position === 'static') container.style.position = 'relative';
    if (cs.overflow === 'visible') container.style.overflow = 'hidden';
    for (var i = 0; i < container.children.length; i++) {
      var ch = container.children[i];
      var ccs = getComputedStyle(ch);
      if (ccs.position === 'static') ch.style.position = 'relative';
      if (ccs.zIndex === 'auto') ch.style.zIndex = '1';
    }
  }

  function hexToRgb(hex) {
    hex = (hex || '').trim().replace('#', '');
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    var n = parseInt(hex, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function lighten(rgb, amt) {
    return {
      r: Math.round(rgb.r + (255 - rgb.r) * amt),
      g: Math.round(rgb.g + (255 - rgb.g) * amt),
      b: Math.round(rgb.b + (255 - rgb.b) * amt)
    };
  }
  function rgba(c, a) { return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')'; }

  // Run `fn` (a rAF loop starter) only while the element is on screen.
  function onScreen(el, start, stop) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
    }, { threshold: 0.02 });
    io.observe(el);
    return io;
  }

  /* ---------- liquid fill ---------- */

  function liquidFill(container, opts) {
    opts = opts || {};
    var color = opts.color || '#3694FC';
    var opacity = opts.opacity != null ? opts.opacity : 0.5;
    var M = global.Matter;
    if (!M) { (global.console || {}).warn && console.warn('[NiceEffects] liquidFill requires Matter.js'); return null; }

    ensureGoo();
    prep(container);

    var fx = document.createElement('div');
    fx.className = 'nice-liquid-fx';
    var canvas = document.createElement('canvas');
    canvas.className = 'nice-liquid-canvas';
    fx.appendChild(canvas);
    container.insertBefore(fx, container.firstChild);
    var ctx = canvas.getContext('2d');

    var engine = null, particles = [], W = 0, H = 0, running = false, raf = null;

    function build() {
      W = container.clientWidth; H = container.clientHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      engine = M.Engine.create();
      engine.gravity.y = 1;
      var wt = 60; // thick walls so fast particles can't tunnel out
      M.World.add(engine.world, [
        M.Bodies.rectangle(W / 2, H + wt / 2, W + wt * 2, wt, { isStatic: true }),
        M.Bodies.rectangle(-wt / 2, H / 2, wt, H * 4, { isStatic: true }),
        M.Bodies.rectangle(W + wt / 2, H / 2, wt, H * 4, { isStatic: true }),
        M.Bodies.rectangle(W / 2, -H * 1.5, W + wt * 2, wt, { isStatic: true })
      ]);

      var count = opts.count || Math.max(110, Math.round(W * 0.6));
      particles = [];
      for (var i = 0; i < count; i++) {
        var rad = 1.75 + Math.random() * 0.75;
        particles.push(M.Bodies.circle(
          20 + Math.random() * (W - 40),
          H - 10 - Math.random() * 70,
          rad,
          { restitution: 0.4, friction: 0.02, frictionAir: 0.008, density: 0.001 }
        ));
      }
      M.World.add(engine.world, particles);
    }

    function splash() {
      for (var i = 0; i < particles.length; i++) {
        M.Body.setVelocity(particles[i], { x: (Math.random() - 0.5) * 11, y: -6 - Math.random() * 9 });
      }
    }

    function loop() {
      M.Engine.update(engine, 1000 / 60);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = color;
      var moving = false;
      for (var i = 0; i < particles.length; i++) {
        var b = particles[i];
        ctx.beginPath();
        ctx.arc(b.position.x, b.position.y, b.circleRadius, 0, Math.PI * 2);
        ctx.fill();
        if (Math.abs(b.velocity.x) + Math.abs(b.velocity.y) > 0.12) moving = true;
      }
      raf = (running || moving) ? requestAnimationFrame(loop) : null;
    }

    function steer(e) {
      if (!engine) return;
      var r = container.getBoundingClientRect();
      engine.gravity.x = ((e.clientX - r.left) / r.width - 0.5) * 1.6;
    }
    function enter(e) {
      if (!engine) build();
      running = true;
      fx.style.opacity = opacity;
      steer(e);
      splash();
      if (!raf) raf = requestAnimationFrame(loop);
    }
    function leave() {
      running = false;
      fx.style.opacity = 0;
      if (engine) engine.gravity.x = 0;
    }

    container.addEventListener('mouseenter', enter);
    container.addEventListener('mousemove', steer);
    container.addEventListener('mouseleave', leave);

    var rt = null;
    function onResize() {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (!engine) return;
        M.World.clear(engine.world, false);
        M.Engine.clear(engine);
        engine = null;
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        ctx.clearRect(0, 0, W, H);
      }, 200);
    }
    global.addEventListener('resize', onResize);

    return {
      destroy: function () {
        container.removeEventListener('mouseenter', enter);
        container.removeEventListener('mousemove', steer);
        container.removeEventListener('mouseleave', leave);
        global.removeEventListener('resize', onResize);
        if (raf) cancelAnimationFrame(raf);
        fx.remove();
      }
    };
  }

  /* ---------- lightning (plasma ball) ---------- */

  function lightning(container, opts) {
    opts = opts || {};
    var baseRgb = hexToRgb(opts.color || '#B98FFF');
    var glowRgb = hexToRgb(opts.glow || '#6100FF');
    var brightRgb = lighten(baseRgb, 0.55);
    var opacity = opts.opacity != null ? opts.opacity : 0.5;
    var moteCount = opts.motes != null ? opts.motes : 54;
    var followPointer = opts.followPointer !== false;

    prep(container);

    var plasma = document.createElement('canvas');
    plasma.className = 'nice-plasma-canvas';
    plasma.style.opacity = opacity;
    container.insertBefore(plasma, container.firstChild);
    var ctx = plasma.getContext('2d');

    var moteCanvas = null, mctx = null, motes = [];
    if (moteCount > 0) {
      moteCanvas = document.createElement('canvas');
      moteCanvas.className = 'nice-motes-canvas';
      container.insertBefore(moteCanvas, plasma.nextSibling);
      mctx = moteCanvas.getContext('2d');
    }

    var W = 0, H = 0, cx = 0, cy = 0;
    function resize() {
      W = container.clientWidth; H = container.clientHeight;
      cx = W / 2; cy = H / 2;
      [plasma, moteCanvas].forEach(function (c) {
        if (!c) return;
        c.width = W * DPR; c.height = H * DPR;
        c.style.width = W + 'px'; c.style.height = H + 'px';
        c.getContext('2d').setTransform(DPR, 0, 0, DPR, 0, 0);
      });
    }
    resize();
    global.addEventListener('resize', resize);

    var COUNT = 7, tendrils = [];
    for (var i = 0; i < COUNT; i++) {
      tendrils.push({
        angle: (i / COUNT) * Math.PI * 2,
        angleV: (Math.random() - 0.5) * 0.012,
        reach: 0.55 + Math.random() * 0.4,
        tx: cx, ty: cy
      });
    }
    for (var m = 0; m < moteCount; m++) {
      motes.push({
        d: Math.random(),
        speed: (Math.random() < 0.5 ? 1 : -1) * (0.02 + Math.random() * 0.03),
        inset: 4 + Math.random() * 26,
        osc: 4 + Math.random() * 10,
        oscSpeed: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        r: 0.5 + Math.random() * 1.0,
        tw: 0.3 + Math.random() * 0.7
      });
    }

    var pointer = { x: 0, y: 0, active: false };
    function onMove(e) {
      var r = container.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    }
    function onLeave() { pointer.active = false; }
    if (followPointer) {
      container.addEventListener('mousemove', onMove);
      container.addEventListener('mouseleave', onLeave);
    }

    function bolt(x1, y1, x2, y2, disp) {
      var pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }], d = disp;
      for (var it = 0; it < 5; it++) {
        var np = [];
        for (var i = 0; i < pts.length - 1; i++) {
          var a = pts[i], b = pts[i + 1];
          np.push(a);
          var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          var nx = -(b.y - a.y), ny = (b.x - a.x);
          var len = Math.hypot(nx, ny) || 1;
          var off = (Math.random() - 0.5) * d;
          np.push({ x: mx + nx / len * off, y: my + ny / len * off });
        }
        np.push(pts[pts.length - 1]);
        pts = np; d *= 0.5;
      }
      return pts;
    }
    function stroke(pts, width, style, glow, blur) {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = style; ctx.lineWidth = width;
      ctx.shadowColor = glow; ctx.shadowBlur = blur;
      ctx.stroke();
    }
    function edgePoint(d, inset) {
      var w = Math.max(1, W - 2 * inset), h = Math.max(1, H - 2 * inset);
      var per = 2 * (w + h), s = (((d % 1) + 1) % 1) * per;
      if (s < w) return { x: inset + s, y: inset };
      s -= w; if (s < h) return { x: inset + w, y: inset + s };
      s -= h; if (s < w) return { x: inset + w - s, y: inset + h };
      s -= w; return { x: inset, y: inset + h - s };
    }

    var t = 0, raf = null, visible = false;
    function frame() {
      t += 0.016;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var rx = W * 0.46, ry = H * 0.46;

      for (var idx = 0; idx < tendrils.length; idx++) {
        var td = tendrils[idx];
        td.angle += td.angleV + Math.sin(t * 0.7 + idx) * 0.004;
        var pulse = td.reach + Math.sin(t * 1.3 + idx * 1.7) * 0.09;
        var baseX = cx + Math.cos(td.angle) * rx * pulse;
        var baseY = cy + Math.sin(td.angle) * ry * pulse;
        if (pointer.active) {
          var pull = idx < 2 ? 0.72 : 0.14;
          baseX += (pointer.x - baseX) * pull;
          baseY += (pointer.y - baseY) * pull;
        }
        td.tx += (baseX - td.tx) * 0.12;
        td.ty += (baseY - td.ty) * 0.12;
        var dist = Math.hypot(td.tx - cx, td.ty - cy);
        var pts = bolt(cx, cy, td.tx, td.ty, Math.max(18, dist * 0.32));
        stroke(pts, 3.4, rgba(baseRgb, 0.42), rgba(glowRgb, 0.9), 14);
        stroke(pts, 1.2, rgba(brightRgb, 0.75 + Math.random() * 0.25), rgba(baseRgb, 0.95), 8);
      }

      ctx.shadowBlur = 0;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 55);
      g.addColorStop(0, rgba(lighten(baseRgb, 0.7), 0.9));
      g.addColorStop(0.35, rgba(baseRgb, 0.5));
      g.addColorStop(1, rgba(glowRgb, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, 55, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      if (mctx) {
        mctx.clearRect(0, 0, W, H);
        mctx.globalCompositeOperation = 'lighter';
        for (var k = 0; k < motes.length; k++) {
          var mo = motes[k];
          var inset = mo.inset + Math.sin(t * mo.oscSpeed + mo.phase) * mo.osc;
          var p = edgePoint(mo.d + t * mo.speed, inset);
          var twinkle = mo.tw * (0.55 + 0.45 * Math.sin(t * 2.1 + mo.phase * 2));
          mctx.beginPath();
          mctx.arc(p.x, p.y, mo.r, 0, Math.PI * 2);
          mctx.fillStyle = rgba(brightRgb, twinkle);
          mctx.shadowColor = rgba(baseRgb, 0.9);
          mctx.shadowBlur = 4;
          mctx.fill();
        }
        mctx.globalCompositeOperation = 'source-over';
      }

      raf = visible ? requestAnimationFrame(frame) : null;
    }

    function start() { visible = true; if (!raf) raf = requestAnimationFrame(frame); }
    function stop() { visible = false; }
    var io = onScreen(container, start, stop);

    return {
      destroy: function () {
        stop();
        if (raf) cancelAnimationFrame(raf);
        io.disconnect();
        global.removeEventListener('resize', resize);
        if (followPointer) {
          container.removeEventListener('mousemove', onMove);
          container.removeEventListener('mouseleave', onLeave);
        }
        plasma.remove();
        if (moteCanvas) moteCanvas.remove();
      }
    };
  }

  /* ---------- page transitions ---------- */
  // Fade the page out before navigating to another internal .html page.
  // Pairs with the `nice-page-in` load animation and `.nice-leaving` in nice-effects.css.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;         // in-page anchors
    if (a.target && a.target !== '_self') return;          // new tab / _blank
    if (!/\.html($|[?#])/.test(href)) return;              // only internal page navigations
    e.preventDefault();
    document.body.classList.add('nice-leaving');
    setTimeout(function () { global.location.href = href; }, 200);
  });
  // Clear the fade if the page is restored from the back/forward cache.
  global.addEventListener('pageshow', function () {
    if (document.body) document.body.classList.remove('nice-leaving');
  });

  /* ---------- nav + doc rail: shared "ready" bootstrap ---------- */
  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  // theme.css sets `body { overflow-x: hidden }`, which per spec forces
  // overflow-y to compute as `auto` too - so on this site `body`, not the
  // viewport, is the actual scroll container. Read whichever one moved.
  function currentScrollY() {
    return document.body.scrollTop || document.documentElement.scrollTop || global.scrollY || 0;
  }

  /* ---------- doc rail (left nav for documentation pages) ---------- */
  // Every page except the homepage gets a floating left rail linking to
  // every documentation page, with the current page marked active. A page
  // can list its own in-page sections via `groups` - those only render
  // (as an indented sub-list, jumping to `#id` on click) while you're
  // actually on that page.
  var SKILL_ITEMS = [
    { id: 'skill-a11y-triage', label: 'A11y Triage' },
    { id: 'skill-manual-fixes-checklist', label: 'Manual Fixes Checklist' },
    { id: 'skill-lyra-visual-patterns', label: 'Lyra Visual Patterns' },
    { id: 'skill-figma-element-css', label: 'Figma Element CSS' },
    { id: 'skill-browser-element-specs', label: 'Browser Element Specs' },
    { id: 'skill-figma-chrome-parity', label: 'Figma-Chrome Parity' },
    { id: 'skill-artboard-to-page', label: 'Artboard to Page' },
    { id: 'skill-dark-mode-parity', label: 'Dark Mode Parity' },
    { id: 'skill-token-candidates', label: 'Token Candidates' },
    { id: 'skill-ux-eval', label: 'Ten-Question UX Eval' },
    { id: 'skill-north-star-fox', label: 'North Star Fox' },
    { id: 'skill-nice-product-knowledge', label: 'NiCE Product Knowledge' }
  ];
  var NATIVE_SKILL_ITEMS = [
    { id: 'skill-a11y-triage', label: "Accessibility triage" },
    { id: 'skill-manual-fixes-checklist', label: "Manual-fixes checklist" },
    { id: 'skill-lyra-visual-patterns', label: "Lyra visual patterns" },
    { id: 'skill-figma-element-css', label: "Figma element \u2192 CSS" },
    { id: 'skill-browser-element-specs', label: "Browser element \u2192 spec sheet" },
    { id: 'skill-figma-chrome-parity', label: "Figma \u2194 Chrome parity" },
    { id: 'skill-artboard-to-page', label: "Artboard \u2192 live page" },
    { id: 'skill-dark-mode-parity', label: "Dark-mode parity" },
    { id: 'skill-token-candidates', label: "Token candidates" },
    { id: 'skill-nice-product-knowledge', label: "NiCE product knowledge" },
    { id: 'skill-team-strengths', label: "Team strengths" },
    { id: 'skill-prompt-guru', label: "Prompt guru" },
    { id: 'skill-ui-bug-hunter', label: "UI bug hunter" },
    { id: 'skill-lyra-prototyping', label: "Lyra UI prototyping" },
    { id: 'skill-sol-ui-prototyping', label: "SOL UI prototyping" },
    { id: 'skill-claude-design-prompt', label: "Claude Design prompt from audit" },
    { id: 'skill-design-system-agent', label: "Design system agent" },
    { id: 'skill-persona-maya-chen', label: "Maya Chen \u2014 New agent" },
    { id: 'skill-persona-jordan-reyes', label: "Jordan Reyes \u2014 Supervisor" },
    { id: 'skill-persona-patricia-odom', label: "Patricia Odom \u2014 Executive" },
    { id: 'skill-persona-sam-whitfield', label: "Sam Whitfield \u2014 Coach" }
  ];
  var MCP_ITEMS = [
    { id: 'mcp-connect', label: 'Connect & Diagnose' },
    { id: 'mcp-scope', label: 'Choose What to Work On' },
    { id: 'mcp-measure', label: 'Score & Measure' },
    { id: 'mcp-fix-bulk', label: 'Fix Everything at Once' },
    { id: 'mcp-fix-one', label: 'Fix One Thing at a Time' },
    { id: 'mcp-undo', label: 'Undo & History' },
    { id: 'mcp-restyle', label: 'Restyle the Live Page' },
    { id: 'mcp-handoff', label: 'Spec Mode' },
    { id: 'mcp-decide', label: 'Decide & Review' },
    { id: 'mcp-maintain', label: 'Keep the Server Current' },
    { id: 'mcp-escape', label: 'Escape Hatch' }
  ];

  var DOC_PAGES = [
    {
      href: 'lynn.html', label: 'Lynn',
      // Tokens and Magic Effects used to be their own static groups here,
      // duplicating (with the same values) what the lynn-ui playground below
      // now shows live and interactively. lynn.html is a real lynn-ui page
      // now (not a page embedding one), so its own mount script appends the
      // playground's `RAIL_GROUPS` (Overview, Tokens, every component
      // category) straight onto this one group at runtime instead of a
      // second group listed here - see lynn.html's own script for why.
      groups: [
        { label: 'Compare', items: [
          { id: 'lynn-compare', label: 'SOL vs. Lyra vs. Lynn' }
        ] }
      ]
    },
    {
      href: 'agentic.html', label: 'Agentic',
      groups: [
        { label: 'Overview', items: [
          { id: 'ag-position', label: 'Positioning' },
          { id: 'ag-foundations', label: 'Foundations' }
        ] },
        { label: 'Foundations', items: [
          { id: 'ag-color', label: 'Color' },
          { id: 'ag-ai', label: 'AI layer and gradient' },
          { id: 'ag-type', label: 'Type' },
          { id: 'ag-shape', label: 'Radius, spacing, elevation' },
          { id: 'ag-motion', label: 'Motion' }
        ] },
        { label: 'Components', items: [
          { id: 'ag-shell', label: 'Shell' },
          { id: 'ag-ai-surfaces', label: 'AI surfaces' },
          { id: 'ag-conversation', label: 'Conversation' },
          { id: 'ag-data', label: 'Data views' },
          { id: 'ag-motion-state', label: 'Motion and state' }
        ] },
        { label: 'Use it', items: [
          { id: 'ag-prompt', label: 'Copy this prompt' },
          { id: 'ag-gaps', label: 'Not designed yet' }
        ] }
      ]
    },
    {
      href: 'install-guide.html', label: 'Install Guide',
      groups: [
        { label: 'Steps', items: [
          { id: 'step-chrome', label: 'Install the Chrome Extension' },
          { id: 'step-claude', label: 'Connect Claude Desktop' },
          { id: 'step-verify', label: 'Verify Everything Is Working' }
        ] },
        { label: 'Figma', items: [
          { id: 'step-figma', label: 'Install the Figma Plugin' },
          { id: 'step-fig-export', label: 'Work without a plugin' }
        ] }
      ]
    },
    {
      href: 'update-guide.html', label: 'Update Guide',
      groups: [
        { label: 'Update steps', items: [
          { id: 'update-claude', label: 'Run the update command in Claude' },
          { id: 'update-connector', label: 'Reinstall the Claude connector' }
        ] }
      ]
    },
    {
      href: 'troubleshooting.html', label: 'Troubleshooting',
      groups: []
    },
    {
      href: 'claude-skills.html', label: 'Native Tools & Skills',
      groups: [
        { label: 'Native skills', items: [{ id: 'skills', label: 'All skills' }].concat(NATIVE_SKILL_ITEMS) },
        { label: 'Native tools', items: [{ id: 'mcp', label: 'All tools' }] },
        { label: 'Tips', items: [{ id: 'tips', label: 'Before you run a skill' }] }
      ]
    },
    {
      href: 'the-suite.html', label: 'The Suite',
      groups: [
        { label: 'Tools', items: [
          { id: 'tool-audit', label: 'Frontend Audit' },
          { id: 'tool-editor', label: 'Frontend Editor' },
          { id: 'tool-handoff', label: 'Spec Mode' },
          { id: 'tool-designSystem', label: 'Design System' }
        ] }
      ]
    },
    {
      href: 'use-cases.html', label: 'Use Cases',
      groups: [
        { label: 'Categories', items: [
          { id: 'start-here', label: 'Three Prompts to Try' },
          { id: 'cat-auditing', label: 'Auditing' },
          { id: 'cat-converting', label: 'Converting' },
          { id: 'cat-handoff', label: 'Design-to-Code Handoff' },
          { id: 'cat-parity', label: 'Figma vs. Live Page Parity' },
          { id: 'cat-qa', label: 'Page Polish and QA' },
          { id: 'cat-ideas', label: 'Idea to Prototype' },
          { id: 'cat-team', label: 'Teams and Leadership' },
          { id: 'how-it-fits', label: 'How It Fits' },
          { id: 'table-reference', label: 'Quick Reference Table' }
        ] }
      ]
    },
    {
      href: 'scoring.html', label: 'Scoring',
      groups: [
        { label: 'Sections', items: [
          { id: 'scores', label: 'Four Independent Scores' },
          { id: 'calculation', label: 'How the Number Is Calculated' },
          { id: 'categories', label: 'The Five Compliance Categories' },
          { id: 'a11y-scores', label: 'The Two Accessibility Scores' },
          { id: 'reading-dashboard', label: 'Reading the Compliance Dashboard' },
          { id: 'what-counts', label: 'What Counts as a Fix' },
          { id: 'snoozed', label: 'Snoozed Items and Score Calculation' },
          { id: 'tips', label: 'Getting the Most from Scores' }
        ] }
      ]
    },
    { href: 'roadmap.html', label: 'Roadmap' },
    {
      href: 'release-notes.html', label: 'Release Notes',
      groups: [
        { label: 'Versions', items: [
          { id: 'release-v11-2', label: 'v11.2 - August 2026' },
          { id: 'release-v11-1', label: 'v11.1 - August 2026' },
          { id: 'release-v10', label: 'v10 - June 2026' },
          { id: 'release-v9', label: 'v9 - May 2026' },
          { id: 'release-v8', label: 'v8 - April 2026' }
        ] }
      ]
    },
    {
      href: 'faq.html', label: 'FAQ',
      groups: [
        { label: 'Questions', items: [
          { id: 'faq-design-system', label: 'How the tools understand the design system' },
          { id: 'faq-generate', label: 'Can it build coded prototypes?' },
          { id: 'faq-supercharge', label: 'What is Supercharge?' },
          { id: 'faq-sol-lyra', label: 'SOL vs. Lyra conversion' },
          { id: 'faq-mcp-required', label: 'Is the MCP server required?' },
          { id: 'faq-disagree-fix', label: 'Disagreeing with a suggested fix' },
          { id: 'faq-update', label: 'Checking for updates' },
          { id: 'faq-any-figma-file', label: 'Does it work on any Figma file?' }
        ] }
      ]
    },
    {
      href: 'marketplace.html', label: 'Marketplace',
      groups: [
        { label: 'Overview', items: [
          { id: 'about', label: 'What it is' }
        ] },
        { label: 'Available Skills', items: [
          { id: 'current', label: 'In the Marketplace today' },
          { id: 'mk-ux-eval', label: 'ux-eval' },
          { id: 'mk-north-star-fox', label: 'north-star-fox' },
          { id: 'mk-eac-framework-guide', label: 'eac-framework-guide' },
          { id: 'mk-ux-research-planning', label: 'ux-research-planning' },
          { id: 'mk-ux-research-synthesis', label: 'ux-research-synthesis' },
          { id: 'mk-ux-research-readouts', label: 'ux-research-readouts' },
          { id: 'mk-emotional-intelligence', label: 'emotional-intelligence' },
          { id: 'mk-meeting-distiller', label: 'meeting-distiller' },
          { id: 'mk-fast-research-pack', label: 'fast-research-pack' },
          { id: 'mk-proposal-generator', label: 'proposal-generator' },
          { id: 'mk-wireframe-generator', label: 'wireframe-generator' },
          { id: 'mk-figma-push', label: 'figma-push' },
          { id: 'mk-design-ops', label: 'design-ops' },
          { id: 'mk-design-research', label: 'design-research' },
          { id: 'mk-ux-strategy', label: 'ux-strategy' },
          { id: 'mk-product-thinking-partner', label: 'product-thinking-partner' },
          { id: 'mk-prism', label: 'prism' },
          { id: 'mk-figma-a11y-instructions', label: 'figma-a11y-instructions' },
          { id: 'mk-hero-flows-research-os', label: 'hero-flows-research-os' },
          { id: 'mk-nice-present', label: 'nice-present' },
          { id: 'mk-pm-brain', label: 'pm-brain' },
          { id: 'mk-lyra-ui-prototyping', label: 'lyra-ui-prototyping' }
        ] },
        { label: 'Contributing', items: [
          { id: 'submit', label: 'How to submit a skill' }
        ] }
      ]
    },
    {
      href: 'tools.html', label: 'Tools',
      groups: [
        { label: 'Suite Tools', items: [
          { id: 'suite', label: 'All Suite Tools' },
          { id: 'suite-audit', label: 'Frontend Audit' },
          { id: 'suite-editor', label: 'Frontend Editor' },
          { id: 'suite-handoff', label: 'Spec Mode' },
          { id: 'suite-designSystem', label: 'Design System' }
        ] },
        { label: 'MCP Tools', items: [{ id: 'mcp', label: 'All MCP Tools' }].concat(MCP_ITEMS) },
        { label: 'Claude Skills', items: [{ id: 'skills', label: 'All Skills' }].concat(SKILL_ITEMS) }
      ]
    },
    {
      // Public, ungated page - `standalone: true` keeps this entry out of
      // the cross-page switcher/search (see buildDocRail) so its rail can
      // never surface a link into the access-code-protected site. It still
      // gets the same doc-rail component, scoped to its own sections.
      href: 'wings-2026.html', label: 'NiCE Wings 2026', standalone: true,
      groups: [
        { label: 'Overview', items: [
          { id: 'decisions', label: 'Two Decisions' }
        ] },
        { label: 'Claude Design + Claude Code', items: [
          { id: 'part-1', label: '1. Start in Claude Design' },
          { id: 'part-2', label: '2. Make a Product Change' },
          { id: 'part-3', label: '3. Compare Your Solution' },
          { id: 'part-4', label: '4. Create a Tweak' },
          { id: 'part-5', label: '5. Collaborate' },
          { id: 'part-6', label: '6. New Questions' },
          { id: 'part-7', label: '7. Move to Implementation' },
          { id: 'part-8', label: '8. Explore the Implementation' },
          { id: 'next', label: 'What Happens Next' }
        ] },
        { label: 'Reach Out', items: [
          { id: 'contacts', label: 'Reach Out' }
        ] },
        { label: 'About', items: [
          { id: 'about', label: 'About This Page' }
        ] }
      ]
    }
  ];

  // Homepage, dashboard, and roadmap don't get the doc rail at all.
  var DOC_RAIL_SKIP = {
    '': true, 'index.html': true, 'dashboard.html': true, 'roadmap.html': true
  };

  function buildDocRail() {
    var path = global.location.pathname.split('/').pop() || 'index.html';
    if (DOC_RAIL_SKIP[path]) return null;

    // Pages migrated to lynn-ui render their whole chrome - nav, footer,
    // access gate and (where they have one) the doc rail - from a single
    // React root mounted on #lynn-app-root. Building a second, vanilla rail
    // there would stack one fixed 220px panel exactly on top of the other,
    // so the presence of that element is the opt-out. Everything else in
    // this file (liquid fill, lightning, flip reveal, anchor warmth on a
    // vanilla rail) still runs on those pages.
    if (document.getElementById('lynn-app-root')) return null;

    // Same opt-out for pages that mount lynn-ui's DocRail into its own
    // `*-docrail-root` host (lynn.html, agentic.html). Without this the
    // vanilla rail's hard-coded dark panel (theme.css `.doc-rail`) sat on top
    // of the themed one and ignored the light theme.
    if (document.querySelector('[id$="-docrail-root"]')) return null;

    var current = null;
    for (var i = 0; i < DOC_PAGES.length; i++) {
      if (DOC_PAGES[i].href === path) { current = DOC_PAGES[i]; break; }
    }
    var standalone = !!(current && current.standalone);

    var rail = document.createElement('nav');
    rail.className = 'doc-rail';
    rail.setAttribute('aria-label', standalone ? 'Page navigation' : 'Documentation pages');

    var html =
      '<div class="doc-rail-header">' +
        '<div class="doc-rail-label">' + (standalone ? 'On This Page' : 'Documentation') + '</div>' +
        '<button type="button" class="doc-rail-collapse" aria-label="Collapse navigation menu">&#8249;</button>' +
      '</div>';

    // Standalone pages (currently just the public wings-2026.html) skip the
    // page switcher and search entirely - they only ever list their own
    // on-page sections, so this rail can't leak a link into the
    // access-code-protected site. Every other page keeps the full
    // cross-page switcher + search, unchanged.
    if (!standalone) {
      html += '<div class="doc-rail-search-wrap">' +
          '<input type="text" class="doc-rail-search" placeholder="Search pages… (' + (/Mac|iPod|iPhone|iPad/.test(global.navigator.platform) ? '⌘' : 'Ctrl') + 'K)" aria-label="Search documentation pages" />' +
        '</div>';
    }

    html += '<div class="doc-rail-links">';
    if (standalone) {
      (current.groups || []).forEach(function (group) {
        html += '<div class="doc-rail-group-label">' + group.label + '</div>';
        group.items.forEach(function (item) {
          html += '<a class="doc-rail-sublink" href="#' + item.id + '" data-label="' + item.label.toLowerCase() + '">' + item.label + '</a>';
        });
      });
    } else {
      DOC_PAGES.forEach(function (p) {
        var isCurrent = p.href === path;
        var active = isCurrent ? ' active' : '';
        html += '<a class="doc-rail-link' + active + '" href="./' + p.href + '" data-label="' + p.label.toLowerCase() + '">' + p.label + '</a>';
        // Sub-items only render for the page you're actually on.
        if (isCurrent && p.groups) {
          p.groups.forEach(function (group) {
            html += '<div class="doc-rail-group-label">' + group.label + '</div>';
            group.items.forEach(function (item) {
              html += '<a class="doc-rail-sublink" href="#' + item.id + '" data-label="' + item.label.toLowerCase() + '">' + item.label + '</a>';
            });
          });
        }
      });
    }
    html += '</div><div class="doc-rail-empty" hidden>No matching pages</div>';
    rail.innerHTML = html;

    var expandTab = document.createElement('button');
    expandTab.type = 'button';
    expandTab.className = 'doc-rail-expand';
    expandTab.setAttribute('aria-label', 'Expand documentation menu');
    expandTab.innerHTML = '&#8250;';

    var nav = document.getElementById('site-nav');
    if (nav && nav.nextSibling) {
      nav.parentNode.insertBefore(rail, nav.nextSibling);
      nav.parentNode.insertBefore(expandTab, rail.nextSibling);
    } else {
      document.body.appendChild(rail);
      document.body.appendChild(expandTab);
    }

    // If a sub-item points at a closed <details> (e.g. an FAQ question),
    // open it so the content is actually visible once we jump there.
    rail.querySelectorAll('.doc-rail-sublink').forEach(function (link) {
      link.addEventListener('click', function () {
        var target = document.getElementById(link.getAttribute('href').slice(1));
        if (target && target.tagName === 'DETAILS') target.open = true;
      });
    });

    var input = rail.querySelector('.doc-rail-search');
    var empty = rail.querySelector('.doc-rail-empty');
    if (input) {
      var links = rail.querySelectorAll('.doc-rail-link');
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        var anyVisible = false;
        links.forEach(function (link) {
          var match = !q || link.dataset.label.indexOf(q) !== -1;
          link.hidden = !match;
          if (match) anyVisible = true;
        });
        empty.hidden = anyVisible;
      });
    }

    // Collapsed state persists across pages via localStorage.
    var COLLAPSE_KEY = 'nice-doc-rail-collapsed';
    var collapseBtn = rail.querySelector('.doc-rail-collapse');

    function setCollapsed(collapsed) {
      rail.classList.toggle('doc-rail-collapsed', collapsed);
      expandTab.classList.toggle('visible', collapsed);
      try { global.localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'); } catch (e) {}
    }

    collapseBtn.addEventListener('click', function () { setCollapsed(true); });
    expandTab.addEventListener('click', function () { setCollapsed(false); });

    var storedCollapsed = false;
    try { storedCollapsed = global.localStorage.getItem(COLLAPSE_KEY) === '1'; } catch (e) {}
    setCollapsed(storedCollapsed);

    // Cmd+K (Mac) / Ctrl+K (Windows) opens the rail if collapsed and
    // focuses the search box (pages with no search box just expand).
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'k' && e.key !== 'K') return;
      if (!(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setCollapsed(false);
      if (input) {
        input.focus();
        input.select();
      }
    });

    initAnchorWarmth(rail);

    return rail;
  }

  // As you scroll, each sub-item "warms up" toward the section it's
  // nearest to (a continuous 0-1 glow via --warmth), rather than a single
  // hard on/off active state.
  function initAnchorWarmth(rail) {
    var subs = Array.prototype.slice.call(rail.querySelectorAll('.doc-rail-sublink'))
      .map(function (link) {
        var target = document.getElementById(link.getAttribute('href').slice(1));
        return target ? { link: link, target: target } : null;
      })
      .filter(Boolean);
    if (!subs.length) return;

    var ticking = false;
    var REFERENCE = 0.3; // 30% down the viewport = "current" reading line
    var SPREAD = 0.55;   // fraction of viewport height over which warmth fades to 0

    function update() {
      var refY = global.innerHeight * REFERENCE;
      var maxDist = global.innerHeight * SPREAD;
      subs.forEach(function (s) {
        var rect = s.target.getBoundingClientRect();
        var dist = Math.abs(rect.top - refY);
        var warmth = Math.max(0, 1 - dist / maxDist);
        s.link.style.setProperty('--warmth', warmth.toFixed(3));
      });
      ticking = false;
    }

    function schedule() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    global.addEventListener('scroll', schedule, { passive: true, capture: true });
    global.addEventListener('resize', schedule, { passive: true });
    update();
  }

  /* ---------- auto-hide nav on scroll ---------- */
  // Nav slides away on scroll-down and reappears on scroll-up. Pages with a
  // hero (index.html) additionally toggle `.nav-pre-hero` before this ever
  // kicks in. The doc rail is a deliberate open/close drawer (see
  // buildDocRail) so it's excluded from this ambient behavior.
  function initScrollHide() {
    var nav = document.getElementById('site-nav');
    if (!nav) return;
    var lastY = currentScrollY();
    var ticking = false;

    function onScroll() {
      var y = currentScrollY();
      var hide = y > lastY && y > 80;
      nav.classList.toggle('nav-scroll-hidden', hide);
      lastY = y;
      ticking = false;
    }

    function schedule() {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    }

    global.addEventListener('scroll', schedule, { passive: true, capture: true });
    document.addEventListener('scroll', schedule, { passive: true, capture: true });
  }

  /* ---------- flip-grid image reveal (site-wide, zero markup) ---------- */
  /*
   * Every real picture on the site reveals itself the first time it scrolls
   * into view: a small grid of tiles, each holding its own slice of the
   * image, flips in from edge-on (rotateY 90deg -> 0) with a per-tile delay
   * keyed to row + column, so the reveal reads as one diagonal wave rather
   * than every tile moving together.
   *
   * Two deliberate implementation choices:
   *
   *   1. The overlay is built as a `position: fixed` layer appended to
   *      `<body>`, never as a wrapper around the <img>. Some of this site's
   *      images are rendered by React (the homepage carousel), and inserting
   *      a wrapper between a React-owned node and its React-owned parent is
   *      exactly what makes React's later `removeChild` throw. This touches
   *      nothing but the image's own inline `opacity`, which it restores.
   *   2. Because it is `fixed`, one shared rAF loop re-syncs every live
   *      overlay to its image's current rect - so the tiles stay glued to
   *      the picture even if the page is scrolling (or a carousel track is
   *      sliding) while they animate.
   *
   * The overlay is `pointer-events: none` throughout and is removed from the
   * DOM when the animation ends, so nothing is left behind to swallow a
   * click on the image.
   */
  var FLIP_DURATION = 420;   // ms, one tile's flip
  var FLIP_STAGGER = 50;     // ms per (row + column) step
  var FLIP_MIN_W = 100;      // px: narrower than this is an icon, not a picture
  var FLIP_MIN_H = 48;       // px: shorter than this is a logo or a badge
  var FLIP_Z = 50;           // under the nav (100) and the doc rail (90)

  function ensureFlipStyles() {
    if (document.getElementById('nice-flip-styles')) return;
    var style = document.createElement('style');
    style.id = 'nice-flip-styles';
    style.textContent =
      '@keyframes nice-flip-in{' +
        'from{transform:perspective(760px) rotateY(90deg);opacity:0}' +
        '55%{opacity:1}' +
        'to{transform:perspective(760px) rotateY(0deg);opacity:1}' +
      '}' +
      '.nice-flip-grid{position:fixed;pointer-events:none;overflow:hidden;' +
        'z-index:' + FLIP_Z + ';contain:strict}' +
      '.nice-flip-tile{position:absolute;pointer-events:none;' +
        'background-repeat:no-repeat;backface-visibility:hidden;' +
        'transform-origin:50% 50%;' +
        'animation:nice-flip-in ' + FLIP_DURATION + 'ms cubic-bezier(0.23,1,0.32,1) both}';
    document.head.appendChild(style);
  }

  // One loop for every overlay currently on screen; it stops itself the
  // moment the last one is removed.
  var flipLive = [];
  var flipRaf = 0;

  function flipSync() {
    flipRaf = 0;
    for (var i = 0; i < flipLive.length; i++) {
      var entry = flipLive[i];
      var r = entry.img.getBoundingClientRect();
      entry.wrap.style.left = r.left + 'px';
      entry.wrap.style.top = r.top + 'px';
    }
    if (flipLive.length) flipRaf = requestAnimationFrame(flipSync);
  }

  function flipStart(entry) {
    flipLive.push(entry);
    if (!flipRaf) flipRaf = requestAnimationFrame(flipSync);
  }

  function flipStop(entry) {
    var at = flipLive.indexOf(entry);
    if (at !== -1) flipLive.splice(at, 1);
    if (!flipLive.length && flipRaf) {
      cancelAnimationFrame(flipRaf);
      flipRaf = 0;
    }
  }

  // 12-16 tiles, shaped to the picture: a wide banner gets a long shallow
  // grid, a portrait shot a tall narrow one. Tile count stays low on purpose
  // - the wave reads from the stagger, not from the number of cells.
  function flipGridFor(aspect) {
    if (aspect >= 2.2) return { cols: 6, rows: 2 };
    if (aspect >= 1.2) return { cols: 5, rows: 3 };
    if (aspect >= 0.8) return { cols: 4, rows: 4 };
    return { cols: 3, rows: 5 };
  }

  // Where the bitmap actually lands inside the element's box, so each tile
  // can carry the correct slice. `background-size: cover` would size to the
  // *tile*, not to the picture, so the object-fit math is done here once.
  function flipPaintedBox(img, w, h) {
    var nw = img.naturalWidth || w;
    var nh = img.naturalHeight || h;
    var fit = 'fill';
    try { fit = getComputedStyle(img).objectFit || 'fill'; } catch (e) {}
    if (fit !== 'cover' && fit !== 'contain') return { w: w, h: h, x: 0, y: 0 };
    var scale = fit === 'cover'
      ? Math.max(w / nw, h / nh)
      : Math.min(w / nw, h / nh);
    var pw = nw * scale;
    var ph = nh * scale;
    return { w: pw, h: ph, x: (w - pw) / 2, y: (h - ph) / 2 };
  }

  function flipReveal(img) {
    var rect = img.getBoundingClientRect();
    // Logos, inline icons and anything not laid out get no treatment at all.
    if (rect.width < FLIP_MIN_W || rect.height < FLIP_MIN_H) return;

    var src = img.currentSrc || img.src;
    if (!src) return;

    var grid = flipGridFor(rect.width / rect.height);
    var paint = flipPaintedBox(img, rect.width, rect.height);
    var tileW = rect.width / grid.cols;
    var tileH = rect.height / grid.rows;

    var wrap = document.createElement('div');
    wrap.className = 'nice-flip-grid';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.left = rect.left + 'px';
    wrap.style.top = rect.top + 'px';
    wrap.style.width = rect.width + 'px';
    wrap.style.height = rect.height + 'px';
    // A rounded picture's tiles must not spill square corners.
    try { wrap.style.borderRadius = getComputedStyle(img).borderRadius; } catch (e) {}

    var last = 0;
    for (var r = 0; r < grid.rows; r++) {
      for (var c = 0; c < grid.cols; c++) {
        var x = c * tileW;
        var y = r * tileH;
        var delay = (r + c) * FLIP_STAGGER;
        if (delay > last) last = delay;
        var tile = document.createElement('div');
        tile.className = 'nice-flip-tile';
        tile.style.left = x + 'px';
        tile.style.top = y + 'px';
        // The 0.6px overrun closes the hairline seams that otherwise show
        // between neighbouring tiles mid-rotation.
        tile.style.width = (tileW + 0.6) + 'px';
        tile.style.height = (tileH + 0.6) + 'px';
        tile.style.backgroundImage = 'url("' + src.replace(/"/g, '\\"') + '")';
        tile.style.backgroundSize = paint.w + 'px ' + paint.h + 'px';
        tile.style.backgroundPosition = (paint.x - x) + 'px ' + (paint.y - y) + 'px';
        tile.style.animationDelay = delay + 'ms';
        wrap.appendChild(tile);
      }
    }

    // Hide the real image for the duration, preserving whatever inline
    // opacity the page had already set on it.
    var prevOpacity = img.style.opacity;
    img.style.opacity = '0';
    document.body.appendChild(wrap);

    var entry = { img: img, wrap: wrap };
    flipStart(entry);

    global.setTimeout(function () {
      flipStop(entry);
      img.style.opacity = prevOpacity;
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, last + FLIP_DURATION + 40);
  }

  function initFlipReveal() {
    if (!('IntersectionObserver' in global)) return;

    // Reduced motion: no tiles, no overlay, nothing to remove - the picture
    // simply appears, which is the documented fallback.
    var reduce = !!(global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduce) return;

    ensureFlipStyles();

    var io = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var img = entry.target;
        io.unobserve(img);              // fires once, not on every pass
        img.dataset.niceFlip = 'done';
        // A lazy image may still be decoding when it scrolls in; without
        // naturalWidth the slice math has nothing to work from.
        if (img.complete && img.naturalWidth) flipReveal(img);
        else img.addEventListener('load', function () { flipReveal(img); }, { once: true });
      });
    }, { threshold: 0.15 });

    function consider(img) {
      if (img.dataset.niceFlip) return;
      // The homepage carousel layers a glass scrim and live title text over
      // its image inside its own card; a body-level overlay would paint over
      // that chrome and blink the title out for the duration, so those
      // images keep the carousel's own entrance instead.
      if (img.closest && img.closest('.lynn-carousel')) return;
      img.dataset.niceFlip = 'watching';
      io.observe(img);
    }

    function scan(root) {
      if (!root || root.nodeType !== 1) return;
      if (root.tagName === 'IMG') consider(root);
      var found = root.querySelectorAll ? root.querySelectorAll('img') : [];
      for (var i = 0; i < found.length; i++) consider(found[i]);
    }

    scan(document.body);

    // Images that arrive later - a React island mounting, a lightbox
    // opening - get the same treatment without the page asking.
    if ('MutationObserver' in global) {
      new global.MutationObserver(function (records) {
        records.forEach(function (record) {
          for (var i = 0; i < record.addedNodes.length; i++) {
            scan(record.addedNodes[i]);
          }
        });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  ready(function () {
    buildDocRail();
    initScrollHide();
    initFlipReveal();
  });

  // `docPages` / `docRailSkip` are published so the lynn-ui `DocRail` mount
  // on a migrated page can read the very same page table this file builds
  // its vanilla rail from, rather than a hand-copied duplicate that would
  // drift the moment a section anchor is added here.
  global.NiceEffects = {
    liquidFill: liquidFill,
    lightning: lightning,
    docPages: DOC_PAGES,
    docRailSkip: DOC_RAIL_SKIP
  };
})(window);
