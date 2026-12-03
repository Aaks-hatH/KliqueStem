/* Sprout2STEM x PlanIt — cinematic home engine (no dependencies).
   Ported from PlanIt's CinematicHome:
   1. Agent cursors drag a selection frame over each element and reveal it (opening build + on scroll)
   2. One scroll loop: progress bar, hero slab tilt, tilt-back stage, marquees, lit-up statement, count-ups, orb parallax
   Everything fails open: if anything throws or stalls, content is revealed. */
(function () {
  'use strict';
  var d = document, body;
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var raf = requestAnimationFrame;

  function clamp(v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return v < a ? a : v > b ? b : v; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function easeIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function mk(tag, cls, html) { var n = d.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }

  /* ---------- Agent cursors (S2S greens) ---------- */
  var AGENTS = [{ c: '#ffffff' }, { c: '#c8f542' }, { c: '#8ff0b4' }, { c: '#2fd870' }];
  var Cur = { els: [], pos: AGENTS.map(function () { return { x: -80, y: -80 }; }), busy: AGENTS.map(function () { return false; }), skip: false, max: 4 };

  function place(i, x, y) { Cur.pos[i] = { x: x, y: y }; var el = Cur.els[i]; if (el) el.style.transform = 'translate3d(' + (x - 3) + 'px,' + (y - 2) + 'px,0)'; }
  function showCur(i, on) { var el = Cur.els[i]; if (el) el.style.opacity = on ? '1' : '0'; }
  function grab(i, on) { var el = Cur.els[i]; if (el) el.classList.toggle('grab', on); }

  function tween(ms, fn, ez) {
    ez = ez || easeIO;
    return new Promise(function (res) {
      if (Cur.skip || ms <= 0) { fn(1); res(); return; }
      var t0 = performance.now();
      (function step(now) {
        if (Cur.skip) { fn(1); res(); return; }
        var k = clamp((now - t0) / ms);
        fn(ez(k));
        if (k < 1) raf(step); else res();
      })(t0);
    });
  }
  function moveTo(i, getTarget, ms, arc) {
    var s = { x: Cur.pos[i].x, y: Cur.pos[i].y };
    return tween(ms, function (k) { var t = getTarget(); place(i, lerp(s.x, t.x, k), lerp(s.y, t.y, k) + Math.sin(k * Math.PI) * (arc || 0)); });
  }
  function makeFrame(a) {
    var f = mk('div', 'pi-frame', '<i></i><i></i><i></i><i></i>');
    f.style.setProperty('--c', a.c);
    body.appendChild(f);
    return f;
  }
  function dropFrame(f) { f.classList.add('out'); setTimeout(function () { f.remove(); }, 380); }
  function reveal(el) { el.style.clipPath = ''; el.classList.add('bd-on'); el.__st = 2; }

  function dragReveal(i, el) {
    el.__st = 1;
    var r0 = el.getBoundingClientRect();
    if (Cur.skip || !r0.width || !r0.height) { reveal(el); return Promise.resolve(); }
    Cur.busy[i] = true;
    showCur(i, true);
    var dist = Math.hypot(r0.left - Cur.pos[i].x, r0.top - Cur.pos[i].y);
    return moveTo(i, function () { var r = el.getBoundingClientRect(); return { x: r.left, y: r.top }; }, clamp(dist * 0.3, 260, 560), (Math.random() - 0.5) * 110)
      .then(function () {
        grab(i, true);
        var f = makeFrame(AGENTS[i]);
        return tween(clamp(r0.width * 0.45, 380, 720), function (k) {
          var r = el.getBoundingClientRect(), w = r.width * k, h = r.height * k;
          f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; f.style.width = w + 'px'; f.style.height = h + 'px';
          place(i, r.left + w, r.top + h);
          el.style.clipPath = 'inset(0 ' + (1 - k) * 100 + '% ' + (1 - k) * 100 + '% 0)';
        }, easeOut).then(function () {
          reveal(el); grab(i, false); dropFrame(f); Cur.busy[i] = false;
          setTimeout(function () { if (!Cur.busy[i]) showCur(i, false); }, 650);
        });
      });
  }

  /* ---------- Boot: wait for React to mount the hero ---------- */
  var started = false;
  function boot() {
    if (started) return;
    if (!d.querySelector('.pi-hero [data-b]')) return;
    started = true;
    try { init(); } catch (e) { failOpen(); if (window.console) console.error('pi-fx', e); }
  }
  function failOpen() {
    body.classList.remove('pi-hide');
    [].forEach.call(d.querySelectorAll('[data-b]'), function (n) { n.style.clipPath = ''; n.classList.add('bd-on'); });
    [].forEach.call(d.querySelectorAll('.pi-rv'), function (n) { n.classList.add('in'); });
  }

  var SECTION_TARGETS = '.cp-section .cp-eyebrow, .cp-section .cp-heading, .cp-section .cp-lead, .cp-section .cp-tabs, .cp-section .cp-card, .cp-section .cp-member-card, .cp-section .ev-card, .cp-section .cp-schematic-box';
  function markTargets() {
    [].forEach.call(d.querySelectorAll(SECTION_TARGETS), function (n) {
      if (n.hasAttribute('data-b') || n.__pi) return;
      n.__pi = 1;
      if (n.parentElement && n.parentElement.closest('[data-b], .cp-panel-enter')) return;
      if (n.classList.contains('cp-panel-enter')) return;
      n.setAttribute('data-b', '');
    });
  }

  function init() {
    body = d.body;
    var root = d.documentElement;

    /* layers */
    var bg = mk('div', 'pi-bg', '<i class="glow"></i><i class="grid"></i><b class="orb o1"></b><b class="orb o2"></b><b class="orb o3"></b>');
    bg.setAttribute('aria-hidden', 'true');
    var prog = mk('div', null, '<i></i>'); prog.id = 'pi-progress'; prog.setAttribute('aria-hidden', 'true');
    var agents = mk('div', 'pi-agents'); agents.setAttribute('aria-hidden', 'true');
    AGENTS.forEach(function (a, i) {
      var c = mk('div', 'pi-acur', '<svg width="20" height="24" viewBox="0 0 20 24"><path d="M3 2v17.2l4.4-4.1 2.9 6.6 2.6-1.1-2.8-6.5h6.2L3 2z" fill="' + a.c + '" stroke="#04130b" stroke-width="1.3" stroke-linejoin="round"/></svg>');
      c.style.transform = 'translate3d(-80px,-80px,0)';
      agents.appendChild(c); Cur.els[i] = c;
    });
    body.appendChild(bg); body.appendChild(prog); body.appendChild(agents);
    var progFill = prog.firstChild, orbs = [].slice.call(bg.querySelectorAll('.orb'));

    markTargets();
    var stemCard = d.querySelector('#stem .cp-card.cp-grid-2');
    if (stemCard) stemCard.classList.add('pi-tilt');

    var vw0 = innerWidth, vh0 = innerHeight;
    var lists = {};
    function q(s) { return [].slice.call(d.querySelectorAll(s)); }
    function refresh() {
      lists.tilts = q('.pi-tilt'); lists.rvs = q('.pi-rv'); lists.builds = q('[data-b]');
      lists.scrubs = q('[data-scrub]').map(function (n) { return { n: n, words: [].slice.call(n.querySelectorAll('span')) }; });
      lists.counts = q('[data-count]');
      lists.belts = q('[data-belt]').map(function (n) { return { n: n, dir: Number(n.getAttribute('data-belt')) || -1, inner: n.firstElementChild }; });
    }
    refresh();
    var heroSlab = d.querySelector('[data-heroslab] .pi-tb-in');
    var hero = d.querySelector('.pi-hero');

    if (!reduce) lists.counts.forEach(function (n) { n.textContent = '0'; });

    var armed = false, vel = 0, lastY = scrollY, ticking = 0, navSc = false;
    var mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function startCount(n) {
      n.__cnt = 1;
      var to = Number(n.getAttribute('data-count')) || 0, t0 = performance.now();
      (function step(now) { var k = clamp((now - t0) / 1600); n.textContent = String(Math.round(to * easeOut(k))); if (k < 1) raf(step); })(t0);
    }
    function startBuild(n) {
      n.__st = 1;
      var tries = 0;
      (function pick() {
        var i = -1, k;
        for (k = 0; k < Cur.max; k++) if (!Cur.busy[k]) { i = k; break; }
        if (i < 0) { if (++tries < 4) return void setTimeout(pick, 150); reveal(n); return; }
        if (n.getBoundingClientRect().bottom < 0) { reveal(n); return; }
        if (Cur.els[i] && Cur.els[i].style.opacity !== '1') place(i, Math.random() < 0.5 ? -60 : innerWidth + 60, innerHeight * (0.3 + Math.random() * 0.5));
        dragReveal(i, n);
      })();
    }

    function update() {
      ticking = 0;
      var vh = innerHeight, vw = innerWidth, y = scrollY;
      var max = Math.max(1, d.documentElement.scrollHeight - vh);
      vel = vel * 0.8 + (y - lastY) * 0.2; lastY = y;
      progFill.style.transform = 'scaleX(' + clamp(y / max).toFixed(4) + ')';
      var sc = y > 24; if (sc !== navSc) { navSc = sc; body.classList.toggle('pi-scrolled', sc); }
      orbs.forEach(function (o, k) { o.style.translate = '0 ' + (y * (0.08 + k * 0.05)).toFixed(1) + 'px'; });
      if (reduce) return;

      /* hero slab: tips back + drifts as you leave, mouse adds parallax */
      mouse.x += (mouse.tx - mouse.x) * 0.1; mouse.y += (mouse.ty - mouse.y) * 0.1;
      var hs = clamp(y / (vh * 0.95));
      if (heroSlab) {
        var wide = vw >= 1020;
        heroSlab.style.transform = 'rotateY(' + ((wide ? -15 : -6) + mouse.x * 7).toFixed(2) + 'deg) rotateX(' + (5 - mouse.y * 5 + hs * 24).toFixed(2) + 'deg) translate3d(0,' + (hs * 70).toFixed(1) + 'px,0) scale(' + (1 - hs * 0.12).toFixed(4) + ')';
      }
      if (Math.abs(mouse.tx - mouse.x) > 0.004 || Math.abs(mouse.ty - mouse.y) > 0.004) req();

      /* tilt-back stage */
      var tiltMax = vw < 820 ? 8 : 22;
      lists.tilts.forEach(function (n) {
        var r = n.getBoundingClientRect(), c = r.top + r.height * 0.5;
        var te = smooth(clamp((c - vh * 0.5) / (vh * 0.55 + r.height * 0.15)));
        n.style.transform = te < 0.003 ? '' : 'perspective(1400px) rotateX(' + (tiltMax * te).toFixed(2) + 'deg) scale(' + (1 - 0.07 * te).toFixed(4) + ')';
      });

      /* words that light up */
      lists.scrubs.forEach(function (s) {
        var r = s.n.getBoundingClientRect();
        var p = clamp((vh * 0.9 - r.top) / (vh * 0.3 + r.height * 0.45)), n = s.words.length;
        s.words.forEach(function (w, i) { w.style.opacity = (0.4 + 0.6 * clamp(p * (n + 6) - i)).toFixed(3); });
      });

      /* scroll-driven marquees (+ velocity skew) */
      lists.belts.forEach(function (b) {
        var w = b.inner ? b.inner.scrollWidth / 4 : 0; if (!w) return;
        var off = (y * 0.45) % w;
        b.n.style.translate = (b.dir < 0 ? -off : off - w).toFixed(1) + 'px 0';
        b.n.style.transform = 'skewX(' + clamp(-b.dir * vel * 0.12, -9, 9).toFixed(2) + 'deg)';
      });

      /* count-ups + reveals */
      lists.counts.forEach(function (n) { if (!n.__cnt && n.getBoundingClientRect().top < vh * 0.88) startCount(n); });
      lists.rvs.forEach(function (n) { if (!n.classList.contains('in') && n.getBoundingClientRect().top < vh * 0.92) n.classList.add('in'); });

      /* bottom of page: reveal whatever the trigger lines could not reach */
      if (y >= max - 6) {
        lists.rvs.forEach(function (n) { n.classList.add('in'); });
        lists.counts.forEach(function (n) { if (!n.__cnt) startCount(n); });
        if (armed) lists.builds.forEach(function (n) { if (!n.__st) reveal(n); });
      }

      /* section builds: an agent drags a frame over each element as it comes into view */
      if (armed) {
        lists.builds.forEach(function (n) {
          if (n.__st) return;
          var r = n.getBoundingClientRect();
          if (r.bottom < 0 || vw < 820) { if (r.top < vh * 0.9) reveal(n); return; }
          if (r.top < vh * 0.82) startBuild(n);
        });
      }
    }
    function req() { if (!ticking) { ticking = 1; raf(update); } }

    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    addEventListener('load', req);
    if (hero) hero.addEventListener('pointermove', function (e) {
      if (reduce) return;
      mouse.tx = (e.clientX / innerWidth - 0.5) * 2; mouse.ty = (e.clientY / innerHeight - 0.5) * 2; req();
    }, { passive: true });
    setInterval(function () { refresh(); req(); }, 1200); /* cheap safety net: fonts, API content, tab changes */
    update();

    /* new nodes (API content, tab changes) get marked and picked up */
    var mt = 0;
    new MutationObserver(function () {
      if (mt) return;
      mt = setTimeout(function () { mt = 0; markTargets(); refresh(); req(); }, 120);
    }).observe(d.getElementById('root') || body, { childList: true, subtree: true });

    /* ---------- Opening build ---------- */
    if (reduce) { failOpen(); armed = true; return; }
    var all = lists.builds.slice();
    var fresh = scrollY < 48;
    if (!fresh) {
      all.forEach(function (n) { if (n.getBoundingClientRect().top < vh0) reveal(n); });
      body.classList.add('pi-hide'); armed = true; req(); return;
    }
    body.classList.add('pi-hide');
    scrollTo(0, 0);
    Cur.max = vw0 < 820 ? 2 : 4;
    var intro = all.filter(function (n) { return n.getBoundingClientRect().top < vh0 - 48; });
    var groups = []; for (var g = 0; g < Cur.max; g++) groups.push([]);
    intro.forEach(function (n, j) { n.__st = 1; groups[j % Cur.max].push(n); });

    var locked = true;
    function stop(e) {
      if (!locked) return;
      if (e.type === 'keydown') {
        if (['PageDown', 'PageUp', 'End', 'Home', 'ArrowDown', 'ArrowUp', ' '].indexOf(e.key) < 0) return;
        if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
      }
      e.preventDefault();
    }
    addEventListener('wheel', stop, { passive: false });
    addEventListener('touchmove', stop, { passive: false });
    addEventListener('keydown', stop);

    var corners = [[-40, -40], [vw0 + 40, -40], [vw0 + 40, vh0 + 40], [-40, vh0 + 40]];
    for (var c = 0; c < Cur.max; c++) place(c, corners[c][0], corners[c][1]);

    var status = mk('div', 'pi-status', '<span class="pulse"></span> Building your page <button type="button">Skip</button>');
    status.setAttribute('role', 'status'); body.appendChild(status);

    var finished = false;
    function finish() {
      if (finished) return; finished = true;
      Cur.skip = true;
      intro.forEach(reveal);
      [].forEach.call(d.querySelectorAll('.pi-frame'), function (f) { f.remove(); });
      for (var i = 0; i < 4; i++) { grab(i, false); showCur(i, false); Cur.busy[i] = false; }
      locked = false;
      removeEventListener('wheel', stop); removeEventListener('touchmove', stop); removeEventListener('keydown', stop);
      status.remove();
      armed = true; req();
      setTimeout(function () { Cur.skip = false; }, 160);
    }
    status.querySelector('button').addEventListener('click', finish);
    Cur.skip = false;
    Promise.race([
      Promise.all(groups.map(function (grp, i) {
        return sleep(i * 140).then(function () { return grp.reduce(function (p, n) { return p.then(function () { return dragReveal(i, n); }); }, Promise.resolve()); });
      })),
      sleep(9000)
    ]).then(function () { return sleep(220); }).then(finish);
    setTimeout(function () { if (!finished) finish(); }, 12000); /* hard failsafe */
  }

  function start() {
    body = d.body;
    boot();
    if (started) return;
    var mo = new MutationObserver(function () { boot(); if (started) mo.disconnect(); });
    mo.observe(d.getElementById('root') || body, { childList: true, subtree: true });
    setTimeout(function () { if (!started) mo.disconnect(); }, 20000);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
