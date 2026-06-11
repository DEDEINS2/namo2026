/* ════════════════════════════════════════
   VALENTINE'S SITE — script.js
   Premium Edition
   ════════════════════════════════════════ */
'use strict';

/* ─── GSAP REGISTER ─────────────────────── */
if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

/* ════════════════════════════════════════
   1. PRELOADER
   ════════════════════════════════════════ */
(function initPreloader() {
  const pl = document.getElementById('preloader');
  if (!pl) return;

  const done = () => {
    pl.classList.add('hidden');
    document.body.classList.remove('is-loading');
    initHeroEntrance();
  };

  window.addEventListener('load', () => setTimeout(done, 2300));
  setTimeout(done, 3800); // fallback
})();

/* ════════════════════════════════════════
   2. CANVAS — Corações + Pétalas + Brilhos
   ════════════════════════════════════════ */
(function initCanvas() {
  const canvas = document.getElementById('canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  /* ── Draw helpers ────────────────────── */

  function drawHeart(ctx, x, y, s, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo( 0,       s * 0.1, -s * 0.5,  s * 0.05, -s * 0.5, s * 0.3);
    ctx.bezierCurveTo(-s * 0.5, s * 0.55, 0,         s * 0.82,  0,       s);
    ctx.bezierCurveTo( 0,       s * 0.82, s * 0.5,   s * 0.55,  s * 0.5, s * 0.3);
    ctx.bezierCurveTo( s * 0.5, s * 0.1,  0,         s * 0.1,   0,       s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(ctx, x, y, rx, ry, rot, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSparkle(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    // 4-point star
    const arms = 4;
    ctx.beginPath();
    for (let i = 0; i < arms * 2; i++) {
      const angle = (i * Math.PI) / arms;
      const rad   = i % 2 === 0 ? r : r * 0.38;
      ctx.lineTo(Math.cos(angle) * rad, Math.sin(angle) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ── Palette ─────────────────────────── */
  const PALETTES = {
    heart:   ['#C4304F', '#D4425F', '#E8708A', '#8B1A2F'],
    petal:   ['#FFB0C0', '#F08090', '#D4A96A', '#FFC8D0'],
    sparkle: ['#D4A96A', '#F0CB8A', '#FFFFFF', '#C4304F'],
  };

  /* ── Particle ────────────────────────── */
  class Particle {
    constructor(initial) {
      this.reset(initial);
    }

    reset(initial = false) {
      const types = ['heart', 'heart', 'heart', 'petal', 'petal', 'sparkle'];
      this.type = types[Math.floor(Math.random() * types.length)];

      this.x    = Math.random() * W;
      this.y    = initial ? Math.random() * H * 1.2 : H + 40;
      this.vx   = (Math.random() - 0.5) * 0.6;
      this.vy   = -(0.35 + Math.random() * 1.1);
      this.rot  = Math.random() * Math.PI * 2;
      this.rotV = (Math.random() - 0.5) * 0.02;
      this.life = 0;

      if (this.type === 'heart') {
        this.size = 4 + Math.random() * 9;
        this.maxAlpha = 0.06 + Math.random() * 0.14;
        this.color = PALETTES.heart[Math.floor(Math.random() * PALETTES.heart.length)];
        this.maxLife = 220 + Math.random() * 180;
      } else if (this.type === 'petal') {
        this.rx = 3 + Math.random() * 5;
        this.ry = 7 + Math.random() * 11;
        this.maxAlpha = 0.08 + Math.random() * 0.18;
        this.color = PALETTES.petal[Math.floor(Math.random() * PALETTES.petal.length)];
        this.maxLife = 260 + Math.random() * 200;
        this.vx *= 1.4;
        this.vy *= 0.7;
      } else {
        this.size = 2 + Math.random() * 4;
        this.maxAlpha = 0.1 + Math.random() * 0.25;
        this.color = PALETTES.sparkle[Math.floor(Math.random() * PALETTES.sparkle.length)];
        this.maxLife = 140 + Math.random() * 120;
      }

      this.alpha = 0;
    }

    update() {
      this.x    += this.vx;
      this.y    += this.vy;
      this.rot  += this.rotV;
      this.life++;

      // Add gentle horizontal drift (Lissajous-like)
      this.x += Math.sin(this.life * 0.018 + this.rot) * 0.3;

      const p = this.life / this.maxLife;
      if (p < 0.12)      this.alpha = this.maxAlpha * (p / 0.12);
      else if (p > 0.65) this.alpha = this.maxAlpha * (1 - (p - 0.65) / 0.35);
      else               this.alpha = this.maxAlpha;

      if (this.life >= this.maxLife || this.y < -60) this.reset();
    }

    draw() {
      if (this.type === 'heart') {
        drawHeart(ctx, this.x, this.y, this.size, this.color, this.alpha);
      } else if (this.type === 'petal') {
        drawPetal(ctx, this.x, this.y, this.rx, this.ry, this.rot, this.color, this.alpha);
      } else {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        drawSparkle(ctx, 0, 0, this.size, this.color, this.alpha);
        ctx.restore();
      }
    }
  }

  /* ── Pool ────────────────────────────── */
  const COUNT = window.innerWidth < 600 ? 55 : 110;
  const particles = Array.from({ length: COUNT }, () => new Particle(true));

  /* ── Mouse burst (extra particles on click) ── */
  let burstQueue = [];

  window.addEventListener('mousedown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'AUDIO') return;
    for (let i = 0; i < 8; i++) {
      const p = new Particle(false);
      p.x = e.clientX;
      p.y = e.clientY;
      p.vy = -(1.5 + Math.random() * 2.5);
      p.vx = (Math.random() - 0.5) * 2.5;
      p.size = 6 + Math.random() * 8;
      p.maxAlpha = 0.5 + Math.random() * 0.4;
      p.maxLife = 60 + Math.random() * 50;
      p.type = Math.random() > 0.4 ? 'heart' : 'sparkle';
      p.color = Math.random() > 0.5 ? '#C4304F' : '#D4A96A';
      burstQueue.push(p);
    }
  });

  /* ── Loop ────────────────────────────── */
  function loop() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => { p.update(); p.draw(); });

    // Process burst queue
    burstQueue = burstQueue.filter(p => {
      p.update();
      p.draw();
      return p.life < p.maxLife;
    });

    requestAnimationFrame(loop);
  }

  loop();
})();

/* ════════════════════════════════════════
   3. CUSTOM CURSOR
   ════════════════════════════════════════ */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  const mouse  = { x: -200, y: -200 };
  const rPos   = { x: -200, y: -200 };

  document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%,-50%)`;
  });

  (function animRing() {
    rPos.x += (mouse.x - rPos.x) * 0.13;
    rPos.y += (mouse.y - rPos.y) * 0.13;
    ring.style.transform = `translate(${rPos.x}px, ${rPos.y}px) translate(-50%,-50%)`;
    requestAnimationFrame(animRing);
  })();

  document.addEventListener('mouseover', e => {
    if (e.target.closest('a, button, label, .pc, .rc')) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest('a, button, label, .pc, .rc')) {
      document.body.classList.remove('cursor-hover');
    }
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
})();

/* ════════════════════════════════════════
   4. HERO ENTRANCE
   ════════════════════════════════════════ */
function initHeroEntrance() {
  if (!window.gsap) { return; }
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to('.hero-eyebrow',  { opacity: 1, y: 0, duration: 1.0 })
    .to('.hero-title',    { opacity: 1, y: 0, duration: 1.1 }, '-=0.55')
    .to('.hero-tagline',  { opacity: 1, y: 0, duration: 0.9 }, '-=0.6')
    .to('.hero-divider',  { opacity: 1, duration: 0.7 },        '-=0.4')
    .to('.scroll-hint',   { opacity: 1, duration: 0.8 },        '-=0.2');
}

/* ════════════════════════════════════════
   5. SCROLL REVEAL
   ════════════════════════════════════════ */
(function initReveal() {
  if (!window.ScrollTrigger) {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return;
  }

  document.querySelectorAll('.reveal').forEach(el => {
    const delay = parseFloat(el.style.getPropertyValue('--d') || '0') / 1000;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.9, delay, ease: 'power3.out' });
        el.classList.add('in');
      },
      once: true,
    });
  });
})();

/* ════════════════════════════════════════
   6. PARALLAX (GSAP ScrollTrigger)
   ════════════════════════════════════════ */
(function initParallax() {
  if (!window.ScrollTrigger) return;

  gsap.to('.hero-content', {
    yPercent: 38, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  gsap.to('.hero-deco--l', {
    y: -130, x: -30, rotate: -28, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.8 },
  });

  gsap.to('.hero-deco--r', {
    y: -90, x: 30, rotate: 30, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 2.2 },
  });

  gsap.to('.hero-orb', {
    scale: 2, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // Quote section word parallax
  const qWord = document.querySelector('.qs-bg-word');
  if (qWord) {
    gsap.fromTo(qWord,
      { y: 70 }, { y: -70, ease: 'none',
      scrollTrigger: { trigger: '.quote-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
    });
  }
})();

/* ════════════════════════════════════════
   7. LIGHTBOX
   ════════════════════════════════════════ */
(function initLightbox() {
  const lb         = document.getElementById('lightbox');
  const lbImg      = document.getElementById('lbImg');
  const lbTitle    = document.getElementById('lbTitle');
  const lbCounter  = document.getElementById('lbCounter');
  const lbClose    = document.getElementById('lbClose');
  const lbPrev     = document.getElementById('lbPrev');
  const lbNext     = document.getElementById('lbNext');
  const lbBackdrop = document.getElementById('lbBackdrop');
  const lbDotsWrap = document.getElementById('lbDots');
  if (!lb) return;

  const cards  = Array.from(document.querySelectorAll('.pc[data-src]'));
  const photos = cards.map(c => ({ src: c.dataset.src, title: c.dataset.title || '' }));

  // Dots
  photos.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'lb-dot';
    dot.setAttribute('aria-label', `Foto ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    lbDotsWrap.appendChild(dot);
  });

  const dots = Array.from(lbDotsWrap.querySelectorAll('.lb-dot'));
  let current = 0;
  let animating = false;

  // Open
  cards.forEach((card, i) => {
    card.addEventListener('click', () => openAt(i));
  });

  function openAt(idx) {
    current = idx;
    setPhoto();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.gsap) {
      gsap.from(lbImg, { opacity: 0, scale: 0.88, duration: 0.45, ease: 'power3.out', clearProps: 'all' });
    }
  }

  function closeLb() {
    if (window.gsap) {
      gsap.to(lbImg, {
        opacity: 0, scale: 0.9, duration: 0.22, ease: 'power2.in',
        onComplete() {
          lb.classList.remove('open');
          document.body.style.overflow = '';
          gsap.set(lbImg, { clearProps: 'opacity,transform,scale' });
        },
      });
    } else {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function prev() { goTo((current - 1 + photos.length) % photos.length); }
  function next() { goTo((current + 1) % photos.length); }

  function goTo(idx) {
    if (animating || idx === current) return;
    animating = true;
    const dir = idx > current ? 1 : -1;
    current = idx;

    if (window.gsap) {
      gsap.to(lbImg, {
        opacity: 0, x: -40 * dir, duration: 0.18, ease: 'power2.in',
        onComplete() {
          setPhoto();
          gsap.fromTo(lbImg,
            { opacity: 0, x: 40 * dir },
            { opacity: 1, x: 0, duration: 0.32, ease: 'power2.out',
              clearProps: 'all',
              onComplete() { animating = false; }
            }
          );
        },
      });
    } else {
      setPhoto();
      animating = false;
    }
  }

  function setPhoto() {
    const p = photos[current];
    lbImg.src = p.src;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  lbClose.addEventListener('click', closeLb);
  lbBackdrop.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', prev);
  lbNext.addEventListener('click', next);

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLb();
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
  });

  // Swipe
  let touchX = 0;
  lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
  });
})();

/* ════════════════════════════════════════
   8. CLICK BURST (DOM layer)
   ════════════════════════════════════════ */
const BURST_SYMBOLS = ['❤', '💕', '💖', '✨', '🌹', '💗', '🌸'];

function dispatchBurst(cx, cy, count = 7) {
  for (let i = 0; i < count; i++) {
    const el  = document.createElement('span');
    el.classList.add('burst-particle');
    el.textContent = BURST_SYMBOLS[Math.floor(Math.random() * BURST_SYMBOLS.length)];

    const angle  = Math.random() * Math.PI * 2;
    const dist   = 40 + Math.random() * 90;
    const dx     = (Math.cos(angle) * dist).toFixed(1) + 'px';
    const dy     = (Math.sin(angle) * dist - 20).toFixed(1) + 'px';
    const rot    = ((Math.random() - 0.5) * 140).toFixed(1) + 'deg';
    const size   = (0.85 + Math.random() * 0.9).toFixed(2) + 'rem';
    const dur    = (0.5 + Math.random() * 0.35).toFixed(2) + 's';

    Object.assign(el.style, {
      left: cx + 'px',
      top:  cy + 'px',
      fontSize: size,
    });
    el.style.setProperty('--dx', dx);
    el.style.setProperty('--dy', dy);
    el.style.setProperty('--rot', rot);
    el.style.setProperty('--dur', dur);

    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

document.addEventListener('click', e => {
  if (e.target.tagName === 'INPUT') return;
  dispatchBurst(e.clientX, e.clientY, 7);
});

/* ════════════════════════════════════════
   9. MAGNETIC HOVER (reason cards)
   ════════════════════════════════════════ */
(function initMagnetic() {
  document.querySelectorAll('.rc, .pc').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r  = el.getBoundingClientRect();
      const dx = ((e.clientX - r.left - r.width  / 2) / r.width)  * 10;
      const dy = ((e.clientY - r.top  - r.height / 2) / r.height) * 10;

      if (el.classList.contains('rc')) {
        el.style.transform = `translateY(-9px) translate(${dx * 0.6}px, ${dy * 0.4}px)`;
      } else {
        // 3D tilt for photo cards
        const rx = ((e.clientY - r.top  - r.height / 2) / r.height) * -7;
        const ry = ((e.clientX - r.left - r.width  / 2) / r.width)  *  7;
        el.style.transform = `translateY(-8px) scale(1.015) perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });

    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
})();

/* ════════════════════════════════════════
   10. MUSIC PLAYER
   ════════════════════════════════════════ */
(function initMusic() {
  const btn   = document.getElementById('musicBtn');
  const audio = document.getElementById('bgAudio');
  const icon  = document.getElementById('mbIcon');
  const label = document.getElementById('musicLabel');
  if (!btn || !audio) return;

  let playing = false;

  btn.addEventListener('click', async () => {
    if (!playing) {
      try {
        audio.volume = 0;
        await audio.play();
        // Fade in até 10%
        let v = 0;
        const fadeIn = setInterval(() => {
          v = Math.min(v + 0.01, 0.10);
          audio.volume = v;
          if (v >= 0.10) clearInterval(fadeIn);
        }, 80);

        playing = true;
        btn.classList.add('playing');
        icon.textContent = '⏸';
        if (label) label.textContent = 'pausar';
      } catch {
        // No audio file — show tooltip
        if (label) {
          label.textContent = 'sem áudio';
          setTimeout(() => { label.textContent = 'música'; }, 2200);
        }
      }
    } else {
      // Fade out then pause
      let v = audio.volume;
      const fadeOut = setInterval(() => {
        v = Math.max(v - 0.01, 0);
        audio.volume = v;
        if (v <= 0) { clearInterval(fadeOut); audio.pause(); }
      }, 60);

      playing = false;
      btn.classList.remove('playing');
      icon.textContent = '♪';
      if (label) label.textContent = 'música';
    }
  });
})();

/* ════════════════════════════════════════
   11. SECTION GLOW on scroll (dark sections)
   ════════════════════════════════════════ */
(function initSectionGlow() {
  if (!window.ScrollTrigger) return;

  document.querySelectorAll('.gal-dark, .quote-section, .site-footer').forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(section,
          { '--glow-opacity': 0 },
          { '--glow-opacity': 1, duration: 1.2, ease: 'power2.out' }
        );
      },
      once: true,
    });
  });
})();
