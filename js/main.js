/* ════════════════════════════════════════
   main.js — All animations & interactions
   ════════════════════════════════════════ */

'use strict';

// ─── Wait for DOM ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ─── LOADER ──────────────────────────────────
  const loader    = document.getElementById('loader');
  const loaderFill= document.getElementById('loaderFill');
  const loaderNum = document.getElementById('loaderNum');
  let progress = 0;

  const loadInterval = setInterval(() => {
    progress += Math.random() * 14 + 4;
    if (progress >= 100) { progress = 100; clearInterval(loadInterval); endLoader(); }
    loaderFill.style.width = progress + '%';
    loaderNum.textContent  = Math.floor(progress);
  }, 80);

  function endLoader() {
    setTimeout(() => {
      gsap.to(loader, {
        opacity: 0, duration: 0.8, ease: 'power2.inOut',
        onComplete: () => { loader.style.display = 'none'; initSite(); }
      });
    }, 300);
  }

  // ─── INIT SITE (after loader) ────────────────
  function initSite() {
    initLenis();
    initGSAP();
    initCursor();
    initParticles();
    initGallery();
    initLightbox();
    initReasons();
    initTimeline();
    initCounter();
    initNav();
    initMusic();
    setHeroDate();
  }

  // ─── LENIS SMOOTH SCROLL ─────────────────────
  let lenis;
  function initLenis() {
    lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Scroll progress bar
    lenis.on('scroll', ({ progress }) => {
      document.getElementById('scrollBar').style.width = (progress * 100) + '%';
    });

    // Nav links smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) lenis.scrollTo(target, { offset: -80, duration: 1.6 });
      });
    });
  }

  // ─── GSAP ANIMATIONS ─────────────────────────
  function initGSAP() {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // Hero entrance
    gsap.fromTo('[data-reveal]', { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 1.1,
      stagger: 0.18, ease: 'power3.out', delay: 0.1
    });

    // Parallax on hero bg text
    gsap.to('.hero__bg-text', {
      y: 150, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
    });

    // Section reveals
    document.querySelectorAll('section:not(.hero) [data-reveal]').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        }
      );
    });

    // Counter strip entrance
    gsap.fromTo('.counter-item',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.counter-strip', start: 'top 85%', once: true }
      }
    );

    // Aurora orbs subtle parallax
    gsap.to('.aurora__orb--1', {
      y: -80, ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 2 }
    });
    gsap.to('.aurora__orb--2', {
      y: -60, ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 3 }
    });

    // Story cards stagger
    gsap.fromTo('.story__card',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.story__layout', start: 'top 80%', once: true }
      }
    );
  }

  // ─── CUSTOM CURSOR ───────────────────────────
  function initCursor() {
    const cursor = document.getElementById('cursor');
    const inner  = cursor.querySelector('.cursor__inner');
    const ring   = cursor.querySelector('.cursor__ring');
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      gsap.to(inner, { x: mx, y: my, duration: 0.08, ease: 'none' });
    });

    function animateRing() {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      gsap.set(ring, { x: rx, y: ry });
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effect on interactive elements
    const hovers = document.querySelectorAll('a, button, .gallery-item, .reason-card, .timeline__content');
    hovers.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  // ─── PARTICLES CANVAS ────────────────────────
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx    = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', () => { resize(); createParticles(); });

    function createParticles() {
      particles = Array.from({ length: 70 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        o: Math.random() * 0.6 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.008 + 0.004,
      }));
    }
    createParticles();

    function drawParticles() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x  += p.vx;
        p.y  += p.vy;
        p.phase += p.speed;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        const alpha = p.o * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,180,190,${alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  // ─── GALLERY BUILD ───────────────────────────
  function initGallery() {
    const grid = document.getElementById('galleryGrid');

    PHOTOS.forEach((photo, i) => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.dataset.index = i;
      item.innerHTML = `
        <img src="${photo.src}" alt="Memory ${i + 1}" loading="lazy" />
        <div class="gallery-item__overlay">
          <p class="gallery-item__caption">${photo.caption}</p>
        </div>
        <span class="gallery-item__num">${String(i + 1).padStart(2, '0')} / 17</span>
        <div class="gallery-item__zoom">⊕</div>
      `;
      item.addEventListener('click', () => openLightbox(i));
      grid.appendChild(item);
    });

    // GSAP stagger reveal
    gsap.fromTo('.gallery-item',
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.8, stagger: { each: 0.07, from: 'random' }, ease: 'power3.out',
        scrollTrigger: { trigger: '.gallery-grid', start: 'top 85%', once: true }
      }
    );
  }

  // ─── LIGHTBOX ────────────────────────────────
  let currentIdx = 0;
  function initLightbox() {
    const lb       = document.getElementById('lightbox');
    const img      = document.getElementById('lightboxImg');
    const caption  = document.getElementById('lightboxCaption');
    const count    = document.getElementById('lightboxCount');
    const closeBtn = document.getElementById('lightboxClose');
    const prev     = document.getElementById('lightboxPrev');
    const next     = document.getElementById('lightboxNext');

    window.openLightbox = idx => {
      currentIdx = idx;
      showLightboxItem();
      lb.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    function showLightboxItem() {
      const p = PHOTOS[currentIdx];
      gsap.fromTo(img, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
      img.src       = p.src;
      img.alt       = p.caption;
      caption.textContent = p.caption;
      count.textContent   = `${currentIdx + 1} / ${PHOTOS.length}`;
    }

    function closeLightbox() {
      lb.classList.remove('active');
      document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeLightbox);
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

    prev.addEventListener('click', () => {
      currentIdx = (currentIdx - 1 + PHOTOS.length) % PHOTOS.length;
      showLightboxItem();
    });
    next.addEventListener('click', () => {
      currentIdx = (currentIdx + 1) % PHOTOS.length;
      showLightboxItem();
    });

    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowLeft')   { currentIdx = (currentIdx - 1 + PHOTOS.length) % PHOTOS.length; showLightboxItem(); }
      if (e.key === 'ArrowRight')  { currentIdx = (currentIdx + 1) % PHOTOS.length; showLightboxItem(); }
    });

    // Touch swipe
    let touchX = 0;
    lb.addEventListener('touchstart', e => touchX = e.touches[0].clientX, { passive: true });
    lb.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) {
        currentIdx = dx < 0
          ? (currentIdx + 1) % PHOTOS.length
          : (currentIdx - 1 + PHOTOS.length) % PHOTOS.length;
        showLightboxItem();
      }
    });
  }

  // ─── REASONS ─────────────────────────────────
  function initReasons() {
    const grid = document.getElementById('reasonsGrid');

    REASONS.forEach((r, i) => {
      const card = document.createElement('div');
      card.className = 'reason-card';
      card.style.transitionDelay = `${(i % 4) * 0.08}s`;
      card.innerHTML = `
        <span class="reason-card__num">0${i + 1}</span>
        <h3 class="reason-card__title">${r.title}</h3>
        <p class="reason-card__text">${r.text}</p>
      `;
      grid.appendChild(card);
    });

    // Reveal
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reason-card').forEach(c => io.observe(c));
  }

  // ─── TIMELINE ────────────────────────────────
  function initTimeline() {
    const el = document.getElementById('timelineEl');

    TIMELINE.forEach((item, i) => {
      const isEven = i % 2 === 1;
      const div = document.createElement('div');
      div.className = 'timeline__item';

      const contentHTML = `
        <div class="timeline__content">
          <span class="timeline__emoji">${item.emoji}</span>
          <p class="timeline__date">${item.date}</p>
          <h3 class="timeline__title">${item.title}</h3>
          <p class="timeline__text">${item.text}</p>
        </div>`;
      const dotHTML = `<div class="timeline__dot-col"><div class="timeline__dot"></div></div>`;
      const emptyHTML = `<div class="timeline__empty"></div>`;

      div.innerHTML = isEven
        ? emptyHTML + dotHTML + contentHTML
        : contentHTML + dotHTML + emptyHTML;

      el.appendChild(div);
    });

    // Reveal
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.timeline__content').forEach(c => io.observe(c));
  }

  // ─── COUNTER ─────────────────────────────────
  function initCounter() {
    const now  = new Date();
    const diff = now - ANNIVERSARY_DATE;
    const days  = Math.max(1, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const hours = Math.max(1, Math.floor(diff / (1000 * 60 * 60)));

    function animCount(el, end, duration = 1600) {
      let start = 0, startTime = null;
      const step = ts => {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        el.textContent = Math.floor(progress * end);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = end;
      };
      requestAnimationFrame(step);
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animCount(document.getElementById('cntDays'), days);
          animCount(document.getElementById('cntHours'), hours, 2000);
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(document.getElementById('counterStrip'));
  }

  // ─── NAV SCROLL STATE ────────────────────────
  function initNav() {
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });
  }

  // ─── MUSIC ───────────────────────────────────
  function initMusic() {
    const btn  = document.getElementById('musicToggle');
    const audio = MUSIC_SRC ? new Audio(MUSIC_SRC) : null;
    if (!audio) { btn.style.opacity = '0.3'; btn.title = 'Add MUSIC_SRC in js/data.js'; return; }

    audio.loop = true; audio.volume = 0.35;
    let playing = false;

    btn.addEventListener('click', () => {
      if (playing) { audio.pause(); btn.classList.remove('playing'); }
      else { audio.play().catch(() => {}); btn.classList.add('playing'); }
      playing = !playing;
    });
  }

  // ─── HERO DATE ───────────────────────────────
  function setHeroDate() {
    const el = document.getElementById('heroDate');
    if (!el) return;
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    el.textContent = ANNIVERSARY_DATE.toLocaleDateString('en-GB', options);
  }

}); // end DOMContentLoaded
