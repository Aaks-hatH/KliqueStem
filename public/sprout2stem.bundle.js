/**
 * ============================================================================
 * SPROUT2STEM — BUNDLED FRONTEND
 * South Brunswick High School Chapter | React 18
 * Based on Original Site Data | Designed & Developed by Aakshat Hariharan
 * ============================================================================
 */

(async function bootstrapSprout2STEM() {
  'use strict';

  const [ReactMod, ReactDOMClientMod] = await Promise.all([
    import('https://esm.sh/react@18.3.1'),
    import('https://esm.sh/react-dom@18.3.1/client'),
  ]);

  const React = ReactMod.default || ReactMod;
  const { useState, useEffect, useRef, useMemo, useCallback, createElement: h, Fragment } = React;
  const { createRoot } = ReactDOMClientMod.default || ReactDOMClientMod;
  /* three.js is lazy-loaded after first paint (it is the heaviest dependency and only the hero art needs it) */
  let THREE = null;
  let threePromise = null;
  function loadThree() {
    if (!threePromise) threePromise = import('https://esm.sh/three@0.169.0').then((m) => (THREE = m));
    return threePromise;
  }

  /* ==========================================================================
     1. EXACT DATA FROM ORIGINAL SITE
     ========================================================================== */

  const SOCIAL_LINKS = {
    instagram: 'https://www.instagram.com/sbsprout2stem/',
    youtube: 'https://www.youtube.com/@Sprout2STEM',
    tiktok: 'https://www.tiktok.com/@sbsprout2stem',
  };

  const GOFUNDME_URL = 'https://www.gofundme.com/f/Help-sprout2stems-Funding-For-Events';
  const GOFUNDME_WIDGET = 'https://www.gofundme.com/f/Help-sprout2stems-Funding-For-Events/widget/large?attribution_id=sl%3Ad40dd733-09b2-4daa-8c4c-891d256f7cf5';

  const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'stem', label: 'STEM' },
    { id: 'chapter', label: 'Our Chapter' },
    { id: 'team', label: 'Our Leadership' },
    { id: 'events', label: 'Events' },
    { id: 'donate', label: 'Donate' },
    { id: 'contact', label: 'Contact' },
  ];

  const STEM_DISCIPLINES = [
    {
      id: 'cs',
      code: 'Roots · Code',
      rune: 'ᚲ',
      name: 'Computer Science',
      short: 'Computer Science',
      tagline: 'Programming, computational thinking, and software development.',
      description:
        'Think in steps, write them down, and watch a machine follow them. Students build algorithmic fluency, write clean code, and forge practical software tools together.',
      topics: ['Programming', 'Computational Thinking', 'Software Development', 'Algorithms', 'Student Projects'],
      diagramType: 'cs',
    },
    {
      id: 'math',
      code: 'Stem · Logic',
      rune: 'ᛗ',
      name: 'Mathematics',
      short: 'Mathematics',
      tagline: 'Mathematical reasoning, problem-solving, and mathematical exploration.',
      description:
        'Find the pattern, test whether it holds, then look for where it breaks. Our mathematics track sharpens proof-based reasoning and collaborative problem-solving.',
      topics: ['Mathematical Reasoning', 'Problem-Solving', 'Pattern Exploration', 'Quantitative Logic', 'Peer Practice'],
      diagramType: 'math',
    },
    {
      id: 'sci',
      code: 'Bloom · Discovery',
      rune: 'ᛊ',
      name: 'Science',
      short: 'Science',
      tagline: 'Exploring the natural world through scientific discovery, experimentation, and critical thinking.',
      description:
        'Ask questions, investigate the unknown, and turn curiosity into scientific understanding through structured inquiry and experimental rigor.',
      topics: ['Scientific Discovery', 'Experimentation', 'Critical Thinking', 'Empirical Inquiry', 'Natural Systems'],
      diagramType: 'sci',
    },
  ];

  const PATH_STAGES = [
    {
      num: '01',
      rune: 'ᛚ',
      title: 'LEARN',
      desc: 'Develop technical knowledge and explore new concepts.',
    },
    {
      num: '02',
      rune: 'ᛒ',
      title: 'BUILD',
      desc: 'Apply knowledge through projects, coding, and hands-on activities.',
    },
    {
      num: '03',
      rune: 'ᚲ',
      title: 'COLLABORATE',
      desc: 'Exchange ideas, work together, and create educational opportunities.',
    },
  ];

  const CHAPTER_STATS = [
    { value: '14', numeric: 14, label: 'Members', sub: 'Student innovators at SBHS' },
    { value: '4', numeric: 4, label: 'Departments', sub: 'Coding, Mathematics, Marketing & Science' },
    { value: '1', numeric: 1, label: 'Featured Chapter', sub: 'South Brunswick High School, NJ' },
  ];

  const DEPARTMENT_DESCRIPTIONS = {
    All: 'Showing all fourteen members.',
    Coding: 'Programming and software development.',
    Mathematics: 'Mathematical reasoning and problem-solving.',
    Marketing: 'Brand, social media, and chapter photography.',
    Science: 'Scientific discovery, experimentation, and critical thinking.',
  };

  const CHAPTER_DEPARTMENTS = [
    {
      tag: 'DEPT 01 // ᚲ',
      rune: 'ᚲ',
      title: 'Coding',
      desc: 'Programming and software development.',
    },
    {
      tag: 'DEPT 02 // ᛗ',
      rune: 'ᛗ',
      title: 'Mathematics',
      desc: 'Mathematical reasoning and problem-solving.',
    },
    {
      tag: 'DEPT 03 // ᚨ',
      rune: 'ᚨ',
      title: 'Marketing',
      desc: 'Brand, social media, and chapter photography.',
    },
    {
      tag: 'DEPT 04 // ᛊ',
      rune: 'ᛊ',
      title: 'Science',
      desc: 'Scientific discovery, experimentation, and critical thinking.',
    },
  ];

  const TEAM_ROSTER = [
    {
      id: 'member-01',
      name: 'Srijeet Ghosh',
      roles: [],
      departments: [],
      isPresident: true,
    },
    {
      id: 'member-02',
      name: 'Tejas Kaikala',
      roles: ['Marketing Lead', 'Social Media Coordinator'],
      departments: ['Marketing'],
      isPresident: false,
    },
    {
      id: 'member-03',
      name: 'Akshaj Priyadarshan',
      roles: ['Math Department Lead'],
      departments: ['Mathematics'],
      isPresident: false,
    },
    {
      id: 'member-04',
      name: 'Nirbhay Kandale',
      roles: ['Chapter Photographer', 'Engineering Department Lead'],
      departments: ['Marketing'],
      isPresident: false,
    },
    {
      id: 'member-05',
      name: 'Adithya Kolluri',
      roles: ['Marketing Department Lead'],
      departments: ['Marketing'],
      isPresident: false,
    },
    {
      id: 'member-06',
      name: 'Satvik Pandey',
      roles: [],
      departments: ['Coding'],
      isPresident: false,
    },
    {
      id: 'member-07',
      name: 'Sathvik Ippagunta',
      roles: ['Coding Department Lead'],
      departments: ['Coding', 'Mathematics'],
      isPresident: false,
    },
    {
      id: 'member-08',
      name: 'Almeir Rahman',
      roles: [],
      departments: ['Mathematics'],
      isPresident: false,
    },
    {
      id: 'member-09',
      name: 'Mayank Bhoyar',
      roles: [],
      departments: ['Mathematics'],
      isPresident: false,
    },
    {
      id: 'member-10',
      name: 'Oliver Merrill',
      roles: [],
      departments: ['Marketing'],
      isPresident: false,
    },
    {
      id: 'member-11',
      name: 'Kyrus Estafanous',
      roles: [],
      departments: ['Marketing'],
      isPresident: false,
    },
    {
      id: 'member-12',
      name: 'Mridul Boddu',
      roles: [],
      departments: ['Marketing'],
      isPresident: false,
    },
    {
      id: 'member-13',
      name: 'Zaid Khan',
      roles: [],
      departments: [],
      isPresident: false,
    },
    {
      id: 'member-14',
      name: 'Aadhyanth Sathish Kumar',
      roles: [],
      departments: ['Science'],
      isPresident: false,
    },
  ];

  const EVENTS_DATA = [
    {
      id: 'meeting-tbd',
      category: 'Upcoming Meetings',
      status: 'AWAITING ROOM DISPATCH',
      title: 'Meeting Schedule — TBD',
      description: 'Upcoming meeting dates and times are to be determined.',
      date: 'TBD (To Be Determined)',
      time: 'TBD (To Be Determined)',
      location: 'TBD (To Be Determined)',
      note: 'Check back soon or follow @sbsprout2stem on Instagram for room updates.',
    },
    {
      id: 'events-tbd',
      category: 'Events and Workshops',
      status: 'CURRICULUM GROWING',
      title: 'Upcoming Events and Workshops — TBD',
      description: 'Upcoming event and workshop details are to be determined.',
      date: 'TBD (To Be Determined)',
      time: 'TBD (To Be Determined)',
      location: 'TBD (To Be Determined)',
      note: 'Follow Instagram (@sbsprout2stem) for dynamic room reminders.',
    },
  ];

  const FAQ_ITEMS = [
    {
      q: 'What is Sprout2STEM?',
      a: 'An organization that promotes accessible STEM education through computer science, mathematics, science, student collaboration, workshops, and educational initiatives.',
    },
    {
      q: 'What is a chapter?',
      a: 'A school-based group of Sprout2STEM members. South Brunswick High School is our featured chapter.',
    },
    {
      q: 'Do you run workshops?',
      a: 'Workshops are part of our mission. Confirmed dates will appear in the events section, and our Instagram, YouTube and TikTok carry announcements.',
    },
    {
      q: 'How do I take part?',
      a: 'Use the application form below. You can explore coding, join mathematics activities, or help organize events.',
    },
    {
      q: 'Can I start a chapter at my school?',
      a: 'The chapter directory is built to grow. Use the application form below and choose Start a chapter at my school.',
    },
  ];

  const API_BASE = (window.CP_API || '').replace(/\/$/, '');
  let contentPromise = null;
  function loadContent() {
    if (!contentPromise) {
      contentPromise = fetch(API_BASE + '/api/content', { headers: { Accept: 'application/json' } })
        .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then((c) => {
          if (Array.isArray(c.faq) && c.faq.length) FAQ_ITEMS.splice(0, FAQ_ITEMS.length, ...c.faq);
          if (Array.isArray(c.team)) {
            CHAPTER_STATS[0].numeric = c.team.length;
            DEPARTMENT_DESCRIPTIONS.All = 'Showing all ' + c.team.length + ' members.';
          }
          return c;
        })
        .catch(() => null); /* offline or static hosting: keep the built-in content */
    }
    return contentPromise;
  }

  const Sprout2Service = {
    async getTeamRoster() {
      const c = await loadContent();
      return c && Array.isArray(c.team) ? c.team : TEAM_ROSTER;
    },
    async getStemDisciplines() {
      return STEM_DISCIPLINES;
    },
    async getChapterStats() {
      await loadContent();
      return CHAPTER_STATS;
    },
    async getEvents() {
      const c = await loadContent();
      return c && Array.isArray(c.events) ? c.events : EVENTS_DATA;
    },
    async rsvp(eventId, payload) {
      const r = await fetch(API_BASE + '/api/events/' + encodeURIComponent(eventId) + '/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Could not send your RSVP.');
      return data;
    },
    async getApplicationConfig() {
      const c = await loadContent();
      return c && c.application ? c.application : null;
    },
    async submitApplication(payload) {
      const r = await fetch(API_BASE + '/api/interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) { const e = new Error(data.error || 'Could not send. Please try again.'); e.fields = data.fields; throw e; }
      return { ok: true, ticketId: data.ticketId, receivedAt: data.receivedAt };
    },
  };

  /* ==========================================================================
     2. MOTION, SCROLL & INTERACTIVE HOOKS
     ========================================================================== */

  function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(() =>
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false
    );

    useEffect(() => {
      if (!window.matchMedia) return;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = (e) => setReduced(e.matches);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }, []);

    return reduced;
  }

  function useRevealOnScroll() {
    useEffect(() => {
      const elements = Array.from(document.querySelectorAll('.cp-reveal'));
      if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, []);
  }

  function useScrollProgress() {
    useEffect(() => {
      let ticking = false;
      let bar = null;
      const update = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
        bar = bar || document.querySelector('.cp-progress');
        if (bar) bar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
        ticking = false;
      };
      const onScroll = () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    }, []);

    return 0;
  }

  function AnimatedStatCounter({ target, duration = 1200 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const startedRef = useRef(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const run = () => {
        if (startedRef.current) return;
        startedRef.current = true;
        const startTime = performance.now();
        const step = (now) => {
          const t = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setCount(Math.round(eased * target));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };

      if (!('IntersectionObserver' in window)) {
        run();
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) {
            run();
            io.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      io.observe(el);
      return () => io.disconnect();
    }, [target, duration]);

    return h('span', { ref }, count);
  }

  function SpotlightCard({ className = '', style = {}, children, ...rest }) {
    const cardRef = useRef(null);

    const handleMouseMove = useCallback((e) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', x + 'px');
      el.style.setProperty('--my', y + 'px');
    }, []);

    return h(
      'div',
      {
        ref: cardRef,
        className: 'cp-card ' + className,
        style,
        onMouseMove: handleMouseMove,
        ...rest,
      },
      children
    );
  }

  function getInitials(name) {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  /* ==========================================================================
     3. THREE.JS NORSE CELESTIAL ASTROLABE & VOLUMETRIC FORGE HERO
     ========================================================================== */

  function createRuneRingTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0, 'rgba(200, 245, 66, 0.25)');
    grad.addColorStop(0.25, 'rgba(255, 216, 77, 0.9)');
    grad.addColorStop(0.5, 'rgba(255, 244, 210, 1)');
    grad.addColorStop(0.75, 'rgba(255, 216, 77, 0.9)');
    grad.addColorStop(1, 'rgba(200, 245, 66, 0.25)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.lineTo(canvas.width, 22);
    ctx.moveTo(0, canvas.height - 22);
    ctx.lineTo(canvas.width, canvas.height - 22);
    ctx.stroke();

    const runes = ' ᚢ  ᚦ  ᚨ  ᚱ  ᚲ  ᚷ  ᚹ  ᚺ  ᚾ  ᛁ  ᛃ  ᛇ  ᛈ  ᛉ  ᛊ  ᛏ  ᛒ  ᛖ  ᛗ  ᛚ  ᛜ  ᛞ  ᛟ';
    ctx.font = '700 42px "Cinzel", Georgia, serif';
    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(255, 216, 77, 0.85)';
    ctx.shadowBlur = 14;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(runes, canvas.width / 2, canvas.height / 2 + 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(2, 1);
    return tex;
  }

  function createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(255, 248, 220, 1)');
    gradient.addColorStop(0.22, 'rgba(255, 216, 77, 0.85)');
    gradient.addColorStop(0.55, 'rgba(200, 245, 66, 0.25)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);

    return new THREE.CanvasTexture(canvas);
  }

  function HeroThreeCanvas({ reducedMotion }) {
    return null; /* hero art replaced by the spatial 3D canvas in fx.js */
    const mountRef = useRef(null);

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;
      let cancelled = false;
      let cleanup = null;
      const start = () => {
        loadThree().then(() => { if (!cancelled) cleanup = initScene(container); }).catch(() => {});
      };
      /* wait for the page to finish loading and the browser to go idle before touching WebGL */
      let idleId, timerId;
      const kick = () => {
        if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(start, { timeout: 2500 });
        else timerId = setTimeout(start, 400);
      };
      if (document.readyState === 'complete') kick(); else window.addEventListener('load', kick, { once: true });
      return () => {
        cancelled = true;
        window.removeEventListener('load', kick);
        if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
        if (timerId) clearTimeout(timerId);
        if (cleanup) cleanup();
      };

      function initScene(container) {
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: window.devicePixelRatio <= 1,
          alpha: true,
          powerPreference: 'default',
        });
      } catch (err) {
        return;
      }

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
      camera.position.set(0, 0, 12.6);

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
      scene.add(ambientLight);

      const forgeKeyLight = new THREE.PointLight(0xe0c58a, 4.2, 34);
      forgeKeyLight.position.set(5, 4, 6);
      scene.add(forgeKeyLight);

      const amberRimLight = new THREE.PointLight(0xd98a1c, 3.0, 30);
      amberRimLight.position.set(-5, -4, 5);
      scene.add(amberRimLight);

      const relicGroup = new THREE.Group();
      relicGroup.position.set(width > 960 ? 3.25 : 0, width > 960 ? 0.05 : -0.35, 0);
      relicGroup.scale.setScalar(width > 960 ? 1 : 0.78);
      scene.add(relicGroup);

      // 1. Volumetric Core Halo Sprite
      const glowTex = createGlowTexture();
      const haloMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xe0c58a,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const coreHalo = new THREE.Sprite(haloMat);
      coreHalo.scale.set(7.5, 7.5, 1);
      relicGroup.add(coreHalo);

      // 2. Inner Forged Runestone Crystal Core
      const coreGeo = new THREE.OctahedronGeometry(1.05, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xffe270,
        emissive: 0x8a5c08,
        emissiveIntensity: 0.9,
        metalness: 0.88,
        roughness: 0.16,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      relicGroup.add(coreMesh);

      // 3. Precision Geodesic Energy Lattice
      const cageGeo = new THREE.IcosahedronGeometry(2.15, 1);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0xc9a45c,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
      });
      const cageMesh = new THREE.Mesh(cageGeo, cageMat);
      relicGroup.add(cageMesh);

      // 4. Three Precision Gyroscopic Astrolabe Rings
      const ringSpecs = [
        { radius: 2.75, tube: 0.026, rot: [0.65, 0.3, 0.1], color: 0xe0c58a },
        { radius: 3.35, tube: 0.022, rot: [-0.85, 0.5, -0.25], color: 0xc9a45c },
        { radius: 3.95, tube: 0.018, rot: [0.25, -0.7, 0.55], color: 0xa98745 },
      ];
      const gyroRings = ringSpecs.map((spec) => {
        const g = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 140);
        const m = new THREE.MeshStandardMaterial({
          color: spec.color,
          emissive: 0x5c3e05,
          metalness: 0.86,
          roughness: 0.22,
        });
        const mesh = new THREE.Mesh(g, m);
        mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
        relicGroup.add(mesh);
        return { mesh, geo: g, mat: m };
      });

      // 5. Glowing Elder Futhark Runic Band
      const runeTex = createRuneRingTexture();
      const runeBandGeo = new THREE.CylinderGeometry(3.05, 3.05, 0.44, 72, 1, true);
      const runeBandMat = new THREE.MeshBasicMaterial({
        map: runeTex,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const runeBand = new THREE.Mesh(runeBandGeo, runeBandMat);
      runeBand.rotation.set(0.36, 0, -0.24);
      relicGroup.add(runeBand);

      // 6. Orbiting Golden Rune Nodes
      const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xfff0b3,
        emissive: 0xb88214,
        metalness: 0.8,
        roughness: 0.15,
      });
      const nodes = [];
      for (let i = 0; i < 10; i++) {
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        const angle = (i / 10) * Math.PI * 2;
        const radius = 3.35;
        node.userData = { angle, radius, speed: 0.28, tilt: ((i % 3) - 1) * 0.45 };
        relicGroup.add(node);
        nodes.push(node);
      }

      // 7. Rising Golden Forge Embers
      const particleCount = 420;
      const positions = new Float32Array(particleCount * 3);
      const speeds = new Float32Array(particleCount);
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 24;
        positions[i3 + 1] = (Math.random() - 0.5) * 16;
        positions[i3 + 2] = (Math.random() - 0.5) * 12 - 2;
        speeds[i] = 0.25 + Math.random() * 0.65;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        size: 0.16,
        map: glowTex,
        color: 0xe0c58a,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
      const onPointerMove = (e) => {
        pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        relicGroup.position.x = w > 960 ? 3.25 : 0;
        relicGroup.scale.setScalar(w > 960 ? 1 : 0.78);
      };
      window.addEventListener('resize', onResize);

      let frameId = null;
      let inView = true;
      const clock = new THREE.Clock();

      const renderFrame = () => {
        frameId = null;
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        pointer.x += (pointer.targetX - pointer.x) * 0.06;
        pointer.y += (pointer.targetY - pointer.y) * 0.06;

        forgeKeyLight.position.x = 5 + pointer.x * 3.5;
        forgeKeyLight.position.y = 4 + pointer.y * 3.0;

        if (!reducedMotion) {
          const scrollRatio = Math.min(window.scrollY / (window.innerHeight || 1), 1.5);
          relicGroup.rotation.y = pointer.x * 0.25;
          relicGroup.rotation.x = -pointer.y * 0.18;
          relicGroup.position.y = (window.innerWidth > 960 ? 0.05 : -0.35) - scrollRatio * 1.1 + Math.sin(elapsed * 1.1) * 0.12;

          coreMesh.rotation.y = elapsed * 0.55;
          coreMesh.rotation.x = elapsed * 0.32;
          const pulse = 1 + Math.sin(elapsed * 2.4) * 0.06;
          coreMesh.scale.setScalar(pulse);
          coreHalo.scale.setScalar(7.4 + Math.sin(elapsed * 2.4) * 0.6);

          cageMesh.rotation.y = -elapsed * 0.14;
          cageMesh.rotation.z = elapsed * 0.09;

          gyroRings[0].mesh.rotation.x += dt * 0.34;
          gyroRings[0].mesh.rotation.y += dt * 0.22;
          gyroRings[1].mesh.rotation.y -= dt * 0.28;
          gyroRings[1].mesh.rotation.z += dt * 0.18;
          gyroRings[2].mesh.rotation.x -= dt * 0.16;
          gyroRings[2].mesh.rotation.z -= dt * 0.24;

          runeBand.rotation.y = elapsed * 0.26;

          nodes.forEach((node, idx) => {
            const a = node.userData.angle + elapsed * node.userData.speed;
            node.position.x = Math.cos(a) * node.userData.radius;
            node.position.z = Math.sin(a) * node.userData.radius;
            node.position.y = Math.sin(a * 2 + idx) * node.userData.tilt;
            node.rotation.y = elapsed * 1.4;
          });

          const posAttr = particleGeo.attributes.position;
          for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            posAttr.array[i3 + 1] += speeds[i] * dt;
            posAttr.array[i3] += Math.sin(elapsed * 0.7 + i) * 0.003;
            if (posAttr.array[i3 + 1] > 8) {
              posAttr.array[i3 + 1] = -8;
            }
          }
          posAttr.needsUpdate = true;
        }

        renderer.render(scene, camera);
        if (!reducedMotion && inView && !document.hidden) {
          frameId = requestAnimationFrame(renderFrame);
        }
      };

      /* Only render while the hero is on screen and the tab is visible */
      const wake = () => {
        if (!reducedMotion && inView && !document.hidden && !frameId) {
          clock.getDelta();
          frameId = requestAnimationFrame(renderFrame);
        }
      };
      let heroIO = null;
      if ('IntersectionObserver' in window) {
        heroIO = new IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; wake(); }, { rootMargin: '80px' });
        heroIO.observe(container);
      }
      document.addEventListener('visibilitychange', wake);

      renderFrame();

      return () => {
        if (frameId) cancelAnimationFrame(frameId);
        if (heroIO) heroIO.disconnect();
        document.removeEventListener('visibilitychange', wake);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        coreGeo.dispose();
        coreMat.dispose();
        cageGeo.dispose();
        cageMat.dispose();
        gyroRings.forEach((r) => {
          r.geo.dispose();
          r.mat.dispose();
        });
        runeBandGeo.dispose();
        runeBandMat.dispose();
        if (runeTex) runeTex.dispose();
        if (glowTex) glowTex.dispose();
        haloMat.dispose();
        nodeGeo.dispose();
        nodeMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
      }
    }, [reducedMotion]);

    return h('div', { ref: mountRef, className: 'cp-hero__canvas', 'aria-hidden': 'true' });
  }

  /* ==========================================================================
     4. VIKING SHIELD EMBLEM & ANIMATED TELEMETRY ILLUSTRATIONS
     ========================================================================== */

  function VikingShieldLogo() {
    return h('div', { className: 'cp-brand__mark', 'aria-hidden': 'true' },
      h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' },
        h('path', { d: 'M12 21V12', stroke: '#052e16', strokeWidth: '2.2', strokeLinecap: 'round' }),
        h('path', { d: 'M12 13.5C12 8.8 8.6 6.2 3.8 6.2c0 4.6 3 7.5 8.2 7.3z', fill: '#052e16' }),
        h('path', { d: 'M12 11.5c0-4.2 2.9-6.9 8.2-6.9 0 4.6-3.2 7.2-8.2 6.9z', fill: '#052e16' })));
  }

  function AboutVegvisirSchematic() {
    const [activeNode, setActiveNode] = useState(0);
    const nodes = [
      { x: 220, y: 42, label: 'CODING', detail: 'Algorithms & Software' },
      { x: 368, y: 165, label: 'BUILD // LAB', detail: 'Hands-On Projects & Prototyping' },
      { x: 220, y: 288, label: 'MATH', detail: 'Proofs & Quantitative Logic' },
      { x: 72, y: 165, label: 'SCIENCE', detail: 'Empirical Discovery & Inquiry' },
    ];

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveNode((prev) => (prev + 1) % nodes.length);
      }, 2600);
      return () => clearInterval(timer);
    }, []);

    return h(
      SpotlightCard,
      { className: 'cp-schematic-box' },
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
            fontFamily: 'var(--cp-font-mono)',
            fontSize: '0.72rem',
            color: 'var(--cp-gold)',
          },
        },
        h('span', null, 'SPROUT // LIVE MAP'),
        h('span', { style: { color: 'var(--cp-yellow)' } }, nodes[activeNode].detail)
      ),
      h(
        'svg',
        {
          viewBox: '0 0 440 330',
          width: '100%',
          style: { height: 'auto' },
          role: 'img',
          'aria-label': 'Interactive STEM compass diagram',
        },
        h(
          'defs',
          null,
          h(
            'radialGradient',
            { id: 'cpCompassGlow', cx: '50%', cy: '50%', r: '50%' },
            h('stop', { offset: '0%', stopColor: 'rgba(255, 216, 77, 0.28)' }),
            h('stop', { offset: '65%', stopColor: 'rgba(200, 245, 66, 0.06)' }),
            h('stop', { offset: '100%', stopColor: 'rgba(0, 0, 0, 0)' })
          ),
          h(
            'linearGradient',
            { id: 'cpVikingGold', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: '#C89624' }),
            h('stop', { offset: '50%', stopColor: '#8ff0b4' }),
            h('stop', { offset: '100%', stopColor: '#2fd870' })
          )
        ),
        h('circle', { cx: 220, cy: 165, r: 150, fill: 'url(#cpCompassGlow)' }),
        // Rotating Outer Runic Track
        h(
          'g',
          { className: 'cp-svg-spin-slow', style: { transformOrigin: '220px 165px' } },
          h('circle', {
            cx: 220,
            cy: 165,
            r: 124,
            stroke: 'rgba(47, 216, 112,0.34)',
            strokeWidth: 1.2,
            strokeDasharray: '8 6',
            fill: 'none',
          }),
          h('circle', {
            cx: 220,
            cy: 165,
            r: 92,
            stroke: 'rgba(143, 240, 180,0.2)',
            strokeWidth: 1,
            strokeDasharray: '2 8',
            fill: 'none',
          })
        ),
        // Animated Energy Spokes
        h('line', { x1: 220, y1: 42, x2: 220, y2: 288, stroke: 'rgba(47, 216, 112,0.25)', strokeWidth: 1.4 }),
        h('line', { x1: 72, y1: 165, x2: 368, y2: 165, stroke: 'rgba(47, 216, 112,0.25)', strokeWidth: 1.4 }),
        h('line', {
          x1: 220,
          y1: 42,
          x2: 220,
          y2: 288,
          stroke: '#8ff0b4',
          strokeWidth: 1.6,
          className: 'cp-svg-flow',
        }),
        h('line', {
          x1: 72,
          y1: 165,
          x2: 368,
          y2: 165,
          stroke: '#8ff0b4',
          strokeWidth: 1.6,
          className: 'cp-svg-flow',
        }),
        h('line', { x1: 136, y1: 81, x2: 304, y2: 249, stroke: 'rgba(255,255,255,0.12)', strokeWidth: 1 }),
        h('line', { x1: 304, y1: 81, x2: 136, y2: 249, stroke: 'rgba(255,255,255,0.12)', strokeWidth: 1 }),
        // Center Hex Shield
        h('polygon', {
          points: '220,118 262,141.5 262,188.5 220,212 178,188.5 178,141.5',
          fill: 'rgba(14, 12, 9, 0.92)',
          stroke: 'url(#cpVikingGold)',
          strokeWidth: 2.2,
        }),
        h('text', { x: 220, y: 161, textAnchor: 'middle', fill: '#FFFFFF', fontSize: 8.6, fontFamily: 'Fraunces', fontWeight: 800 }, 'SPROUT2STEM'),
        h('text', { x: 220, y: 178, textAnchor: 'middle', fill: '#8ff0b4', fontSize: 9, fontFamily: 'DM Mono' }, 'SBHS • STEM'),
        // Interactive Cardinal Nodes
        nodes.map((node, idx) => {
          const isHot = idx === activeNode;
          return h(
            'g',
            {
              key: idx,
              style: { cursor: 'pointer' },
              onMouseEnter: () => setActiveNode(idx),
              onClick: () => setActiveNode(idx),
            },
            h('rect', {
              x: node.x - 54,
              y: node.y - 16,
              width: 108,
              height: 32,
              rx: 8,
              fill: isHot ? 'rgba(200, 245, 66, 0.24)' : '#0E0C09',
              stroke: isHot ? '#8ff0b4' : 'rgba(47, 216, 112,0.55)',
              strokeWidth: isHot ? 1.8 : 1.2,
            }),
            h(
              'text',
              {
                x: node.x,
                y: node.y + 4,
                textAnchor: 'middle',
                fill: isHot ? '#FFFFFF' : '#8ff0b4',
                fontSize: 10,
                fontFamily: 'DM Mono',
                fontWeight: 700,
              },
              node.label
            )
          );
        })
      ),
      h(
        'div',
        {
          style: {
            marginTop: '10px',
            paddingTop: '12px',
            borderTop: '1px solid var(--cp-border)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            color: 'var(--cp-muted)',
          },
        },
        h('span', null, 'Learn → Build → Collaborate'),
        h('span', { style: { color: 'var(--cp-yellow)', fontFamily: 'var(--cp-font-mono)' } }, '✿ ❀ ✿ ❀ ✿')
      )
    );
  }

  function StemIllustration({ type }) {
    if (type === 'cs') {
      return h(
        'div',
        { className: 'cp-visual-frame' },
        h(
          'svg',
          { viewBox: '0 0 360 250', width: '100%', style: { height: 'auto' }, role: 'img', 'aria-label': 'Computer Science Compiler Telemetry' },
          h(
            'defs',
            null,
            h(
              'linearGradient',
              { id: 'csTermBg', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
              h('stop', { offset: '0%', stopColor: '#14120D' }),
              h('stop', { offset: '100%', stopColor: '#0A0907' })
            )
          ),
          h('rect', { x: 16, y: 16, width: 328, height: 218, rx: 14, fill: 'url(#csTermBg)', stroke: 'rgba(47, 216, 112,0.45)', strokeWidth: 1.4 }),
          h('line', { x1: 16, y1: 48, x2: 344, y2: 48, stroke: 'rgba(47, 216, 112,0.2)' }),
          h('circle', { cx: 34, cy: 32, r: 4.5, fill: '#2fd870' }),
          h('circle', { cx: 49, cy: 32, r: 4.5, fill: 'rgba(47, 216, 112,0.45)' }),
          h('circle', { cx: 64, cy: 32, r: 4.5, fill: 'rgba(47, 216, 112,0.22)' }),
          h('text', { x: 326, y: 36, textAnchor: 'end', fill: '#2fd870', fontSize: 10, fontFamily: 'DM Mono' }, 'SPROUT_01 // ALGO.JS'),
          h('text', { x: 34, y: 78, fill: '#8ff0b4', fontSize: 12, fontFamily: 'DM Mono' }, 'async function growSolution(input) {'),
          h('text', { x: 50, y: 103, fill: '#F5F2EB', fontSize: 11.5, fontFamily: 'DM Mono' }, 'const ast = parseSteps(input);'),
          h('text', { x: 50, y: 127, fill: '#A8A194', fontSize: 11.5, fontFamily: 'DM Mono' }, 'const optimized = reduceGraph(ast);'),
          h('text', { x: 50, y: 151, fill: '#8ff0b4', fontSize: 11.5, fontFamily: 'DM Mono' }, 'return deployToChapter(optimized);'),
          h('text', { x: 34, y: 175, fill: '#8ff0b4', fontSize: 12, fontFamily: 'DM Mono' }, '}'),
          h('rect', { x: 34, y: 192, width: 292, height: 26, rx: 6, fill: 'rgba(47, 216, 112,0.12)', stroke: 'rgba(143, 240, 180,0.35)' }),
          h('circle', { cx: 50, cy: 205, r: 4, fill: '#8ff0b4', className: 'cp-svg-pulse' }),
          h('text', { x: 62, y: 209, fill: '#8ff0b4', fontSize: 10, fontFamily: 'DM Mono', fontWeight: 700 }, 'BUILD PASSED • O(N LOG N) VERIFIED')
        )
      );
    }

    if (type === 'math') {
      return h(
        'div',
        { className: 'cp-visual-frame' },
        h(
          'svg',
          { viewBox: '0 0 360 250', width: '100%', style: { height: 'auto' }, role: 'img', 'aria-label': 'Mathematics Harmonic Geometry' },
          h('rect', { x: 16, y: 16, width: 328, height: 218, rx: 14, fill: '#0D0B08', stroke: 'rgba(47, 216, 112,0.4)', strokeWidth: 1.4 }),
          h('line', { x1: 36, y1: 125, x2: 324, y2: 125, stroke: 'rgba(255,255,255,0.16)', strokeWidth: 1 }),
          h('line', { x1: 180, y1: 32, x2: 180, y2: 218, stroke: 'rgba(255,255,255,0.16)', strokeWidth: 1 }),
          h('circle', { cx: 180, cy: 125, r: 66, fill: 'none', stroke: 'rgba(47, 216, 112,0.3)', strokeWidth: 1.2, strokeDasharray: '4 4' }),
          h('path', {
            d: 'M 36 125 C 84 35, 132 35, 180 125 C 228 215, 276 215, 324 125',
            fill: 'none',
            stroke: 'rgba(47, 216, 112,0.35)',
            strokeWidth: 2,
          }),
          h('path', {
            d: 'M 36 125 C 84 35, 132 35, 180 125 C 228 215, 276 215, 324 125',
            fill: 'none',
            stroke: '#8ff0b4',
            strokeWidth: 2.6,
            className: 'cp-svg-flow',
          }),
          h('circle', { cx: 108, cy: 58, r: 5, fill: '#8ff0b4', className: 'cp-svg-pulse' }),
          h('circle', { cx: 180, cy: 125, r: 5, fill: '#FFFFFF' }),
          h('circle', { cx: 252, cy: 192, r: 5, fill: '#8ff0b4', className: 'cp-svg-pulse' }),
          h('text', { x: 34, y: 40, fill: '#8ff0b4', fontSize: 10.5, fontFamily: 'DM Mono' }, '// HARMONIC PROOF & INVARIANTS')
        )
      );
    }

    if (type === 'eng') {
      return h(
        'div',
        { className: 'cp-visual-frame' },
        h(
          'svg',
          { viewBox: '0 0 360 250', width: '100%', style: { height: 'auto' }, role: 'img', 'aria-label': 'Engineering Structural Truss Blueprint' },
          h('rect', { x: 16, y: 16, width: 328, height: 218, rx: 14, fill: '#0D0B08', stroke: 'rgba(47, 216, 112,0.4)', strokeWidth: 1.4 }),
          h(
            'g',
            { className: 'cp-svg-spin-slow', style: { transformOrigin: '180px 128px' } },
            h('circle', { cx: 180, cy: 128, r: 78, fill: 'none', stroke: 'rgba(47, 216, 112,0.28)', strokeWidth: 1.2, strokeDasharray: '10 6' })
          ),
          h('polygon', {
            points: '180,52 246,90 246,166 180,204 114,166 114,90',
            fill: 'rgba(47, 216, 112,0.08)',
            stroke: '#2fd870',
            strokeWidth: 2,
          }),
          h('line', { x1: 114, y1: 90, x2: 246, y2: 166, stroke: '#8ff0b4', strokeWidth: 1.5, className: 'cp-svg-flow' }),
          h('line', { x1: 246, y1: 90, x2: 114, y2: 166, stroke: '#8ff0b4', strokeWidth: 1.5, className: 'cp-svg-flow' }),
          h('line', { x1: 180, y1: 52, x2: 180, y2: 204, stroke: 'rgba(143, 240, 180,0.5)', strokeWidth: 1.4 }),
          h('circle', { cx: 180, cy: 128, r: 16, fill: '#12100C', stroke: '#8ff0b4', strokeWidth: 2 }),
          h('circle', { cx: 180, cy: 128, r: 5, fill: '#8ff0b4', className: 'cp-svg-pulse' }),
          h('text', { x: 34, y: 40, fill: '#8ff0b4', fontSize: 10.5, fontFamily: 'DM Mono' }, '// LOAD-BEARING PROTOTYPE CAD')
        )
      );
    }

    if (type === 'tech') {
      return h(
        'div',
        { className: 'cp-visual-frame' },
        h(
          'svg',
          { viewBox: '0 0 360 250', width: '100%', style: { height: 'auto' }, role: 'img', 'aria-label': 'Technology Distributed Mesh' },
          h('rect', { x: 16, y: 16, width: 328, height: 218, rx: 14, fill: '#0D0B08', stroke: 'rgba(47, 216, 112,0.4)', strokeWidth: 1.4 }),
          [
            { x1: 136, y1: 108, x2: 68, y2: 68 },
            { x1: 224, y1: 108, x2: 292, y2: 68 },
            { x1: 136, y1: 148, x2: 68, y2: 188 },
            { x1: 224, y1: 148, x2: 292, y2: 188 },
          ].map((edge, i) =>
            h(
              Fragment,
              { key: i },
              h('line', { x1: edge.x1, y1: edge.y1, x2: edge.x2, y2: edge.y2, stroke: 'rgba(47, 216, 112,0.28)', strokeWidth: 1.6 }),
              h('line', { x1: edge.x1, y1: edge.y1, x2: edge.x2, y2: edge.y2, stroke: '#8ff0b4', strokeWidth: 1.8, className: 'cp-svg-flow' }),
              h('circle', { cx: edge.x2, cy: edge.y2, r: 12, fill: '#14110C', stroke: '#8ff0b4', strokeWidth: 1.8 }),
              h('circle', { cx: edge.x2, cy: edge.y2, r: 4, fill: '#8ff0b4', className: 'cp-svg-pulse' })
            )
          ),
          h('rect', { x: 134, y: 94, width: 92, height: 68, rx: 12, fill: 'rgba(47, 216, 112,0.16)', stroke: '#8ff0b4', strokeWidth: 2 }),
          h('text', { x: 180, y: 125, textAnchor: 'middle', fill: '#FFFFFF', fontSize: 11, fontFamily: 'DM Mono', fontWeight: 700 }, 'CORE // ᛏ'),
          h('text', { x: 180, y: 143, textAnchor: 'middle', fill: '#8ff0b4', fontSize: 9, fontFamily: 'DM Mono' }, 'ACTIVE MESH'),
          h('text', { x: 34, y: 40, fill: '#8ff0b4', fontSize: 10.5, fontFamily: 'DM Mono' }, '// EMERGING SYSTEMS TOPOLOGY')
        )
      );
    }

    return h(
      'div',
      { className: 'cp-visual-frame' },
      h(
        'svg',
        { viewBox: '0 0 360 250', width: '100%', style: { height: 'auto' }, role: 'img', 'aria-label': 'Science Quantum Orbital Model' },
        h('rect', { x: 16, y: 16, width: 328, height: 218, rx: 14, fill: '#0D0B08', stroke: 'rgba(47, 216, 112,0.4)', strokeWidth: 1.4 }),
        h('ellipse', { cx: 180, cy: 130, rx: 104, ry: 36, transform: 'rotate(-26 180 130)', fill: 'none', stroke: '#2fd870', strokeWidth: 1.6, className: 'cp-svg-flow' }),
        h('ellipse', { cx: 180, cy: 130, rx: 104, ry: 36, transform: 'rotate(26 180 130)', fill: 'none', stroke: 'rgba(143, 240, 180,0.75)', strokeWidth: 1.6, className: 'cp-svg-flow' }),
        h('ellipse', { cx: 180, cy: 130, rx: 36, ry: 92, fill: 'none', stroke: 'rgba(255,255,255,0.28)', strokeWidth: 1.3 }),
        h('circle', { cx: 180, cy: 130, r: 22, fill: 'rgba(143, 240, 180,0.18)', className: 'cp-svg-pulse' }),
        h('circle', { cx: 180, cy: 130, r: 11, fill: '#8ff0b4' }),
        h('text', { x: 34, y: 40, fill: '#8ff0b4', fontSize: 10.5, fontFamily: 'DM Mono' }, '// EMPIRICAL DISCOVERY LAB')
      )
    );
  }

  /* ==========================================================================
     5. NORSE CYBER-FORGE GLASSMORPHIC STYLES & KEYFRAME ANIMATIONS
     ========================================================================== */

  function ensureVikingStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('cp-viking-styles')) return;

    if (!document.getElementById('cp-viking-fonts')) {
      const fontLink = document.createElement('link');
      fontLink.id = 'cp-viking-fonts';
      fontLink.rel = 'stylesheet';
      fontLink.href =
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(fontLink);
    }

    const style = document.createElement('style');
    style.id = 'cp-viking-styles';
    style.textContent = `
      :root {
        --cp-bg: #060608;
        --cp-bg-elev: #0E0D10;
        --cp-bg-card: rgba(17, 15, 13, 0.76);
        --cp-gold: #2fd870;
        --cp-yellow: #8ff0b4;
        --cp-text: #F7F4ED;
        --cp-muted: #A69F92;
        --cp-border: rgba(200, 245, 66, 0.2);
        --cp-border-strong: rgba(255, 216, 77, 0.58);
        --cp-font-display: 'Cinzel', Georgia, serif;
        --cp-font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        --cp-font-mono: 'DM Mono', ui-monospace, monospace;
      }

      *, *::before, *::after { box-sizing: border-box; }
      html { scroll-behavior: smooth; background: var(--cp-bg); color: var(--cp-text); }
      body {
        margin: 0;
        font-family: var(--cp-font-sans);
        background-color: var(--cp-bg);
        background-image:
          radial-gradient(circle at 82% 8%, rgba(200, 245, 66, 0.14), transparent 38%),
          radial-gradient(circle at 14% 36%, rgba(196, 136, 28, 0.08), transparent 44%),
          radial-gradient(circle at 85% 74%, rgba(200, 245, 66, 0.08), transparent 42%),
          linear-gradient(rgba(200, 245, 66, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(200, 245, 66, 0.03) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 100% 100%, 64px 64px, 64px 64px;
        color: var(--cp-text);
        line-height: 1.65;
        overflow-x: hidden;
        -webkit-font-smoothing: antialiased;
      }

      /* Keyframe Animations */
      @keyframes cpHeroRise {
        0% { opacity: 0; transform: translateY(26px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes cpSpinSlow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes cpDashFlow {
        to { stroke-dashoffset: -36; }
      }
      @keyframes cpPulseGlow {
        0%, 100% { opacity: 0.65; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.18); }
      }
      @keyframes cpFloatCard {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-5px); }
      }
      @keyframes cpPanelFade {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .cp-svg-spin-slow { animation: cpSpinSlow 38s linear infinite; }
      .cp-svg-flow { stroke-dasharray: 8 10; animation: cpDashFlow 1.6s linear infinite; }
      .cp-svg-pulse { transform-box: fill-box; transform-origin: center; animation: cpPulseGlow 2.4s ease-in-out infinite; }
      .cp-panel-enter { animation: cpPanelFade 0.38s cubic-bezier(0.22, 1, 0.36, 1) both; }

      /* Scroll Progress Bar */
      .cp-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 2.5px;
        background: linear-gradient(90deg, #C89624, #8ff0b4, #FFF4D2);
        box-shadow: 0 0 12px rgba(255, 216, 77, 0.85);
        z-index: 100;
        transform-origin: left center;
        pointer-events: none;
      }

      .cp-container { width: min(1180px, calc(100% - 2.5rem)); margin: 0 auto; }
      .cp-section { padding: 6rem 0; position: relative; border-top: 1px solid rgba(200, 245, 66, 0.12); }
      .cp-eyebrow {
        font-family: var(--cp-font-mono);
        font-size: 0.75rem;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--cp-gold);
        margin-bottom: 0.65rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }
      .cp-heading {
        font-family: var(--cp-font-display);
        font-size: clamp(2rem, 3.8vw, 3rem);
        font-weight: 900;
        line-height: 1.14;
        margin: 0 0 1rem;
        background: linear-gradient(180deg, #FFFFFF 30%, #E8DFC8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        letter-spacing: 0.025em;
      }
      .cp-lead { color: var(--cp-muted); font-size: 1.06rem; max-width: 64ch; margin: 0 0 2.4rem; }

      /* Scroll Reveal */
      .cp-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .cp-reveal.is-visible { opacity: 1; transform: translateY(0); }

      /* Navbar */
      .cp-nav {
        position: sticky;
        top: 0;
        z-index: 50;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        background: rgba(6, 6, 8, 0.8);
        border-bottom: 1px solid var(--cp-border);
      }
      .cp-nav__inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 4.65rem;
        gap: 1rem;
      }
      .cp-brand { display: inline-flex; align-items: center; gap: 0.8rem; text-decoration: none; color: #FFF; }
      .cp-brand__mark {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 0.65rem;
        display: grid;
        place-items: center;
        background: linear-gradient(145deg, rgba(200, 245, 66, 0.2), rgba(200, 245, 66, 0.05));
        border: 1px solid var(--cp-border-strong);
        box-shadow: 0 0 20px rgba(200, 245, 66, 0.18);
        transition: transform 0.3s ease;
      }
      .cp-brand:hover .cp-brand__mark { transform: rotate(-6deg) scale(1.06); }
      .cp-brand__title { font-family: var(--cp-font-display); font-weight: 900; font-size: 1.05rem; letter-spacing: 0.06em; }
      .cp-brand__sub { display: block; font-family: var(--cp-font-mono); font-size: 0.64rem; color: var(--cp-gold); letter-spacing: 0.12em; }
      .cp-nav__links { display: flex; align-items: center; gap: 1.45rem; list-style: none; margin: 0; padding: 0; }
      .cp-nav__link {
        position: relative;
        color: var(--cp-muted);
        text-decoration: none;
        font-size: 0.88rem;
        font-weight: 500;
        padding: 0.35rem 0;
        transition: color 0.25s ease;
      }
      .cp-nav__link::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 2px;
        background: var(--cp-yellow);
        transform: scaleX(0);
        transform-origin: right;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .cp-nav__link:hover, .cp-nav__link.is-active { color: var(--cp-yellow); }
      .cp-nav__link.is-active::after, .cp-nav__link:hover::after { transform: scaleX(1); transform-origin: left; }
      .cp-nav__toggle {
        display: none;
        background: rgba(200, 245, 66, 0.1);
        border: 1px solid var(--cp-border-strong);
        color: var(--cp-yellow);
        padding: 0.48rem 0.85rem;
        border-radius: 0.55rem;
        font-family: var(--cp-font-mono);
        font-size: 0.78rem;
        cursor: pointer;
      }

      /* Buttons */
      .cp-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.55rem;
        padding: 0.85rem 1.55rem;
        border-radius: 0.65rem;
        font-family: var(--cp-font-mono);
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 0.07em;
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
      }
      .cp-btn:hover { transform: translateY(-2px); }
      .cp-btn:active { transform: translateY(0); }
      .cp-btn--gold {
        background: linear-gradient(135deg, #2fd870 0%, #8ff0b4 55%, #F0C44B 100%);
        color: #120E05;
        box-shadow: 0 10px 28px rgba(200, 245, 66, 0.3);
      }
      .cp-btn--gold:hover { box-shadow: 0 14px 36px rgba(255, 216, 77, 0.45); }
      .cp-btn--outline {
        background: rgba(200, 245, 66, 0.07);
        border-color: var(--cp-border-strong);
        color: var(--cp-yellow);
        backdrop-filter: blur(8px);
      }
      .cp-btn--outline:hover { background: rgba(200, 245, 66, 0.16); border-color: var(--cp-yellow); }

      /* Hero */
      .cp-hero {
        position: relative;
        min-height: calc(100vh - 4.65rem);
        display: flex;
        align-items: center;
        overflow: hidden;
        padding: 5rem 0;
      }
      .cp-hero::after {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 26% 50%, rgba(6, 6, 8, 0.82) 0%, rgba(6, 6, 8, 0.35) 55%, transparent 100%);
        z-index: 1;
        pointer-events: none;
      }
      .cp-hero__canvas { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
      .cp-hero__content { position: relative; z-index: 2; max-width: 630px; }
      .cp-hero__stagger-1 { animation: cpHeroRise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both; }
      .cp-hero__stagger-2 { animation: cpHeroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both; }
      .cp-hero__stagger-3 { animation: cpHeroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.32s both; }
      .cp-hero__stagger-4 { animation: cpHeroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.44s both; }

      .cp-hero__badge {
        display: inline-flex;
        align-items: center;
        gap: 0.65rem;
        padding: 0.45rem 1rem;
        border-radius: 999px;
        background: rgba(200, 245, 66, 0.11);
        border: 1px solid var(--cp-border-strong);
        font-family: var(--cp-font-mono);
        font-size: 0.73rem;
        color: var(--cp-yellow);
        margin-bottom: 1.45rem;
        box-shadow: 0 0 24px rgba(200, 245, 66, 0.16);
      }
      .cp-hero__title {
        font-family: var(--cp-font-display);
        font-size: clamp(2.75rem, 5.6vw, 4.65rem);
        font-weight: 900;
        line-height: 1.05;
        letter-spacing: 0.025em;
        margin: 0 0 1.3rem;
        background: linear-gradient(180deg, #FFFFFF 18%, #e6ff94 64%, #C89624 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 8px 28px rgba(200, 245, 66, 0.22));
      }
      .cp-hero__desc { font-size: 1.14rem; color: #DDD6C8; margin: 0 0 2.15rem; max-width: 54ch; }
      .cp-hero__actions { display: flex; flex-wrap: wrap; gap: 1rem; }

      /* Interactive Spotlight Glass Cards */
      .cp-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; align-items: center; }
      .cp-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.45rem; }
      .cp-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.25rem; }

      .cp-card {
        position: relative;
        background: var(--cp-bg-card);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid var(--cp-border);
        border-radius: 1.1rem;
        padding: 1.65rem;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
        overflow: hidden;
      }
      .cp-card::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 216, 77, 0.11), transparent 65%);
        opacity: 0;
        transition: opacity 0.35s ease;
        pointer-events: none;
      }
      .cp-card:hover {
        transform: translateY(-4px);
        border-color: var(--cp-border-strong);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.55), 0 0 26px rgba(200, 245, 66, 0.12);
      }
      .cp-card:hover::before { opacity: 1; }

      .cp-visual-frame {
        border-radius: 0.9rem;
        overflow: hidden;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      }

      .cp-rune-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 0.65rem;
        background: linear-gradient(145deg, rgba(255, 216, 77, 0.2), rgba(200, 245, 66, 0.06));
        border: 1px solid var(--cp-border-strong);
        color: var(--cp-yellow);
        font-size: 1.2rem;
        font-weight: 700;
        box-shadow: 0 0 16px rgba(200, 245, 66, 0.15);
      }

      /* STEM Interactive Tabs */
      .cp-tabs { display: flex; flex-wrap: wrap; gap: 0.7rem; margin-bottom: 1.85rem; }
      .cp-tab {
        padding: 0.68rem 1.15rem;
        border-radius: 0.6rem;
        background: rgba(17, 15, 13, 0.72);
        border: 1px solid var(--cp-border);
        color: var(--cp-muted);
        font-family: var(--cp-font-mono);
        font-size: 0.8rem;
        cursor: pointer;
        transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .cp-tab:hover {
        border-color: rgba(255, 216, 77, 0.45);
        color: #FFF;
        transform: translateY(-2px);
      }
      .cp-tab.is-active {
        border-color: var(--cp-yellow);
        color: #120E05;
        font-weight: 700;
        background: linear-gradient(135deg, #2fd870 0%, #8ff0b4 100%);
        box-shadow: 0 8px 22px rgba(200, 245, 66, 0.28);
      }
      .cp-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.2rem; }
      .cp-chip {
        padding: 0.34rem 0.76rem;
        border-radius: 999px;
        font-family: var(--cp-font-mono);
        font-size: 0.73rem;
        background: rgba(200, 245, 66, 0.08);
        border: 1px solid rgba(200, 245, 66, 0.24);
        color: #EFE9DC;
      }

      /* Team Roster */
      .cp-member-card { display: flex; flex-direction: column; gap: 0.8rem; }
      .cp-member-head { display: flex; align-items: center; gap: 0.9rem; }
      .cp-avatar {
        width: 2.9rem;
        height: 2.9rem;
        border-radius: 0.75rem;
        display: grid;
        place-items: center;
        font-family: var(--cp-font-display);
        font-weight: 900;
        font-size: 0.96rem;
        color: #120E05;
        background: linear-gradient(135deg, #2fd870 0%, #8ff0b4 100%);
        box-shadow: 0 6px 18px rgba(200, 245, 66, 0.28);
        flex-shrink: 0;
      }
      .cp-badge-gold {
        display: inline-block;
        padding: 0.22rem 0.6rem;
        border-radius: 0.4rem;
        font-family: var(--cp-font-mono);
        font-size: 0.67rem;
        font-weight: 700;
        letter-spacing: 0.06em;
        background: rgba(255, 216, 77, 0.16);
        border: 1px solid var(--cp-yellow);
        color: var(--cp-yellow);
      }

      /* FAQ & Contact Wizard */
      .cp-faq-item { border-bottom: 1px solid var(--cp-border); padding: 0.95rem 0; }
      .cp-faq-item:last-child { border-bottom: none; }
      .cp-faq-btn {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        background: none;
        border: none;
        color: #FFF;
        font-family: var(--cp-font-sans);
        font-size: 1rem;
        font-weight: 600;
        text-align: left;
        cursor: pointer;
        padding: 0.35rem 0;
        transition: color 0.2s ease;
      }
      .cp-faq-btn:hover { color: var(--cp-yellow); }
      .cp-input, .cp-select, .cp-textarea {
        width: 100%;
        padding: 0.8rem 0.95rem;
        border-radius: 0.6rem;
        background: rgba(10, 9, 8, 0.88);
        border: 1px solid var(--cp-border);
        color: #FFF;
        font-family: var(--cp-font-sans);
        font-size: 0.92rem;
        margin-top: 0.38rem;
        transition: border-color 0.25s ease, box-shadow 0.25s ease;
      }
      .cp-input:focus, .cp-select:focus, .cp-textarea:focus {
        outline: none;
        border-color: var(--cp-yellow);
        box-shadow: 0 0 0 3px rgba(255, 216, 77, 0.14);
      }

      /* Footer */
      .cp-footer {
        border-top: 1px solid var(--cp-border);
        padding: 3.25rem 0;
        background: #040405;
        color: var(--cp-muted);
        font-size: 0.88rem;
      }

      @media (max-width: 960px) {
        .cp-grid-2, .cp-grid-3, .cp-grid-4 { grid-template-columns: 1fr; }
        .cp-nav__links { display: none; }
        .cp-nav__links.is-open {
          display: flex;
          flex-direction: column;
          position: absolute;
          top: 4.65rem;
          left: 0;
          right: 0;
          background: rgba(8, 8, 10, 0.96);
          backdrop-filter: blur(18px);
          padding: 1.35rem;
          border-bottom: 1px solid var(--cp-border);
        }
        .cp-nav__toggle { display: inline-flex; }
      }
    `;
    document.head.insertBefore(style, document.head.firstChild);
  }

  /* ==========================================================================
     6. PAGE SECTIONS & INTERACTIVE COMPONENTS
     ========================================================================== */

  function Navbar({ activeId, scrollProgress }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return h(
      Fragment,
      null,
      h('div', {
        className: 'cp-progress',
        style: { width: '100%', transform: 'scaleX(' + scrollProgress + ')' },
        'aria-hidden': 'true',
      }),
      h(
        'header',
        { className: 'cp-nav' },
        h(
          'div',
          { className: 'cp-container cp-nav__inner' },
          h(
            'a',
            { href: '#home', className: 'cp-brand', onClick: () => setMenuOpen(false) },
            h(VikingShieldLogo),
            h(
              'span',
              null,
              h('span', { className: 'cp-brand__title' }, 'Sprout2STEM'),
              h('span', { className: 'cp-brand__sub' }, 'South Brunswick')
            )
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'cp-nav__toggle',
              'aria-expanded': menuOpen,
              'aria-label': menuOpen ? 'Close menu' : 'Open menu',
              onClick: () => setMenuOpen((prev) => !prev),
            },
            h('span', { className: 'nx-burger', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'))
          ),
          h(
            'nav',
            { 'aria-label': 'Primary Navigation' },
            h(
              'ul',
              { className: 'cp-nav__links' + (menuOpen ? ' is-open' : '') },
              NAV_ITEMS.map((item) =>
                h(
                  'li',
                  { key: item.id },
                  h(
                    'a',
                    {
                      href: '#' + item.id,
                      className: 'cp-nav__link' + (activeId === item.id ? ' is-active' : ''),
                      onClick: () => setMenuOpen(false),
                    },
                    item.label
                  )
                )
              ).concat([
                h('li', { key: 'join' }, h('a', { href: '#contact', className: 'cp-btn cp-btn--gold nx-nav-cta', onClick: () => setMenuOpen(false) }, 'Join us')),
              ])
            )
          )
        )
      )
    );
  }

  /* ---- PlanIt-style cinematic home: hero slab, facts, marquees, statement, numbers ---- */
  const PI_CODE = [
    [['k', 'async function '], ['f', 'growSolution'], ['', '(input) {']],
    [['', '  '], ['k', 'const '], ['', 'ast = '], ['f', 'parseSteps'], ['', '(input);']],
    [['', '  '], ['k', 'const '], ['', 'best = '], ['f', 'reduceGraph'], ['', '(ast);']],
    [['', '  '], ['k', 'return '], ['f', 'deployToChapter'], ['', '(best);']],
    [['', '}']],
  ];

  function HeroSlab() {
    return h(
      'div',
      { className: 'pi-tbw', 'data-heroslab': '', 'data-b': '' },
      h('span', { className: 'pi-halo', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'pi-tb-in pi-slab' },
        h('div', { className: 'pi-slab-bar' }, h('i'), h('i'), h('i'), h('span', null, 'Sprout2STEM · South Brunswick')),
        h(
          'div',
          { className: 'pi-slab-body' },
          h(
            'div',
            { className: 'pi-term' },
            PI_CODE.map((line, i) =>
              h('div', { key: i, className: 'pi-ln', style: { '--i': i } }, line.map((t, j) => h('span', { key: j, className: t[0] ? 'pi-' + t[0] : undefined }, t[1])))
            ),
            h('div', { className: 'pi-ok', style: { '--i': PI_CODE.length } }, h('i'), 'Build passed')
          ),
          h(
            'div',
            { className: 'pi-tiles' },
            STEM_DISCIPLINES.map((d, i) =>
              h('div', { key: d.id, className: 'pi-tile', style: { '--i': i } }, h('b', null, d.short), h('small', null, d.code))
            )
          ),
          h(
            'svg',
            { className: 'pi-grow', viewBox: '0 0 320 70', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
            h('path', { className: 'pi-grow__fill', d: 'M0 70 C40 66 70 60 110 48 S190 24 230 16 S300 6 320 4 L320 70 Z' }),
            h('path', { className: 'pi-grow__line', d: 'M0 70 C40 66 70 60 110 48 S190 24 230 16 S300 6 320 4' })
          )
        ),
        h('span', { className: 'pi-scan', 'aria-hidden': 'true' }),
        h('span', { className: 'pi-corner tl' }),
        h('span', { className: 'pi-corner tr' }),
        h('span', { className: 'pi-corner bl' }),
        h('span', { className: 'pi-corner br' })
      ),
      h('span', { className: 'pi-pin p1' }, h('i'), 'Computer Science'),
      h('span', { className: 'pi-pin p2' }, h('i'), 'Mathematics'),
      h('span', { className: 'pi-pin p3' }, h('i'), 'Science')
    );
  }

  function HeroSection({ reducedMotion }) {
    return h(
      'section',
      { id: 'home', className: 'cp-hero pi-hero' },
      h(HeroThreeCanvas, { reducedMotion }),
      h(
        'div',
        { className: 'cp-container pi-hero__grid' },
        h(
          'div',
          { className: 'cp-hero__content pi-hero__copy' },
          h('span', { className: 'pi-kick', 'data-b': '' }, h('i', { 'aria-hidden': 'true' }), 'South Brunswick High School • Featured chapter'),
          h('h1', { className: 'pi-h1', 'data-b': '' }, 'Grow your', h('br'), h('em', null, 'path in STEM')),
          h(
            'p',
            { className: 'pi-lead', 'data-b': '' },
            'Accessible STEM education powered by student collaboration across computer science, mathematics, and scientific discovery.'
          ),
          h(
            'div',
            { className: 'cp-hero__actions', 'data-b': '' },
            h('a', { href: '#stem', className: 'cp-btn cp-btn--gold' }, 'Explore STEM'),
            h('a', { href: '#contact', className: 'cp-btn cp-btn--outline' }, 'Join the Chapter'),
            h('a', { href: '#donate', className: 'cp-btn cp-btn--outline' }, 'Donate')
          )
        ),
        h(HeroSlab)
      )
    );
  }

  function PiInterlude({ stats }) {
    const facts = [
      ['Student-led', 'Built and run by students at South Brunswick High School'],
      ['Accessible', 'STEM education that is open to everyone'],
      ['Three disciplines', 'Computer science, mathematics and science'],
      ['Four departments', 'Coding, Mathematics, Marketing and Science'],
    ];
    const beltA = ['Computer Science', 'Mathematics', 'Science', 'Student-led', 'Accessible', 'Hands-on'];
    const beltB = ['Code', 'Proofs', 'Experiments', 'Projects', 'Community', 'Curiosity'];
    const belt = (words, tag) =>
      [0, 1, 2, 3].map((r) => words.map((w) => h('span', { key: tag + r + w }, w)));
    const statement =
      'Sprout2STEM empowers high school students to explore technical disciplines hands-on, build real projects together, and expand educational opportunities across our school community.'.split(' ');
    const s0 = (stats && stats[0] && stats[0].numeric) || 14;
    const s1 = (stats && stats[1] && stats[1].numeric) || 4;
    const numbers = [
      [s0, 'Student members'],
      [s1, 'Departments'],
      [STEM_DISCIPLINES.length, 'STEM disciplines'],
      [1, 'Featured chapter'],
    ];
    return h(
      Fragment,
      null,
      h(
        'ul',
        { className: 'pi-facts', 'data-b': '' },
        facts.map(([t, d]) => h('li', { key: t }, h('b', null, t), d))
      ),
      h(
        'div',
        { className: 'pi-belts', 'aria-hidden': 'true' },
        h('div', { className: 'pi-belt', 'data-belt': '-1' }, h('div', null, belt(beltA, 'a'))),
        h('div', { className: 'pi-belt alt', 'data-belt': '1' }, h('div', null, belt(beltB, 'b')))
      ),
      h(
        'section',
        { className: 'pi-statement', 'aria-label': 'Our mission' },
        h('p', { className: 'pi-scrub', 'data-scrub': '' }, statement.map((w, i) => h('span', { key: i }, w + ' ')))
      ),
      h(
        'section',
        { className: 'pi-numbers', 'aria-label': 'Sprout2STEM in numbers' },
        h(
          'div',
          { className: 'pi-numgrid' },
          numbers.map(([n, l], i) =>
            h('div', { key: l, className: 'pi-num pi-rv', style: { '--i': i } }, h('b', null, h('span', { 'data-count': n }, String(n))), h('span', null, l))
          )
        )
      )
    );
  }

  function AboutSection() {
    return h(
      'section',
      { id: 'about', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container' },
        h(
          'div',
          { className: 'cp-grid-2 cp-reveal' },
          h(
            'div',
            null,
            h('span', { className: 'cp-eyebrow' }, 'Our mission'),
            h('h2', { className: 'cp-heading' }, 'Built by Students, Driven by Curiosity'),
            h(
              'p',
              { className: 'cp-lead' },
              'Sprout2STEM empowers high school students to explore technical disciplines hands-on, build real projects together, and expand educational opportunities across our school community.'
            ),
            h(
              'div',
              { style: { display: 'flex', flexWrap: 'wrap', gap: '0.85rem' } },
              h(
                'a',
                { href: SOCIAL_LINKS.instagram, target: '_blank', rel: 'noopener noreferrer', className: 'cp-btn cp-btn--outline' },
                'Instagram'
              ),
              h(
                'a',
                { href: SOCIAL_LINKS.youtube, target: '_blank', rel: 'noopener noreferrer', className: 'cp-btn cp-btn--outline' },
                'YouTube'
              ),
              h(
                'a',
                { href: SOCIAL_LINKS.tiktok, target: '_blank', rel: 'noopener noreferrer', className: 'cp-btn cp-btn--outline' },
                'TikTok'
              )
            )
          ),
          h(AboutVegvisirSchematic)
        ),
        h(
          'div',
          { className: 'cp-grid-3 cp-reveal', style: { marginTop: '3.5rem' } },
          PATH_STAGES.map((stage) =>
            h(
              SpotlightCard,
              { key: stage.num },
              h(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' } },
                h('span', { style: { fontFamily: 'var(--cp-font-mono)', fontSize: '0.78rem', color: 'var(--cp-gold)' } }, 'STAGE ' + stage.num),
                null
              ),
              h('h3', { style: { margin: '0 0 0.5rem', fontSize: '1.28rem' } }, stage.title),
              h('p', { style: { margin: 0, color: 'var(--cp-muted)', fontSize: '0.94rem' } }, stage.desc)
            )
          )
        )
      )
    );
  }

  function StemSection({ disciplines }) {
    const [selectedId, setSelectedId] = useState(disciplines[0].id);
    const active = useMemo(
      () => disciplines.find((d) => d.id === selectedId) || disciplines[0],
      [disciplines, selectedId]
    );

    return h(
      'section',
      { id: 'stem', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container cp-reveal' },
        h('span', { className: 'cp-eyebrow' }, 'Three disciplines'),
        h('h2', { className: 'cp-heading' }, 'STEM Dimensions'),
        h(
          'p',
          { className: 'cp-lead' },
          'Pick a discipline to see how South Brunswick students turn theory into hands-on projects.'
        ),
        h(
          'div',
          { className: 'cp-tabs', role: 'tablist', 'aria-label': 'STEM Disciplines' },
          disciplines.map((item) =>
            h(
              'button',
              {
                key: item.id,
                type: 'button',
                role: 'tab',
                'aria-selected': item.id === active.id,
                className: 'cp-tab' + (item.id === active.id ? ' is-active' : ''),
                onClick: () => setSelectedId(item.id),
              },
              item.short
            )
          )
        ),
        h(
          SpotlightCard,
          { key: active.id, className: 'cp-grid-2 cp-panel-enter' },
          h(
            'div',
            null,
            h('span', { className: 'cp-eyebrow' }, active.code),
            h('h3', { style: { fontSize: '1.85rem', margin: '0 0 0.65rem' } }, active.name),
            h('p', { style: { color: 'var(--cp-yellow)', fontWeight: 600, margin: '0 0 0.9rem' } }, active.tagline),
            h('p', { style: { color: 'var(--cp-muted)', margin: 0 } }, active.description),
            h(
              'div',
              { className: 'cp-chips' },
              active.topics.map((topic) => h('span', { key: topic, className: 'cp-chip' }, topic))
            )
          ),
          h('div', null, h(StemIllustration, { type: active.diagramType }))
        )
      )
    );
  }

  function ChapterSection({ stats }) {
    return h(
      'section',
      { id: 'chapter', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container cp-reveal' },
        h('span', { className: 'cp-eyebrow' }, 'South Brunswick Vikings'),
        h('h2', { className: 'cp-heading' }, 'Our Chapter & Departments'),
        h(
          'p',
          { className: 'cp-lead' },
          'Organized into four specialized student departments working together at South Brunswick High School in New Jersey.'
        ),
        h(
          'div',
          { className: 'cp-grid-3', style: { marginBottom: '2.25rem' } },
          stats.map((stat) =>
            h(
              SpotlightCard,
              { key: stat.label, style: { textAlign: 'center', padding: '2rem 1.5rem' } },
              h(
                'div',
                {
                  style: {
                    fontFamily: 'var(--cp-font-display)',
                    fontSize: '3.1rem',
                    fontWeight: 400,
                    color: 'var(--nx-frost)',
                    lineHeight: 1.08,
                  },
                },
                typeof stat.numeric === 'number' ? h(AnimatedStatCounter, { target: stat.numeric }) : stat.value
              ),
              h('div', { style: { fontWeight: 700, fontSize: '1.05rem', marginTop: '0.45rem' } }, stat.label),
              h('div', { style: { fontSize: '0.84rem', color: 'var(--cp-muted)', marginTop: '0.25rem' } }, stat.sub)
            )
          )
        ),
        h(
          'div',
          { className: 'cp-grid-4' },
          CHAPTER_DEPARTMENTS.map((dept) =>
            h(
              SpotlightCard,
              { key: dept.title },
              h(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' } },
                h('span', { className: 'cp-eyebrow', style: { marginBottom: 0 } }, dept.tag),
                null
              ),
              h('h3', { style: { margin: '0 0 0.45rem', fontSize: '1.18rem' } }, dept.title),
              h('p', { style: { margin: 0, color: 'var(--cp-muted)', fontSize: '0.9rem' } }, dept.desc)
            )
          )
        )
      )
    );
  }

  function TeamSection({ roster }) {
    const [deptFilter, setDeptFilter] = useState('All');
    const filterKeys = ['All', 'Coding', 'Mathematics', 'Marketing', 'Science'];

    const visibleMembers = useMemo(() => {
      if (deptFilter === 'All') return roster;
      return roster.filter((m) => m.departments.includes(deptFilter));
    }, [roster, deptFilter]);

    return h(
      'section',
      { id: 'team', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container cp-reveal' },
        h('span', { className: 'cp-eyebrow' }, 'Chapter leadership'),
        h('h2', { className: 'cp-heading' }, 'Our Leadership'),
        h('p', { className: 'cp-lead' }, DEPARTMENT_DESCRIPTIONS[deptFilter] || DEPARTMENT_DESCRIPTIONS.All),
        h(
          'div',
          { className: 'cp-tabs' },
          filterKeys.map((key) =>
            h(
              'button',
              {
                key,
                type: 'button',
                className: 'cp-tab' + (deptFilter === key ? ' is-active' : ''),
                onClick: () => setDeptFilter(key),
              },
              key
            )
          )
        ),
        h(
          'div',
          { key: deptFilter, className: 'cp-grid-3 cp-panel-enter' },
          visibleMembers.map((member) =>
            h(
              SpotlightCard,
              { key: member.id, className: 'cp-member-card' },
              h(
                'div',
                { className: 'cp-member-head' },
                h('div', { className: 'cp-avatar' }, getInitials(member.name)),
                h(
                  'div',
                  null,
                  h('h3', { style: { margin: 0, fontSize: '1.06rem', fontWeight: 700 } }, member.name),
                  member.isPresident
                    ? h('span', { className: 'cp-badge-gold', style: { marginTop: '0.28rem' } }, 'CO-FOUNDER & PRESIDENT')
                    : null
                )
              ),
              member.roles.length > 0
                ? h(
                    'div',
                    { style: { fontSize: '0.86rem', color: 'var(--cp-yellow)', fontWeight: 600 } },
                    member.roles.join(' • ')
                  )
                : member.isPresident ? null : h('div', { style: { fontSize: '0.84rem', color: 'var(--cp-muted)' } }, 'Chapter Member'),
              member.departments.length > 0
                ? h(
                    'div',
                    { className: 'cp-chips', style: { marginTop: 'auto' } },
                    member.departments.map((d) => h('span', { key: d, className: 'cp-chip' }, d))
                  )
                : null
            )
          )
        )
      )
    );
  }

  /* ---------- Events: date chip, filters, live spots, RSVP dialog ---------- */
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const parseLocal = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(s || ''); return m ? { y: +m[1], mo: +m[2], d: +m[3], h: +m[4], mi: +m[5] } : null; };
  const pad2 = (n) => String(n).padStart(2, '0');
  function googleCalUrl(ev) {
    const p = parseLocal(ev.startsAt); if (!p) return null;
    const end = new Date(Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi + (ev.durationMins || 60)));
    const fmt = (y, mo, d, h, mi) => '' + y + pad2(mo) + pad2(d) + 'T' + pad2(h) + pad2(mi) + '00';
    const dates = fmt(p.y, p.mo, p.d, p.h, p.mi) + '/' + fmt(end.getUTCFullYear(), end.getUTCMonth() + 1, end.getUTCDate(), end.getUTCHours(), end.getUTCMinutes());
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=America%2FNew_York&text=' + encodeURIComponent(ev.title) + '&dates=' + dates + '&location=' + encodeURIComponent(ev.location || '') + '&details=' + encodeURIComponent(ev.description || '');
  }

  function RsvpDialog({ ev, onClose, onDone }) {
    const ref = useRef(null);
    const [form, setForm] = useState({ name: '', email: '', guests: 0, note: '', website: '' });
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);
    const [formError, setFormError] = useState('');
    const [result, setResult] = useState(null);

    useEffect(() => {
      const d = ref.current;
      if (d && !d.open) d.showModal();
      return () => { if (d && d.open) d.close(); };
    }, []);

    const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: '' }); };
    const submit = async (e) => {
      e.preventDefault();
      const errs = {};
      if (!form.name.trim()) errs.name = 'Please enter your name.';
      if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
      setErrors(errs);
      if (Object.keys(errs).length) {  setTimeout(() => ref.current.querySelector('[data-bad="1"]')?.focus(), 0); return; }
      setBusy(true); setFormError('');
      try { const r = await Sprout2Service.rsvp(ev.id, form); setResult(r); onDone && onDone(); }
      catch (err) { setFormError(err && err.message ? err.message : 'Could not send your RSVP. Please try again.'); }
      finally { setBusy(false); }
    };
    const cal = googleCalUrl(ev);
    const field = (k, label, props) => h('label', { className: 'rsvp-field' }, h('span', null, label),
      h('input', { className: 'cp-input', value: form[k], onChange: set(k), 'aria-invalid': errors[k] ? 'true' : 'false', 'data-bad': errors[k] ? '1' : undefined, 'aria-describedby': errors[k] ? 'rsvp-err-' + k : undefined, ...props }),
      errors[k] ? h('span', { className: 'rsvp-err', id: 'rsvp-err-' + k, role: 'alert' }, errors[k]) : null);

    return h('dialog', { ref, className: 'rsvp-dialog', 'aria-labelledby': 'rsvp-title', onClose, onClick: (e) => { if (e.target === ref.current) onClose(); } },
      h('div', { className: 'rsvp-panel' },
        h('button', { type: 'button', className: 'rsvp-x', 'aria-label': 'Close', onClick: onClose }, '×'),
        result ? h('div', { className: 'rsvp-done' },
          h('div', { className: 'rsvp-check', 'aria-hidden': 'true' }, result.status === 'waitlist' ? '⏳' : '✓'),
          h('h3', { id: 'rsvp-title' }, result.status === 'waitlist' ? 'You’re on the waitlist' : 'You’re in!'),
          h('p', null, result.status === 'waitlist' ? 'This event is full, so we saved your spot in line. We’ll email you the moment one opens up.' : 'Your RSVP for ' + ev.title + ' is confirmed.'),
          h('p', { className: 'rsvp-muted' }, result.emailSent ? 'A confirmation email is on its way to ' + form.email.trim() + '. Check spam if you don’t see it.' : 'We saved your RSVP, but the confirmation email could not be sent. An officer will follow up if needed.'),
          h('div', { className: 'rsvp-actions' },
            cal && result.status !== 'waitlist' ? h('a', { className: 'cp-btn cp-btn--outline', href: cal, target: '_blank', rel: 'noopener noreferrer' }, 'Add to calendar') : null,
            h('button', { type: 'button', className: 'cp-btn cp-btn--gold', onClick: onClose }, 'Done')))
        : h('form', { onSubmit: submit, noValidate: true },
          h('span', { className: 'cp-eyebrow' }, ev.full ? 'Join the waitlist' : 'Reserve your spot'),
          h('h3', { id: 'rsvp-title' }, ev.title),
          h('p', { className: 'rsvp-meta' }, [ev.date, ev.time, ev.location].filter(Boolean).join('  ·  ')),
          ev.full ? h('p', { className: 'rsvp-banner' }, 'This event is full. Sign up and we’ll email you if a spot opens.') : null,
          field('name', 'Full name', { type: 'text', autoComplete: 'name', maxLength: 100, placeholder: 'Your full name' }),
          field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 160, placeholder: 'you@example.com', inputMode: 'email' }),
          h('label', { className: 'rsvp-field' }, h('span', null, 'Bringing anyone?'),
            h('select', { className: 'cp-select', value: form.guests, onChange: (e) => setForm({ ...form, guests: +e.target.value }) },
              [0, 1, 2, 3, 4, 5].map((n) => h('option', { key: n, value: n }, n === 0 ? 'Just me' : '+' + n + (n === 1 ? ' guest' : ' guests'))))),
          h('label', { className: 'rsvp-field' }, h('span', null, 'Anything we should know? ', h('i', null, '(optional)')),
            h('textarea', { className: 'cp-textarea', rows: 2, maxLength: 300, value: form.note, onChange: set('note'), placeholder: 'Questions, accessibility needs, what you want to learn...' })),
          h('input', { type: 'text', name: 'website', tabIndex: -1, autoComplete: 'off', 'aria-hidden': 'true', className: 'rsvp-hp', value: form.website, onChange: set('website') }),
          formError ? h('p', { className: 'rsvp-err rsvp-err--form', role: 'alert' }, formError) : null,
          h('div', { className: 'rsvp-actions' },
            h('button', { type: 'button', className: 'cp-btn cp-btn--outline', onClick: onClose }, 'Cancel'),
            h('button', { type: 'submit', className: 'cp-btn cp-btn--gold', disabled: busy }, busy ? 'Sending...' : ev.full ? 'Join waitlist' : 'Confirm RSVP')),
          h('p', { className: 'rsvp-muted rsvp-fine' }, 'We’ll email you a confirmation and a link to cancel. Your details are only used for this event.'))));
  }

  function EventCard({ ev, onRsvp }) {
    const p = parseLocal(ev.startsAt);
    const cal = googleCalUrl(ev);
    const pct = ev.capacity ? Math.min(100, Math.round(((ev.capacity - ev.spotsLeft) / ev.capacity) * 100)) : 0;
    return h(SpotlightCard, { className: 'ev-card' + (ev.past ? ' is-past' : '') },
      h('div', { className: 'ev-head' },
        p ? h('div', { className: 'ev-chip', 'aria-hidden': 'true' }, h('b', null, MONTHS[p.mo - 1]), h('span', null, p.d)) : null,
        h('div', { className: 'ev-head__txt' },
          h('div', { className: 'ev-tags' },
            h('span', { className: 'cp-eyebrow', style: { marginBottom: 0 } }, ev.category),
            ev.past ? h('span', { className: 'cp-badge-gold ev-badge--past' }, 'ENDED') : ev.status ? h('span', { className: 'cp-badge-gold' }, ev.status) : null),
          h('h3', { className: 'ev-title' }, ev.title))),
      ev.description ? h('p', { className: 'ev-desc' }, ev.description) : null,
      h('dl', { className: 'ev-facts' },
        [['Date', ev.date], ['Time', ev.time], ['Location', ev.location]].filter(([, v]) => v).map(([k, v]) => h('div', { key: k }, h('dt', null, k), h('dd', null, v)))),
      ev.note ? h('p', { className: 'ev-note' }, ev.note) : null,
      (ev.rsvpEnabled || ev.rsvpUrl) && !ev.past ? h('div', { className: 'ev-rsvp' },
        ev.capacity && !ev.past && !ev.rsvpUrl ? h('div', { className: 'ev-meter' },
          h('div', { className: 'ev-meter__bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': ev.capacity, 'aria-valuenow': ev.capacity - ev.spotsLeft, 'aria-label': 'Spots filled' }, h('i', { style: { width: pct + '%' }, className: ev.full ? 'is-full' : pct >= 80 ? 'is-low' : '' })),
          h('span', { className: 'ev-meter__txt' }, ev.full ? 'Full · waitlist open' : ev.spotsLeft + (ev.spotsLeft === 1 ? ' spot left' : ' spots left'))) : null,
        h('div', { className: 'ev-actions' },
          !ev.past ? (ev.rsvpUrl
            ? h('a', { className: 'cp-btn cp-btn--gold', href: ev.rsvpUrl, target: '_blank', rel: 'noopener noreferrer' }, 'RSVP')
            : h('button', { type: 'button', className: 'cp-btn ' + (ev.full ? 'cp-btn--outline' : 'cp-btn--gold'), onClick: () => onRsvp(ev) }, ev.full ? 'Join waitlist' : 'RSVP')) : null,
          cal && !ev.past ? h('a', { className: 'ev-cal', href: cal, target: '_blank', rel: 'noopener noreferrer' }, 'Add to calendar') : null)) : null);
  }

  /* ---------- PlanIt embed: event card + inline RSVP form (https://planitapp.onrender.com) ---------- */
  const PLANIT_EVENT = 'rogue-ai-sprout-stem';
  const PLANIT_ORIGIN = 'https://planitapp.onrender.com';
  function PlanItWidget({ kind, view, extra }) {
    const ref = useRef(null);
    useEffect(() => {
      const box = ref.current; if (!box) return;
      box.textContent = '';
      const d = document.createElement('div');
      d.setAttribute('data-planit', kind);
      d.setAttribute('data-event', PLANIT_EVENT);
      if (view) d.setAttribute('data-view', view);
      d.setAttribute('data-theme', 'dark');
      d.setAttribute('data-accent', 'c8f542');
      d.setAttribute('data-bg', 'transparent');
      d.setAttribute('data-radius', '14');
      Object.keys(extra || {}).forEach((k) => d.setAttribute(k, extra[k]));
      box.appendChild(d);
      const run = () => { if (window.PlanIt) { try { window.PlanIt.mount(d); } catch (e) { try { window.PlanIt.scan(); } catch (_) {} } return true; } return false; };
      if (run()) return;
      if (!document.getElementById('planit-embed-js')) {
        const sc = document.createElement('script');
        sc.id = 'planit-embed-js'; sc.async = true; sc.src = PLANIT_ORIGIN + '/embed.js';
        document.head.appendChild(sc);
      }
      const t = setInterval(() => { if (run()) clearInterval(t); }, 300);
      return () => clearInterval(t);
    }, []);
    return h('div', { ref, className: 'planit-slot' });
  }
  function PlanItEmbed() {
    return h('div', { className: 'planit-embed', id: 'rsvp-planit' },
      h('div', { className: 'planit-embed__head' },
        h('span', { className: 'cp-eyebrow' }, 'Featured event'),
        h('h3', { className: 'planit-embed__title' }, 'Rogue AI: Sprout2STEM'),
        h('p', { className: 'cp-lead planit-embed__lead' }, 'Everything you need to know, plus a form to hold your spot.')),
      h('div', { className: 'planit-embed__grid' },
        h('div', { className: 'planit-embed__col' }, h(PlanItWidget, { kind: 'event', extra: { 'data-cta': 'none' } })),
        h('div', { className: 'planit-embed__col planit-embed__col--form' }, h(PlanItWidget, { kind: 'rsvp', view: 'form' }))),
      h('p', { className: 'planit-embed__fallback' }, 'Widget not loading? ', h('a', { href: PLANIT_ORIGIN + '/rsvp/' + PLANIT_EVENT, target: '_blank', rel: 'noopener noreferrer' }, 'RSVP on PlanIt \u2192')));
  }

  function EventsSection({ events }) {
    const [list, setList] = useState(events);
    const [filter, setFilter] = useState('All');
    const [rsvpFor, setRsvpFor] = useState(null);
    useEffect(() => { setList(events); }, [events]);
    const reload = useCallback(() => {
      fetch(API_BASE + '/api/content', { headers: { Accept: 'application/json' } }).then((r) => r.json()).then((c) => { if (Array.isArray(c.events)) setList(c.events); }).catch(() => {});
    }, []);
    const cats = ['All', ...new Set(list.map((e) => e.category).filter(Boolean))];
    const shown = list.filter((e) => filter === 'All' || e.category === filter).sort((a, b) => (a.past ? 1 : 0) - (b.past ? 1 : 0));
    const openEv = rsvpFor && list.find((e) => e.id === rsvpFor);
    return h(
      'section',
      { id: 'events', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container cp-reveal' },
        h('span', { className: 'cp-eyebrow' }, 'Gatherings and workshops'),
        h('h2', { className: 'cp-heading' }, 'Meetings & Events'),
        h('p', { className: 'cp-lead' }, 'Stay updated on upcoming South Brunswick High School chapter meetings, hands-on workshops, and announcements. RSVP below to hold your spot.'),
        h(PlanItEmbed),
        cats.length > 2 && list.length >= 3 ? h('div', { className: 'ev-filters', role: 'group', 'aria-label': 'Filter events' }, cats.map((c) => h('button', { key: c, type: 'button', className: 'ev-filter' + (c === filter ? ' is-on' : ''), 'aria-pressed': c === filter, onClick: () => setFilter(c) }, c))) : null,
        shown.length ? h('div', { className: 'cp-grid-2 ev-grid' }, shown.map((ev) => h(EventCard, { key: ev.id, ev, onRsvp: (e) => setRsvpFor(e.id) })))
          : h('p', { className: 'ev-empty' }, 'No events here yet. Follow @sbsprout2stem on Instagram, YouTube and TikTok for updates.'),
        h('p', { className: 'cp-lead', style: { marginTop: '2rem' } }, 'Events like these run on donations. ', h('a', { href: '#donate', style: { color: 'var(--cp-yellow)' } }, 'Help fund the next one \u2192'))
      ),
      openEv ? h(RsvpDialog, { ev: openEv, onClose: () => setRsvpFor(null), onDone: reload }) : null
    );
  }

  /* ==========================================================================
     APPLICATION WIZARD
     All questions come from the server (application.js, via /api/content), so
     editing a question never needs a change here. The server re-checks everything.
     ========================================================================== */
  const AP_EMAIL = /^\S+@\S+\.\S+$/;
  const apShow = (v) => (Array.isArray(v) ? v.join(', ') : v === true ? 'Yes' : v === false ? 'No' : v || '');
  function apCheck(f, v) {
    if (f.type === 'checkbox') return f.required && !(v && v.length) ? 'Pick at least one.' : '';
    if (f.type === 'confirm') return f.required && v !== true ? 'Please confirm to continue.' : '';
    const t = typeof v === 'string' ? v.trim() : '';
    if (f.type === 'select' || f.type === 'radio') return f.required && !t ? 'Please choose one.' : '';
    if (!t) return f.required ? 'This is required.' : '';
    if (f.type === 'email' && !AP_EMAIL.test(t)) return 'Please enter a valid email address.';
    if (f.type === 'url') { try { const u = new URL(t); if (u.protocol !== 'http:' && u.protocol !== 'https:') throw 0; } catch (_) { return 'Please enter a full link starting with https://'; } }
    if (f.min && t.length < f.min) return 'Please write at least ' + f.min + ' characters (you have ' + t.length + ').';
    return '';
  }

  function ApField({ f, k, value, error, onChange }) {
    const id = 'ap-' + k.replace(/\W+/g, '-'), errId = id + '-err';
    const bad = error ? { 'aria-invalid': 'true', 'data-bad': '1', 'aria-describedby': errId } : {};
    const err = error ? h('span', { className: 'rsvp-err', id: errId, role: 'alert' }, error) : null;
    const help = f.help ? h('span', { className: 'ap-help', id: id + '-help' }, f.help) : null;
    const req = f.required ? h('span', { className: 'ap-req', 'aria-hidden': 'true' }, ' *') : h('span', { className: 'ap-opt-tag' }, ' (optional)');

    if (f.type === 'confirm') {
      return h('div', { className: 'ap-field' },
        h('label', { className: 'ap-choice ap-choice--confirm' + (value ? ' is-on' : '') },
          h('input', { type: 'checkbox', checked: !!value, onChange: (e) => onChange(e.target.checked), ...bad }),
          h('span', null, f.label, f.required ? h('span', { className: 'ap-req', 'aria-hidden': 'true' }, ' *') : null)), err);
    }
    if (f.type === 'radio' || f.type === 'checkbox') {
      const multi = f.type === 'checkbox', cur = multi ? (value || []) : value;
      const toggle = (o) => onChange(multi ? (cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]) : o);
      return h('fieldset', { className: 'ap-field ap-fieldset', 'aria-describedby': f.help ? id + '-help' : undefined },
        h('legend', null, f.label, req), help,
        h('div', { className: 'ap-choices' }, f.options.map((o, i) => {
          const on = multi ? cur.includes(o) : cur === o;
          return h('label', { key: o, className: 'ap-choice' + (on ? ' is-on' : '') },
            h('input', { type: multi ? 'checkbox' : 'radio', name: id, checked: on, onChange: () => toggle(o), ...(i === 0 ? bad : {}) }), h('span', null, o));
        })), err);
    }
    const common = { id, className: f.type === 'select' ? 'cp-select' : f.type === 'textarea' ? 'cp-textarea' : 'cp-input', value: value || '', 'aria-describedby': error ? errId : f.help ? id + '-help' : undefined, ...bad };
    let control;
    if (f.type === 'select') control = h('select', { ...common, onChange: (e) => onChange(e.target.value) }, h('option', { value: '' }, 'Choose...'), f.options.map((o) => h('option', { key: o, value: o }, o)));
    else if (f.type === 'textarea') control = h('textarea', { ...common, rows: 4, maxLength: f.max, placeholder: f.placeholder || '', onChange: (e) => onChange(e.target.value) });
    else control = h('input', { ...common, type: f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text', maxLength: f.max, placeholder: f.placeholder || '', autoComplete: f.autoComplete, onChange: (e) => onChange(e.target.value) });
    const count = f.type === 'textarea' && f.min ? h('span', { className: 'ap-count' + ((value || '').trim().length >= f.min ? ' is-ok' : '') }, (value || '').trim().length + ' / ' + f.min + ' minimum') : null;
    return h('div', { className: 'ap-field' }, h('label', { htmlFor: id, className: 'ap-label' }, f.label, req), help, control, count, err);
  }

  function ApplicationWizard() {
    const [cfg, setCfg] = useState(undefined); /* undefined = loading, null = unavailable */
    const [path, setPath] = useState(null);
    const [picked, setPicked] = useState([]);
    const [answers, setAnswers] = useState({ general: {}, departments: {} });
    const [stepIdx, setStepIdx] = useState(0);
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [busy, setBusy] = useState(false);
    const [receipt, setReceipt] = useState(null);
    const [hp, setHp] = useState('');
    const topRef = useRef(null);
    const mounted = useRef(false);
    const restored = useRef(false);

    useEffect(() => { let on = true; Sprout2Service.getApplicationConfig().then((c) => on && setCfg(c || null)); return () => { on = false; }; }, []);

    /* Restore an unfinished application after an accidental refresh (this tab only). */
    useEffect(() => {
      if (!cfg) return;
      try {
        const d = JSON.parse(sessionStorage.getItem('cp-apply') || 'null');
        if (d && d.path && cfg.paths[d.path]) { restored.current = true; setPath(d.path); setPicked((d.picked || []).filter((x) => cfg.departments[x])); setAnswers(d.answers || { general: {}, departments: {} }); setStepIdx(d.stepIdx || 0); }
      } catch (_) {}
    }, [cfg]);
    useEffect(() => {
      if (!cfg || receipt) return;
      try { if (path) sessionStorage.setItem('cp-apply', JSON.stringify({ path, picked, answers, stepIdx })); else sessionStorage.removeItem('cp-apply'); } catch (_) {}
    }, [cfg, path, picked, answers, stepIdx, receipt]);

    const steps = useMemo(() => {
      if (!cfg || !path) return [];
      if (path !== 'join') return [{ k: 'details', title: 'Your details', fields: cfg.paths[path].fields }];
      return [
        { k: 'about', title: 'About you', fields: cfg.about },
        { k: 'departments', title: 'Departments' },
        ...picked.map((d) => ({ k: 'dept', d, title: d, fields: cfg.departments[d].questions })),
        { k: 'commit', title: 'Commitment', fields: cfg.commitment },
        { k: 'review', title: 'Review' },
      ];
    }, [cfg, path, picked]);
    const step = steps[Math.min(stepIdx, steps.length - 1)];
    const last = stepIdx >= steps.length - 1;

    /* Move focus to the step heading whenever the step changes (not on first paint). */
    useEffect(() => {
      if (!mounted.current) { mounted.current = true; return; }
      if (restored.current) { restored.current = false; return; } /* restoring a draft should not scroll the page */
      const t = topRef.current; if (t) { t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); t.focus({ preventScroll: true }); }
    }, [stepIdx, path, receipt]);

    const keyOf = (s, f) => (s.k === 'dept' ? s.d + '.' + f.id : 'general.' + f.id);
    const valOf = (s, f) => (s.k === 'dept' ? (answers.departments[s.d] || {})[f.id] : answers.general[f.id]);
    const setVal = (s, f, v) => {
      const key = keyOf(s, f);
      if (s.k === 'dept') setAnswers((a) => ({ ...a, departments: { ...a.departments, [s.d]: { ...(a.departments[s.d] || {}), [f.id]: v } } }));
      else setAnswers((a) => ({ ...a, general: { ...a.general, [f.id]: v } }));
      if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
    };
    const focusBad = () => setTimeout(() => { const b = document.querySelector('#apply-card [data-bad="1"]'); if (b) b.focus(); }, 0);

    const checkStep = (s) => {
      const errs = {};
      if (s.k === 'departments') { if (!picked.length) errs.departments = 'Pick at least one department.'; }
      else if (s.fields) for (const f of s.fields) { const m = apCheck(f, valOf(s, f)); if (m) errs[keyOf(s, f)] = m; }
      return errs;
    };
    const next = () => {
      const errs = checkStep(step); setErrors(errs);
      if (Object.keys(errs).length) { focusBad(); return; }
      setFormError(''); setStepIdx(stepIdx + 1);
    };
    const back = () => { setFormError(''); if (stepIdx === 0) { setPath(null); setErrors({}); } else setStepIdx(stepIdx - 1); };
    const reset = () => { setPath(null); setPicked([]); setAnswers({ general: {}, departments: {} }); setStepIdx(0); setErrors({}); setFormError(''); setReceipt(null); setHp(''); };

    const submit = async () => {
      /* Check every step again so nothing slips through if someone jumped around. */
      for (let i = 0; i < steps.length; i++) { const errs = checkStep(steps[i]); if (Object.keys(errs).length) { setErrors(errs); setStepIdx(i); setFormError('One of your answers needs attention.'); focusBad(); return; } }
      setBusy(true); setFormError('');
      try {
        const payload = { path, departments: path === 'join' ? picked : [], answers: { general: answers.general, departments: Object.fromEntries(picked.map((d) => [d, answers.departments[d] || {}])) }, website: hp };
        const res = await Sprout2Service.submitApplication(payload);
        try { sessionStorage.removeItem('cp-apply'); } catch (_) {}
        setReceipt({ ...res, path, picked: path === 'join' ? picked : [], name: (answers.general.name || '').trim() });
      } catch (err) {
        if (err.fields) {
          setErrors(err.fields);
          const bad = Object.keys(err.fields)[0], at = steps.findIndex((s) => (s.k === 'dept' ? bad.startsWith(s.d + '.') : s.k === 'departments' ? bad === 'departments' : s.fields && bad.startsWith('general.') && s.fields.some((f) => 'general.' + f.id === bad)));
          if (at >= 0) { setStepIdx(at); focusBad(); }
        }
        setFormError(err && err.message ? err.message : 'Could not send right now. Please try again.');
      } finally { setBusy(false); }
    };

    const card = (children) => h(SpotlightCard, { id: 'apply-card', className: 'ap-card' }, children);
    const title = (text, sub) => h('div', { className: 'ap-head' }, h('h3', { ref: topRef, tabIndex: -1, className: 'ap-title' }, text), sub ? h('p', { className: 'ap-sub' }, sub) : null);

    if (cfg === undefined) return card([title('Apply to the chapter'), h('p', { className: 'ap-sub' }, 'Loading the application...')]);
    if (cfg === null) return card([title('Apply to the chapter'), h('p', { className: 'ap-sub' }, 'The application could not load right now. Please refresh in a minute, or message @sbsprout2stem on Instagram.')]);

    /* ---- Done ---- */
    if (receipt) {
      const isJoin = receipt.path === 'join';
      return card([
        h('span', { key: 'b', className: 'cp-badge-gold' }, isJoin ? 'APPLICATION RECEIVED' : 'DISPATCH RECORDED'),
        h('h3', { key: 't', ref: topRef, tabIndex: -1, className: 'ap-title ap-title--done' }, 'Ticket ID: ' + receipt.ticketId),
        h('p', { key: 'p', className: 'ap-sub' }, isJoin
          ? 'Thank you, ' + receipt.name + '. Your application to ' + receipt.picked.join(' and ') + ' is in. A chapter officer will review it and email you with next steps. Keep your ticket ID in case you need to reach us.'
          : 'Thank you, ' + receipt.name + '. We have your message and will be in touch.'),
        h('button', { key: 'r', type: 'button', className: 'cp-btn cp-btn--outline', onClick: reset }, 'Submit another'),
      ]);
    }

    /* ---- Choose what you want to do ---- */
    if (!path) {
      return card([
        title('Apply to the chapter', 'What would you like to do?'),
        h('div', { key: 'o', className: 'ap-paths' }, Object.entries(cfg.paths).map(([k, p]) =>
          h('button', { key: k, type: 'button', className: 'ap-path' + (k === 'join' ? ' ap-path--main' : ''), onClick: () => { setPath(k); setStepIdx(0); setErrors({}); } },
            h('b', null, p.label), h('span', null, p.summary)))),
      ]);
    }

    /* ---- Steps ---- */
    const progress = steps.length > 1 ? h('ol', { className: 'ap-steps', 'aria-label': 'Application progress' }, steps.map((s, i) =>
      h('li', { key: s.k + (s.d || ''), className: i < stepIdx ? 'is-done' : i === stepIdx ? 'is-now' : '', 'aria-current': i === stepIdx ? 'step' : undefined },
        h('i', null, i < stepIdx ? '✓' : String(i + 1)), h('span', null, s.title)))) : null;

    let body;
    if (step.k === 'departments') {
      const max = cfg.paths.join.maxDepartments;
      const toggle = (d) => { setErrors({}); setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : p.length >= max ? p : [...p, d])); };
      body = [
        title('Choose your department' + (max > 1 ? 's' : ''), 'Pick up to ' + max + '. ' + (max > 1 ? 'The first one you pick is your first choice. ' : '') + 'Each has its own questions and requirements.'),
        h('div', { key: 'd', className: 'ap-depts', role: 'group', 'aria-label': 'Departments' }, Object.entries(cfg.departments).map(([d, info]) => {
          const on = picked.includes(d), full = !on && picked.length >= max;
          return h('label', { key: d, className: 'ap-dept' + (on ? ' is-on' : '') + (full ? ' is-full' : '') },
            h('input', { type: 'checkbox', checked: on, disabled: full, onChange: () => toggle(d), ...(errors.departments && d === Object.keys(cfg.departments)[0] ? { 'data-bad': '1', 'aria-invalid': 'true' } : {}) }),
            h('span', { className: 'ap-dept__top' }, h('span', { className: 'ap-dept__rune', 'aria-hidden': 'true' }, info.rune), h('b', null, d), on && picked.length > 1 ? h('em', null, picked[0] === d ? 'First choice' : 'Second choice') : null),
            h('span', { className: 'ap-dept__blurb' }, info.blurb),
            h('span', { className: 'ap-dept__reqs' }, h('u', null, 'Requirements'), h('ul', null, info.requirements.map((r) => h('li', { key: r }, r)))));
        })),
        errors.departments ? h('span', { key: 'e', className: 'rsvp-err', role: 'alert' }, errors.departments) : null,
      ];
    } else if (step.k === 'review') {
      const rows = [];
      cfg.about.forEach((f) => { const v = apShow(answers.general[f.id]); if (v) rows.push(['About you', 0, f.label, v]); });
      picked.forEach((d, i) => cfg.departments[d].questions.forEach((f) => { const v = apShow((answers.departments[d] || {})[f.id]); if (v) rows.push([d + (picked.length > 1 && i === 0 ? ' (first choice)' : ''), 2 + i, f.label, v]); }));
      cfg.commitment.forEach((f) => { const v = apShow(answers.general[f.id]); if (v) rows.push(['Commitment', 2 + picked.length, f.label, v]); });
      const groups = []; rows.forEach((r) => { let g = groups[groups.length - 1]; if (!g || g.name !== r[0]) groups.push(g = { name: r[0], at: r[1], items: [] }); g.items.push(r); });
      body = [
        title('Review your application', 'Check your answers, then send. You can edit any section.'),
        h('div', { key: 'rv', className: 'ap-review' }, groups.map((g) => h('section', { key: g.name, className: 'ap-rsec' },
          h('div', { className: 'ap-rsec__head' }, h('h4', null, g.name), h('button', { type: 'button', className: 'ap-link', onClick: () => setStepIdx(g.at) }, 'Edit')),
          h('dl', null, g.items.map((r, i) => [h('dt', { key: 'k' + i }, r[2]), h('dd', { key: 'v' + i }, r[3])]))))),
      ];
    } else {
      const sub = step.k === 'about' ? cfg.paths.join.blurb : step.k === 'dept' ? cfg.departments[step.d].blurb : step.k === 'commit' ? 'Almost done.' : cfg.paths[path].summary;
      body = [
        title(step.k === 'dept' ? step.d + ' questions' : step.k === 'about' ? 'Tell us about you' : step.k === 'commit' ? 'One last thing' : cfg.paths[path].label, sub),
        step.k === 'dept' ? h('div', { key: 'rq', className: 'ap-reqbox' }, h('b', null, 'What ' + step.d + ' members do'), h('ul', null, cfg.departments[step.d].requirements.map((r) => h('li', { key: r }, r)))) : null,
        h('div', { key: 'f', className: 'ap-fields' }, step.fields.map((f) => h(ApField, { key: keyOf(step, f), f, k: keyOf(step, f), value: valOf(step, f), error: errors[keyOf(step, f)], onChange: (v) => setVal(step, f, v) }))),
      ];
    }

    const single = steps.length === 1;
    return card([
      progress,
      h('div', { key: 'body', className: 'ap-body cp-panel-enter' }, body),
      h('input', { key: 'hp', type: 'text', className: 'rsvp-hp', tabIndex: -1, autoComplete: 'off', 'aria-hidden': 'true', value: hp, onChange: (e) => setHp(e.target.value), name: 'website' }),
      formError ? h('div', { key: 'fe', className: 'rsvp-err rsvp-err--form', role: 'alert' }, formError) : null,
      h('div', { key: 'nav', className: 'ap-nav' },
        h('button', { type: 'button', className: 'cp-btn cp-btn--outline', onClick: back, disabled: busy }, stepIdx === 0 ? 'Back to options' : 'Back'),
        last ? h('button', { type: 'button', className: 'cp-btn cp-btn--gold', onClick: submit, disabled: busy }, busy ? 'Sending...' : single ? 'Send' : 'Submit application')
             : h('button', { type: 'button', className: 'cp-btn cp-btn--gold', onClick: next }, 'Next')),
    ]);
  }

  /* ---- GoFundMe: the widget is rendered once; every other Donate link points to this section ---- */
  function GoFundMeEmbed() {
    const ref = useRef(null);
    useEffect(() => {
      /* GoFundMe's embed.js only scans the page when it loads, and React renders after load, so (re)inject it once the div exists */
      const old = document.getElementById('gfm-embed-js');
      if (old) old.remove();
      const sc = document.createElement('script');
      sc.id = 'gfm-embed-js';
      sc.defer = true;
      sc.src = 'https://www.gofundme.com/static/js/embed.js';
      document.body.appendChild(sc);
      return () => { sc.remove(); };
    }, []);
    return h('div', { ref, className: 'gfm-embed', 'data-url': GOFUNDME_WIDGET });
  }

  function DonateSection() {
    return h(
      'section',
      { id: 'donate', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container cp-reveal' },
        h('span', { className: 'cp-eyebrow' }, 'Support the chapter'),
        h('h2', { className: 'cp-heading' }, 'Help Fund Our Events'),
        h('p', { className: 'cp-lead' }, 'Sprout2STEM keeps STEM education accessible and free for students. Your donation pays for workshops, supplies and events run by our student volunteers.'),
        h(
          'div',
          { className: 'cp-grid-2', style: { alignItems: 'center', marginTop: '2rem' } },
          h(GoFundMeEmbed),
          h(
            'div',
            null,
            h('p', { style: { color: 'var(--cp-muted)' } }, 'Every dollar goes toward hands-on STEM events for the community. Can\u2019t give right now? Sharing the fundraiser helps just as much.'),
            h('div', { className: 'cp-hero__actions' },
              h('a', { href: GOFUNDME_URL, target: '_blank', rel: 'noopener noreferrer', className: 'cp-btn cp-btn--gold' }, 'Donate on GoFundMe'))
          )
        )
      )
    );
  }

  function FaqAndContactSection() {
    const [openFaq, setOpenFaq] = useState(0);

    return h(
      'section',
      { id: 'contact', className: 'cp-section' },
      h(
        'div',
        { className: 'cp-container cp-reveal' },
        h('span', { className: 'cp-eyebrow' }, 'Apply to join and get your questions answered'),
        h('h2', { className: 'cp-heading' }, 'Apply & FAQ'),
        h(
          'div',
          { className: 'cp-grid-2 ap-layout', style: { alignItems: 'start', marginTop: '2rem' } },
          h(
            SpotlightCard,
            null,
            h('h3', { style: { marginTop: 0, fontSize: '1.35rem' } }, 'Frequently Asked Questions'),
            FAQ_ITEMS.map((item, idx) =>
              h(
                'div',
                { key: item.q, className: 'cp-faq-item' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'cp-faq-btn',
                    'aria-expanded': openFaq === idx,
                    onClick: () => setOpenFaq(openFaq === idx ? -1 : idx),
                  },
                  h('span', null, item.q),
                  h(
                    'span',
                    {
                      style: {
                        color: 'var(--cp-yellow)',
                        fontFamily: 'var(--cp-font-mono)',
                        fontSize: '1.1rem',
                        transform: openFaq === idx ? 'rotate(45deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        display: 'inline-block',
                      },
                    },
                    '+'
                  )
                ),
                openFaq === idx
                  ? h(
                      'p',
                      { className: 'cp-panel-enter', style: { margin: '0.55rem 0 0', color: 'var(--cp-muted)', fontSize: '0.92rem' } },
                      item.a
                    )
                  : null
              )
            )
          ),
          h(ApplicationWizard, null)
        )
      )
    );
  }

  function Footer() {
    return h(
      'footer',
      { className: 'cp-footer' },
      h(
        'div',
        { className: 'cp-container nx-foot' },
        h(
          'div',
          { className: 'nx-foot__top' },
          h(
            'div',
            { className: 'nx-foot__brand' },
            h(VikingShieldLogo),
            h('div', null, h('div', { className: 'nx-foot__name' }, 'Sprout2STEM'), h('div', { className: 'nx-foot__sub' }, 'South Brunswick High School Chapter'))
          ),
          h(
            'nav',
            { className: 'nx-foot__links', 'aria-label': 'Footer' },
            NAV_ITEMS.map((item) => h('a', { key: item.id, href: '#' + item.id }, item.label)),
            h('a', { href: GOFUNDME_URL, target: '_blank', rel: 'noopener noreferrer' }, 'GoFundMe'),
            h('a', { href: SOCIAL_LINKS.instagram, target: '_blank', rel: 'noopener noreferrer' }, 'Instagram'),
            h('a', { href: SOCIAL_LINKS.youtube, target: '_blank', rel: 'noopener noreferrer' }, 'YouTube'),
            h('a', { href: SOCIAL_LINKS.tiktok, target: '_blank', rel: 'noopener noreferrer' }, 'TikTok')
          )
        ),
        h(
          'div',
          { className: 'nx-credit' },
          h('span', { className: 'nx-credit__label' }, 'Designed and developed by'),
          h('strong', { className: 'nx-credit__name' }, 'SBCPS Coding Department')
        ),
        h(
          'div',
          { className: 'nx-foot__bottom' },
          h('span', null, '\u00a9 ' + new Date().getFullYear() + ' Sprout2STEM. South Brunswick, New Jersey.'),
          h('a', { href: '#home' }, 'Back to top')
        )
      )
    );
  }

  /* ==========================================================================
     7. ROOT APPLICATION & DOM MOUNT
     ========================================================================== */

  function Sprout2App() {
    const reducedMotion = usePrefersReducedMotion();
    const scrollProgress = useScrollProgress();
    const [activeSection, setActiveSection] = useState('home');
    const [roster, setRoster] = useState(TEAM_ROSTER);
    const [disciplines, setDisciplines] = useState(STEM_DISCIPLINES);
    const [stats, setStats] = useState(CHAPTER_STATS);
    const [events, setEvents] = useState(EVENTS_DATA);

    useRevealOnScroll();

    useEffect(() => {
      ensureVikingStyles();

      let cancelled = false;
      Promise.all([
        Sprout2Service.getTeamRoster(),
        Sprout2Service.getStemDisciplines(),
        Sprout2Service.getChapterStats(),
        Sprout2Service.getEvents(),
      ]).then(([teamData, stemData, statsData, eventsData]) => {
        if (cancelled) return;
        setRoster(teamData);
        setDisciplines(stemData);
        setStats(statsData);
        setEvents(eventsData);
      });

      let navTick = false;
      const compute = () => {
        navTick = false;
        const scrollPos = window.scrollY + 180;
        for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
          const el = document.getElementById(NAV_ITEMS[i].id);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(NAV_ITEMS[i].id);
            break;
          }
        }
      };
      const onScroll = () => { if (!navTick) { navTick = true; requestAnimationFrame(compute); } };

      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        cancelled = true;
        window.removeEventListener('scroll', onScroll);
      };
    }, []);

    return h(
      Fragment,
      null,
      h(Navbar, { activeId: activeSection, scrollProgress }),
      h(
        'main',
        null,
        h(HeroSection, { reducedMotion }),
        h(PiInterlude, { stats }),
        h(AboutSection),
        h(StemSection, { disciplines }),
        h(ChapterSection, { stats }),
        h(TeamSection, { roster }),
        h(EventsSection, { events }),
        h(DonateSection),
        h(FaqAndContactSection)
      ),
      h(Footer)
    );
  }

  function mountApp() {
    let container = document.getElementById('root') || document.getElementById('app');
    if (!container) {
      container = document.createElement('div');
      container.id = 'root';
      document.body.appendChild(container);
    }
    const root = createRoot(container);
    root.render(h(Sprout2App));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountApp, { once: true });
  } else {
    mountApp();
  }
})();
