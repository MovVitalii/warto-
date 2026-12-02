'use strict';

/* ==========================================================================
   Interakcja z emblematem (canvas):
   - ruch myszy: ślad cząsteczek, przechylenie emblematu, przyspieszenie obrotu
   - kliknięcie / dotyk: fala, wybuch cząsteczek, puls rdzenia
   ========================================================================== */

function initEmblemFx(host) {
  const canvas = host.querySelector('.emblem__fx');
  const core = host.querySelector('.core');
  const ctx = canvas.getContext('2d');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const MAX_PARTICLES = 260;
  const particles = [];
  const ripples = [];

  let width = 0;
  let height = 0;
  let running = false;
  let lastTime = 0;
  let spinRate = 1;
  let spinTarget = 1;
  let lastEmit = { x: 0, y: 0 };

  /* ---------- Rozmiar canvas ---------- */

  function resize() {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  new ResizeObserver(resize).observe(host);
  resize();

  /* ---------- Pomocnicze ---------- */

  function accentColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--c').trim() || '#7cf0c9';
  }

  function localPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function spawn(x, y, count, speed) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const v = speed * (0.4 + Math.random() * 0.6);

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v,
        life: 0,
        max: 700 + Math.random() * 800,
        size: 1.5 + Math.random() * 2.5
      });
    }

    if (particles.length > MAX_PARTICLES) {
      particles.splice(0, particles.length - MAX_PARTICLES);
    }
  }

  /** Zmienia prędkość istniejących animacji obrotu (.spin) bez „skoku” */
  function applySpinRate() {
    host.getAnimations({ subtree: true }).forEach(function (animation) {
      if (animation.animationName === 'spin') animation.playbackRate = spinRate;
    });
  }

  function pulseCore() {
    core.classList.remove('pulse');
    void core.getBoundingClientRect(); // restart animacji CSS
    core.classList.add('pulse');
  }

  /* ---------- Pętla animacji ---------- */

  function update(dt) {
    const cx = width / 2;
    const cy = height / 2;
    const drag = Math.exp(-0.002 * dt);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;

      if (p.life >= p.max) {
        particles.splice(i, 1);
        continue;
      }

      // lekki wir wokół środka — cząsteczki „krążą” razem z emblematem
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy) || 1;

      p.vx += (-dy / dist) * 0.0002 * dt;
      p.vy += (dx / dist) * 0.0002 * dt;
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 0.35 * dt;
      if (r.radius >= r.max) ripples.splice(i, 1);
    }
  }

  function draw() {
    const color = accentColor();
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    ripples.forEach(function (r) {
      ctx.globalAlpha = Math.max(0, 1 - r.radius / r.max) * 0.7;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    });

    particles.forEach(function (p) {
      ctx.globalAlpha = 1 - p.life / p.max;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
  }

  function frame(time) {
    const dt = Math.min(time - lastTime, 50);
    lastTime = time;

    spinRate += (spinTarget - spinRate) * Math.min(1, dt * 0.006);
    applySpinRate();
    update(dt);
    draw();

    const idle = !particles.length && !ripples.length &&
                 spinTarget === 1 && Math.abs(spinRate - 1) < 0.01;

    if (idle) {
      spinRate = 1;
      applySpinRate();
      running = false;
      return;
    }

    requestAnimationFrame(frame);
  }

  function wake() {
    if (running) return;
    running = true;
    lastTime = performance.now();
    requestAnimationFrame(frame);
  }

  /* ---------- Zdarzenia ---------- */

  canvas.addEventListener('pointerenter', function () {
    spinTarget = 2.5;
    wake();
  });

  canvas.addEventListener('pointermove', function (event) {
    const p = localPoint(event);

    // przechylenie emblematu w stronę kursora
    const nx = (p.x / width - 0.5) * 2;
    const ny = (p.y / height - 0.5) * 2;
    const svg = host.querySelector('svg');
    svg.style.setProperty('--rx', (-ny * 8).toFixed(2) + 'deg');
    svg.style.setProperty('--ry', (nx * 10).toFixed(2) + 'deg');

    // ślad cząsteczek co kilkanaście pikseli
    if (Math.hypot(p.x - lastEmit.x, p.y - lastEmit.y) > 14) {
      spawn(p.x, p.y, 2, 0.06);
      lastEmit = p;
    }

    wake();
  });

  canvas.addEventListener('pointerleave', function () {
    const svg = host.querySelector('svg');
    svg.style.setProperty('--rx', '0deg');
    svg.style.setProperty('--ry', '0deg');
    spinTarget = 1;
    wake();
  });

  canvas.addEventListener('pointerdown', function (event) {
    const p = localPoint(event);

    ripples.push({ x: p.x, y: p.y, radius: 0, max: width * 0.7 });
    spawn(p.x, p.y, 28, 0.28);
    spinRate = Math.max(spinRate, 7); // krótkie „kopnięcie” obrotu, potem wraca do normy
    pulseCore();
    wake();
  });
}
