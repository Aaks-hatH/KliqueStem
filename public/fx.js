/* Sprout2STEM — FX layer (no dependencies). Replaces norse-fx.js.
   1. Agentic build intro: a team of named cursors drags components onto a canvas and builds the page
   2. Spatial 3D canvas: scroll walks you through a perspective world, sections fly in depth
   3. Liquid cursor: gooey metaball cursor with hover morphing + magnetic buttons */
(function () {
  'use strict';
  var d = document, root = d.documentElement, body;
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var fine = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
  var raf = requestAnimationFrame;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function el(tag, cls, html) { var n = d.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- Tab icon ---------- */
  try {
    var c = d.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 64, 64); g.addColorStop(0, '#2fd870'); g.addColorStop(1, '#c8f542');
    x.fillStyle = g; x.beginPath(); x.moveTo(18, 2); x.lineTo(46, 2); x.quadraticCurveTo(62, 2, 62, 18); x.lineTo(62, 46); x.quadraticCurveTo(62, 62, 46, 62);
    x.lineTo(18, 62); x.quadraticCurveTo(2, 62, 2, 46); x.lineTo(2, 18); x.quadraticCurveTo(2, 2, 18, 2); x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 6; x.lineCap = x.lineJoin = 'round';
    x.beginPath(); x.moveTo(26, 22); x.lineTo(16, 32); x.lineTo(26, 42); x.moveTo(38, 22); x.lineTo(48, 32); x.lineTo(38, 42); x.stroke();
    d.querySelectorAll('link[rel~="icon"]').forEach(function (n) { n.remove(); });
    var ic = d.createElement('link'); ic.rel = 'icon'; ic.type = 'image/png'; ic.href = c.toDataURL('image/png'); d.head.appendChild(ic);
  } catch (e) { /* default icon */ }

  var pointer = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, seen: false };
  addEventListener('pointermove', function (e) {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.nx = e.clientX / innerWidth - 0.5; pointer.ny = e.clientY / innerHeight - 0.5; pointer.seen = true;
  }, { passive: true });

  /* ======================================================================
     1. AGENTIC BUILD INTRO
     ====================================================================== */
  var introDone = false;
  function mounted() { return !!d.querySelector('.cp-hero'); }
  function finishIntro(intro, cursors) {
    if (introDone) return; introDone = true;
    cursors.forEach(function (c) { c.el.style.opacity = '0'; });
    body.classList.remove('nx-loading'); body.classList.add('nx-ready');
    intro.classList.add('done');
    var sk = d.querySelector('.ag-skip'); if (sk) sk.remove();
    setTimeout(function () { intro.remove(); cursors.forEach(function (c) { c.el.remove(); }); }, 1600);
  }

  function runIntro() {
    var intro = d.getElementById('ag-intro');
    if (intro) { intro.remove(); body.classList.remove('nx-loading'); body.classList.add('nx-ready'); return; } /* intro removed: faster, friendlier first load */
    if (!intro) { body.classList.remove('nx-loading'); body.classList.add('nx-ready'); return; }
    if (reduce) { intro.remove(); body.classList.remove('nx-loading'); body.classList.add('nx-ready'); return; }

    var seen = false;
    try { seen = sessionStorage.getItem('ag-seen') === '1'; sessionStorage.setItem('ag-seen', '1'); } catch (e) { /* storage blocked */ }
    var spd = seen ? 2.3 : 1, skipped = false, done = 0;

    var SLOTS = [
      { k: 'nav', box: [2, 2.5, 96, 9], chip: '<Nav />', size: 'Fill × 36', html: '<div class="ag-nav"><b></b><span><i></i><i></i><i></i><i></i></span></div>' },
      { k: 'title', box: [6, 18, 58, 18], chip: '<Heading />', size: 'Hug × Hug', html: '<div class="ag-t">Grow your<br><em>path in STEM</em></div>' },
      { k: 'sub', box: [6, 39, 46, 9], chip: '<Text />', size: 'Fill × Hug', html: '<div class="ag-p">Accessible, student-led STEM education for everyone.</div>' },
      { k: 'b1', box: [6, 52, 16, 8], chip: '<Button />', size: 'Hug × 32', html: '<div class="ag-b" style="color:#000;background:#fff;padding:.25em .9em;border-radius:99px">Explore</div>' },
      { k: 'b2', box: [24, 52, 16, 8], chip: '<Button ghost />', size: 'Hug × 32', html: '<div class="ag-b" style="color:#fff;border:1px solid rgba(255,255,255,.3);padding:.25em .9em;border-radius:99px">Join</div>' },
      { k: 'orb', box: [68, 15, 26, 45], chip: '<3D Scene />', size: '280 × 280', html: '<div class="ag-orb"></div>' },
      { k: 'c1', box: [6, 66, 28, 23], chip: '<Card />', size: 'Fill × 150', html: card('#2fd870', '#8ff0b4', 'Code') },
      { k: 'c2', box: [36, 66, 28, 23], chip: '<Card />', size: 'Fill × 150', html: card('#c8f542', '#e6ff94', 'Math') },
      { k: 'c3', box: [66, 66, 28, 23], chip: '<Card />', size: 'Fill × 150', html: card('#b4ec36', '#9be32a', 'Science') },
      { k: 'foot', box: [2, 92.5, 96, 5], chip: '<Footer />', size: 'Fill × 24', html: '<div class="ag-foot"><span>Sprout2STEM</span><span>South Brunswick, NJ</span></div>' }
    ];
    function card(a, b, t) { return '<div class="ag-card"><div class="ag-ico" style="background:linear-gradient(135deg,' + a + ',' + b + ')"></div><h6>' + t + '</h6><span class="ag-l"></span><span class="ag-l" style="width:55%"></span></div>'; }
    var AGENTS = [
      { name: 'Layout', color: '#2fd870', slots: ['nav', 'orb'] },
      { name: 'Copy', color: '#c8f542', slots: ['title', 'sub', 'c1'] },
      { name: 'Style', color: '#c8f542', slots: ['b1', 'b2', 'c2'] },
      { name: 'Motion', color: '#b4ec36', slots: ['foot', 'c3'] }
    ];

    /* stage */
    var stage = el('div', 'ag-stage');
    var frame = el('div', 'ag-frame');
    var bar = el('div', 'ag-bar', '<i></i><i></i><i></i><span class="ag-url">sprout2stem / build</span><span class="ag-agents"></span>');
    var agWrap = bar.querySelector('.ag-agents');
    AGENTS.forEach(function (a) { var s = el('span', '', a.name[0]); s.style.background = a.color; agWrap.appendChild(s); });
    var fb = el('div', 'ag-body');
    frame.appendChild(bar); frame.appendChild(fb);
    var dock = el('div', 'ag-dock');
    var meta = el('div', 'ag-meta', '<span class="ag-log"><b>Agents</b> connecting…</span><span class="ag-prog"><i></i></span><span class="ag-pct">0</span>');
    stage.appendChild(frame); stage.appendChild(dock); stage.appendChild(meta);
    intro.appendChild(stage);
    var skip = el('button', 'ag-skip', 'Skip'); skip.type = 'button'; body.appendChild(skip);
    var logEl = meta.querySelector('.ag-log'), progEl = meta.querySelector('.ag-prog i'), pctEl = meta.querySelector('.ag-pct');

    var map = {};
    SLOTS.forEach(function (s) {
      var n = el('div', 'ag-slot'); n.style.cssText = 'left:' + s.box[0] + '%;top:' + s.box[1] + '%;width:' + s.box[2] + '%;height:' + s.box[3] + '%';
      n.setAttribute('data-size', s.size); n.innerHTML = s.html; n.appendChild(el('div', 'ag-handles'));
      if (s.k === 'orb') n.style.borderRadius = '24px';
      fb.appendChild(n);
      var chip = el('span', 'ag-chip', s.chip.replace(/</g, '&lt;'));
      map[s.k] = { slot: n, chip: chip, def: s };
    });
    /* dock chips in shuffled order so the agents have something to choose from */
    SLOTS.slice().sort(function () { return Math.random() - 0.5; }).forEach(function (s) { dock.appendChild(map[s.k].chip); });
    function sizeU() { fb.style.setProperty('--u', (fb.clientWidth / 100) + 'px'); }
    sizeU(); addEventListener('resize', sizeU);

    function setProgress() {
      var p = done / SLOTS.length; progEl.style.width = (p * 100) + '%'; pctEl.textContent = Math.round(p * 100);
    }
    function log(agent, msg) { logEl.innerHTML = '<b style="color:' + agent.color + '">' + agent.name + '</b> ' + msg; }

    /* cursors */
    var cursors = AGENTS.map(function (a, i) {
      var n = el('div', 'ag-cur');
      n.innerHTML = '<svg width="20" height="22" viewBox="0 0 20 22"><path d="M2 1.5l15 8.2-6.6 1.7-3.1 6.5z" fill="' + a.color + '" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span style="background:' + a.color + '">' + a.name + '</span>';
      body.appendChild(n);
      var cur = { el: n, agent: a, x: innerWidth * (0.12 + i * 0.25), y: -60, ghost: null };
      place(cur); return cur;
    });
    function place(cur) {
      cur.el.style.transform = 'translate3d(' + cur.x + 'px,' + cur.y + 'px,0)';
      if (cur.ghost) cur.ghost.style.transform = 'translate3d(' + (cur.x + 10) + 'px,' + (cur.y + 16) + 'px,0) rotate(-3deg)';
    }
    function tween(cur, tx, ty, ms, curve) {
      return new Promise(function (res) {
        if (skipped) { cur.x = tx; cur.y = ty; place(cur); return res(); }
        var sx = cur.x, sy = cur.y, t0 = performance.now(), dur = ms / spd;
        var mx = (sx + tx) / 2 + rand(-1, 1) * (curve || 40), my = (sy + ty) / 2 + rand(-1, 1) * (curve || 40);
        (function f(now) {
          if (skipped) { cur.x = tx; cur.y = ty; place(cur); return res(); }
          var k = clamp((now - t0) / dur, 0, 1), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          var a = (1 - e) * (1 - e), b = 2 * (1 - e) * e, cc = e * e;
          cur.x = a * sx + b * mx + cc * tx; cur.y = a * sy + b * my + cc * ty; place(cur);
          if (k < 1) raf(f); else res();
        })(t0);
      });
    }
    function center(r) { return [r.left + r.width / 2, r.top + r.height / 2]; }
    function fillSlot(m) {
      m.slot.classList.add('on', 'sel'); m.chip.classList.add('used'); done++; setProgress();
      setTimeout(function () { m.slot.classList.remove('sel'); }, 750 / spd);
    }

    async function runAgent(cur, idx) {
      await sleep((220 * idx + 300) / spd);
      for (var i = 0; i < cur.agent.slots.length; i++) {
        if (skipped) return;
        var m = map[cur.agent.slots[i]];
        log(cur.agent, 'picking <b>' + m.def.chip.replace(/</g, '&lt;') + '</b>');
        var cr = center(m.chip.getBoundingClientRect());
        await tween(cur, cr[0], cr[1], 560, 70);
        if (skipped) return;
        cur.el.classList.add('grab'); m.chip.classList.add('used');
        var gh = el('div', 'ag-ghost', m.def.chip.replace(/</g, '&lt;')); gh.style.background = cur.agent.color; body.appendChild(gh); cur.ghost = gh; place(cur);
        await sleep(110 / spd);
        log(cur.agent, 'dragging to canvas');
        var sr = center(m.slot.getBoundingClientRect());
        await tween(cur, sr[0] - 10, sr[1] - 14, 700, 90);
        cur.ghost = null; gh.remove(); cur.el.classList.remove('grab');
        fillSlot(m); log(cur.agent, 'placed <b>' + m.def.chip.replace(/</g, '&lt;') + '</b>');
        await sleep(160 / spd);
      }
    }

    var t0 = performance.now();
    skip.addEventListener('click', function () {
      skipped = true; SLOTS.forEach(function (s) { var m = map[s.k]; if (!m.slot.classList.contains('on')) { m.slot.classList.add('on'); done++; } }); setProgress();
    });

    Promise.all(cursors.map(runAgent.bind(null))).then(async function () {
      logEl.innerHTML = '<b>Build complete</b> · deploying to the edge…';
      progEl.style.width = '100%'; pctEl.textContent = '100';
      /* hold until the real page exists (normally already true) */
      var waited = 0; while (!mounted() && waited < 12000) { await sleep(100); waited += 100; }
      /* the agents converge on the middle and the canvas flies toward the camera */
      if (!skipped) {
        await Promise.all(cursors.map(function (cur, i) { return tween(cur, innerWidth / 2 + (i - 1.5) * 46, innerHeight / 2 + (i % 2 ? 20 : -20), 520, 60); }));
        await sleep(180 / spd);
      }
      finishIntro(intro, cursors);
    });
    /* hard safety net */
    setTimeout(function () { if (!introDone) { skipped = true; finishIntro(intro, cursors); } }, 30000);
  }

  /* ======================================================================
     2. SPATIAL 3D CANVAS  (scroll = walking through a perspective world)
     ====================================================================== */
  function runSpatial() {
    var cv = el('canvas'); cv.id = 'sp-canvas'; cv.setAttribute('aria-hidden', 'true'); body.insertBefore(cv, body.firstChild);
    var vg = el('div'); vg.id = 'sp-vignette'; body.insertBefore(vg, cv.nextSibling);
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1;
    function size() { dpr = 1; W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
    size(); addEventListener('resize', size);

    var L = 4200, stars = [], boxes = [], i;
    for (i = 0; i < (fine ? 200 : 90); i++) stars.push({ x: rand(-2200, 2200), y: rand(-1200, 1200), z: rand(0, L), h: Math.random() });
    for (i = 0; i < 16; i++) boxes.push({ x: (i % 2 ? 1 : -1) * rand(420, 1000), y: rand(-240, 160), z: (i / 16) * L + rand(0, 120), w: rand(140, 300), h: rand(200, 560), t: rand(0, 6.28), s: rand(0.1, 0.35), hue: (i % 3 === 0 ? 78 : 140 + (i % 5) * 5) });

    var camZ = 0, camX = 0, camY = 0, yaw = 0, vel = 0, sScroll = 0, prevZ = 0;
    var hud = el('div'); hud.id = 'sp-hud'; body.appendChild(hud);
    var rail = el('div'); rail.id = 'sp-rail'; body.appendChild(rail);
    var railLinks = [], sections = [], secTimer = 0, hudTick = 0;
    var NAMES = { home: 'Home', about: 'About', stem: 'STEM', chapter: 'Chapter', team: 'Leadership', events: 'Events', contact: 'Apply' };

    function refresh() {
      sections = [].slice.call(d.querySelectorAll('main > section')).map(function (s) { return { s: s, c: s.querySelector(':scope > .cp-container') }; });
      if (rail.children.length !== sections.length && sections.length) {
        rail.innerHTML = ''; railLinks = [];
        sections.forEach(function (o) {
          var a = el('a', '', '<span>' + (NAMES[o.s.id] || o.s.id) + '</span><i></i>'); a.href = '#' + o.s.id; a.setAttribute('aria-label', NAMES[o.s.id] || o.s.id);
          rail.appendChild(a); railLinks.push(a);
        });
      }
    }

    var lastDraw = 0;
    function frame(now) {
      raf(frame);
      if (d.hidden || now - lastDraw < 32) return; /* ~30fps cap: smoother and far lighter */
      lastDraw = now;
      var vh = innerHeight, y = scrollY;
      sScroll += (y - sScroll) * 0.085;               /* inertia */
      var targetZ = sScroll * 1.7 + now * 0.012;
      vel = targetZ - prevZ; prevZ = targetZ; camZ = targetZ;
      var cx = W / 2, cy = H * 0.46, f = H * 0.95;
      camX += ((Math.sin(camZ * 0.0011) * 170 + pointer.nx * 120) - camX) * 0.05;
      camY += ((pointer.ny * 70) - camY) * 0.05;
      yaw += ((Math.cos(camZ * 0.0011) * 0.07 + pointer.nx * 0.06) - yaw) * 0.05;
      var cs = Math.cos(yaw), sn = Math.sin(yaw);
      function P(wx, wy, zr) { /* world offset from camera -> screen */
        var rx = wx * cs - zr * sn, rz = wx * sn + zr * cs;
        if (rz < 30) return null;
        return [cx + rx * f / rz, cy + (wy - camY) * f / rz, rz];
      }
      ctx.fillStyle = '#04130b'; ctx.fillRect(0, 0, W, H);
      /* soft color nebula that drifts with the scroll */
      var hue = 150 + Math.sin(camZ * 0.0005) * 14;
      var gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.7);
      gr.addColorStop(0, 'hsla(' + hue + ',90%,45%,0.20)'); gr.addColorStop(0.5, 'hsla(' + (hue - 70) + ',95%,50%,0.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);

      /* grid floor + ceiling */
      ctx.lineWidth = dpr; var k, p1, p2, side;
      for (side = -1; side <= 1; side += 2) {
        var gy = 300 * side - 0;
        ctx.strokeStyle = 'rgba(143, 240, 180,' + (side > 0 ? 0.20 : 0.09) + ')'; ctx.beginPath();
        for (k = -14; k <= 14; k++) {
          p1 = P(k * 240 - camX, gy, 60); p2 = P(k * 240 - camX, gy, 3400);
          if (p1 && p2) { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); }
        }
        var off = camZ % 240;
        for (k = 0; k < 16; k++) {
          var zr = k * 240 - off + 120; if (zr < 60) continue;
          p1 = P(-3400 - camX, gy, zr); p2 = P(3400 - camX, gy, zr);
          if (p1 && p2) { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); }
        }
        ctx.stroke();
      }
      /* horizon fog */
      var fog = ctx.createLinearGradient(0, cy - H * 0.12, 0, cy + H * 0.34);
      fog.addColorStop(0, 'rgba(4,19,11,0.9)'); fog.addColorStop(1, 'rgba(4,19,11,0)');
      ctx.fillStyle = fog; ctx.fillRect(0, cy - H * 0.12, W, H * 0.46);

      /* wireframe monoliths */
      for (i = 0; i < boxes.length; i++) {
        var b = boxes[i], zr2 = ((b.z - camZ) % L + L) % L; if (zr2 < 80) continue;
        var a = Math.pow(clamp(1 - zr2 / L, 0, 1), 1.3) * 0.8; if (a < 0.02) continue;
        var ang = b.t + now * 0.0002 * b.s * 10, ca = Math.cos(ang), sa = Math.sin(ang), hw = b.w / 2, hh = b.h / 2, vs = [], q;
        for (q = 0; q < 8; q++) {
          var lx = (q & 1 ? hw : -hw), lz = (q & 2 ? hw : -hw), ly = (q & 4 ? hh : -hh);
          var pp = P(b.x - camX + lx * ca - lz * sa, b.y + ly, zr2 + lx * sa + lz * ca); vs.push(pp);
        }
        ctx.strokeStyle = 'hsla(' + b.hue + ',90%,68%,' + a.toFixed(3) + ')'; ctx.lineWidth = 1.2 * dpr; ctx.beginPath();
        [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (e) {
          var A = vs[e[0]], B = vs[e[1]]; if (A && B) { ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); }
        });
        ctx.stroke();
      }

      /* stars with warp trails */
      ctx.lineCap = 'round';
      for (i = 0; i < stars.length; i++) {
        var s = stars[i], zz = ((s.z - camZ) % L + L) % L; if (zz < 50) continue;
        var pr = P(s.x - camX, s.y, zz); if (!pr) continue;
        if (pr[0] < 0 || pr[0] > W || pr[1] < 0 || pr[1] > H) continue;
        var al = clamp(1 - zz / L, 0, 1), sz = (0.4 + al * 1.8) * dpr;
        ctx.fillStyle = s.h > 0.82 ? 'rgba(200, 245, 66,' + (al * 0.9).toFixed(2) + ')' : s.h > 0.6 ? 'rgba(143, 240, 180,' + (al * 0.9).toFixed(2) + ')' : 'rgba(255,255,255,' + (al * 0.8).toFixed(2) + ')';
        if (Math.abs(vel) > 3) {
          var tr = P(s.x - camX, s.y, zz + clamp(vel, -90, 90) * 3);
          if (tr) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = sz; ctx.beginPath(); ctx.moveTo(pr[0], pr[1]); ctx.lineTo(tr[0], tr[1]); ctx.stroke(); continue; }
        }
        ctx.fillRect(pr[0], pr[1], sz, sz);
      }

      /* ---- DOM: sections fly through depth ---- */
      if (false) { /* section fly-through disabled: it caused flicker and layout thrash */
        if (now - secTimer > 800) { secTimer = now; refresh(); }
        for (i = 0; i < sections.length; i++) {
          var o = sections[i]; if (!o.c || o.s.id === 'home') continue;
          var r = o.s.getBoundingClientRect(), t;
          if (r.top > vh * 0.5) t = (r.top - vh * 0.5) / vh; else if (r.bottom < vh * 0.5) t = (r.bottom - vh * 0.5) / vh; else t = 0;
          if (t === 0) { if (o.c.style.transform) { o.c.style.transform = ''; o.c.style.opacity = ''; } continue; }
          var pz = Math.min(Math.abs(t), 1.4), tz, rx, op;
          if (t > 0) { tz = -pz * 300; rx = pz * 11; op = 1 - clamp((pz - 0.5) / 0.8, 0, 1) * 0.9; }
          else { tz = pz * 160; rx = -pz * 7; op = 1 - clamp((pz - 0.35) / 0.65, 0, 1); }
          o.c.style.transform = 'translate3d(0,0,' + tz.toFixed(1) + 'px) rotateX(' + rx.toFixed(2) + 'deg)';
          o.c.style.opacity = op.toFixed(3);
        }
      }
      /* hero drifts back as you leave it */
      var heroC = d.querySelector('.cp-hero__content');
      if (false && heroC) {
        var hp = clamp(y / vh, 0, 1.2);
        heroC.style.transform = 'translate3d(' + (pointer.nx * -14).toFixed(1) + 'px,' + (pointer.ny * -10 - hp * 40).toFixed(1) + 'px,' + (-hp * 260).toFixed(0) + 'px) scale(' + (1 - hp * 0.08).toFixed(3) + ')';
        heroC.style.opacity = clamp(1 - hp * 1.1, 0, 1).toFixed(3);
      }

      /* HUD + rail */
      if (++hudTick % 10 === 0) {
        hud.innerHTML = 'X <b>' + (camX / 100).toFixed(2) + '</b>  Y <b>' + (camY / 100).toFixed(2) + '</b>  Z <b>' + String(Math.round(camZ % 100000)).padStart(5, '0') + '</b>';
        for (i = 0; i < sections.length; i++) {
          var rr = sections[i].s.getBoundingClientRect();
          if (railLinks[i]) railLinks[i].classList.toggle('on', rr.top <= vh * 0.5 && rr.bottom > vh * 0.5);
        }
      }
    }
    raf(frame);

    /* 3D tilt on glass cards */
    if (false) { /* card tilt disabled */
      var cur = null;
      function reset(n) { if (n) { n.style.transform = ''; n.classList.remove('is-tilting'); } }
      d.addEventListener('pointermove', function (e) {
        var card = e.target.closest ? e.target.closest('.cp-card') : null;
        if (card && (card.offsetHeight > 460 || card.querySelector('input,textarea,select,.ap-body'))) card = null;
        if (card !== cur) { reset(cur); cur = card; }
        if (!card) return;
        var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.classList.add('is-tilting');
        card.style.transform = 'perspective(900px) rotateX(' + ((0.5 - py) * 9).toFixed(2) + 'deg) rotateY(' + ((px - 0.5) * 11).toFixed(2) + 'deg) translateZ(10px)';
      }, { passive: true });
      root.addEventListener('mouseleave', function () { reset(cur); cur = null; });
    }
  }

  /* ======================================================================
     3. LIQUID CURSOR  (+ magnetic buttons)
     ====================================================================== */
  function runLiquid() {
    if (reduce || !fine) return;
    var svg = d.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.cssText = 'position:absolute;pointer-events:none';
    svg.innerHTML = '<defs><filter id="lq-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"/></filter></defs>';
    body.appendChild(svg);
    var box = el('div'); box.id = 'lq'; box.style.opacity = '0'; box.style.transition = 'opacity .3s'; body.appendChild(box);
    var K = [0.5, 0.34, 0.27, 0.21, 0.165, 0.13, 0.1, 0.075], S = [22, 19, 17, 14, 12, 10, 8, 6], blobs = [], i;
    for (i = 0; i < K.length; i++) {
      var n = el('i'); n.style.width = n.style.height = S[i] + 'px'; box.appendChild(n);
      blobs.push({ n: n, x: innerWidth / 2, y: innerHeight / 2, k: K[i], s: S[i] });
    }
    root.classList.add('lq-on');
    var scale = 1, tScale = 1, pressed = false, stretch = 0;
    var HOVER = 'a,button,[role="tab"],.cp-tab,.ev-filter,.ap-choice,.ap-path,.ap-dept,label,summary,.cp-faq-btn,.cp-card';
    d.addEventListener('pointerover', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      if (t.closest('input,textarea,select')) tScale = 0.35;
      else if (t.closest('a,button,[role="tab"],.cp-tab,.ev-filter,.ap-choice,.ap-path,.ap-dept,label,summary,.cp-faq-btn')) tScale = 2.3;
      else if (t.closest('.cp-card')) tScale = 1.35;
      else tScale = 1;
    }, { passive: true });
    d.addEventListener('pointerdown', function () { pressed = true; }, { passive: true });
    d.addEventListener('pointerup', function () { pressed = false; }, { passive: true });
    root.addEventListener('mouseleave', function () { box.style.opacity = '0'; });
    root.addEventListener('mouseenter', function () { box.style.opacity = '1'; });
    addEventListener('pointermove', function () { box.style.opacity = '1'; }, { passive: true, once: true });

    /* magnetic buttons */
    var mag = null;
    d.addEventListener('pointermove', function (e) {
      var b = e.target.closest ? e.target.closest('.cp-btn') : null;
      if (b !== mag) { if (mag) mag.style.transform = ''; mag = b; }
      if (b) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1) + 'px)'; }
    }, { passive: true });

    var lastX = pointer.x, lastY = pointer.y;
    (function loop() {
      raf(loop);
      var vx = pointer.x - lastX, vy = pointer.y - lastY; lastX = pointer.x; lastY = pointer.y;
      var speed = Math.min(Math.sqrt(vx * vx + vy * vy), 60);
      stretch += (speed / 60 - stretch) * 0.15;
      scale += ((pressed ? tScale * 0.7 : tScale) - scale) * 0.16;
      var tx = pointer.x, ty = pointer.y;
      for (var j = 0; j < blobs.length; j++) {
        var b = blobs[j];
        /* when hovering a control the tail tucks into the head so it reads as one big drop */
        var kk = b.k * (tScale > 2 ? 1.5 : 1);
        b.x += (tx - b.x) * Math.min(kk, 0.9); b.y += (ty - b.y) * Math.min(kk, 0.9);
        var sc = j === 0 ? scale : tScale > 2 ? scale * 0.55 : tScale < 1 ? 0.3 : (1 + stretch * 0.25) ;
        b.n.style.transform = 'translate3d(' + (b.x - b.s / 2).toFixed(1) + 'px,' + (b.y - b.s / 2).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
      }
    })();
  }

  /* ---------- boot ---------- */
  function boot() {
    body = d.body;
    try { /* liquid cursor disabled: SVG goo filter was the main lag source */ } catch (e) { if (window.console) console.error('[liquid]', e); }
    try { runSpatial(); } catch (e) { if (window.console) console.error('[spatial]', e); }
    try { runIntro(); } catch (e) {
      var i = d.getElementById('ag-intro'); if (i) i.remove();
      body.classList.remove('nx-loading'); body.classList.add('nx-ready');
      if (window.console) console.error('[intro]', e);
    }
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', boot, { once: true }); else boot();
})();
