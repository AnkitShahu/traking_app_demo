(() => {
  'use strict';

  const PAGES = [
    {
      title: '01 · Dashboard Command Center',
      route: 'Dashboard',
      src: './assets/screenshots/01-dashboard.png',
      alt: 'Growth Deck Dashboard showing KPI cards, urgent tasks, habit checklist, and pinned notices',
      caption: 'Unified home view with 4 interactive KPI cards, due/urgent tasks, daily habit checklist, intention banner, and pinned growth notices.'
    },
    {
      title: '02 · Daily Activity Tracker',
      route: 'Daily Activity',
      src: './assets/screenshots/02-daily-activity.png',
      alt: 'Daily Activity Tracker page with quick log form and 7-day chart',
      caption: 'Inline quick-log form (category, duration, energy level, takeaway), selected-day summary, and 7-day rolling minutes bar chart.'
    },
    {
      title: '03 · Growth Notices & Version History',
      route: 'Growth Notices',
      src: './assets/screenshots/03-growth-notices.png',
      alt: 'Growth Notices board displaying color-coded cards with stages, tags, and version counts',
      caption: 'Color-coded notice cards with growth stages (Seed, In Progress, Achieved, Reference), pinning, search, and automatic update snapshots.'
    },
    {
      title: '04 · Tasks & Todos Manager',
      route: 'Tasks & Todos',
      src: './assets/screenshots/04-tasks-todos.png',
      alt: 'Tasks and Todos view with priority filters, search bar, and pending tasks',
      caption: 'Filterable task list supporting priority levels, categories, recurring routines, due dates, and scheduled reminder alert timestamps.'
    },
    {
      title: '05 · Habit Streaks',
      route: 'Habit Streaks',
      src: './assets/screenshots/05-habit-streaks.png',
      alt: 'Habit Streaks view displaying five daily habits with 7-day tracking grids',
      caption: 'Daily micro-habit cards featuring custom colors, streak badges, motivational descriptions, and interactive 7-day check grids.'
    },
    {
      title: '06 · Goals & Long-Term Milestones',
      route: 'Goals & Growth',
      src: './assets/screenshots/06-goals-growth.png',
      alt: 'Goals and Growth view for long-term milestones and progress bars',
      caption: 'Clean workspace for quarterly and long-term milestones with target completion dates and percentage progress tracking.'
    },
    {
      title: '07 · Daily Reflection & Micro-Journal',
      route: 'Daily Journal',
      src: './assets/screenshots/07-daily-journal.png',
      alt: 'Daily Journal view with morning focus, evening wins, and mood selector',
      caption: 'Date-indexed split journal for morning focus priorities, evening review wins, and daily mood tracking synced to the Dashboard.'
    },
    {
      title: '08 · Daily Windows Alerts & Settings',
      route: 'Alerts & Settings',
      src: './assets/screenshots/08-alerts-settings.png',
      alt: 'Alerts and Settings view showing daily Windows Toast schedules and auto-start commands',
      caption: 'Daily Windows Toast schedules, synthesized Web Audio chime tester, upcoming task alerts, and Windows auto-start launcher commands.'
    }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SLIDE_INTERVAL_MS = 4200;

  // ==========================================
  // 1. HERO ANIMATED SHOWCASE CAROUSEL
  // ==========================================
  const showcaseShell = document.getElementById('showcaseShell');
  const stageSlides = Array.from(document.querySelectorAll('.stage-slide'));
  const stageThumbs = Array.from(document.querySelectorAll('.stage-thumb'));
  const stageTitle = document.getElementById('stageTitle');
  const stageProgressFill = document.getElementById('stageProgressFill');
  const carouselToggleBtn = document.getElementById('carouselToggleBtn');
  const carouselToggleIcon = document.getElementById('carouselToggleIcon');
  const carouselToggleLabel = document.getElementById('carouselToggleLabel');

  let activeSlide = 0;
  let isPaused = prefersReducedMotion;
  let slideTimer = null;

  function restartProgressBar() {
    if (!stageProgressFill) return;
    stageProgressFill.classList.remove('is-running');
    // Force reflow to restart CSS keyframe cleanly
    void stageProgressFill.offsetWidth;
    if (!isPaused && !prefersReducedMotion) {
      stageProgressFill.classList.add('is-running');
    } else {
      stageProgressFill.style.transform = 'scaleX(0)';
    }
  }

  const tr = (key, fallback) => (window.demoI18n ? window.demoI18n.t(key) : fallback);

  function showSlide(index, resetTimer = true) {
    activeSlide = (index + PAGES.length) % PAGES.length;
    stageSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlide));
    stageThumbs.forEach((thumb, i) => thumb.classList.toggle('is-active', i === activeSlide));
    if (stageTitle) {
      stageTitle.textContent = `https://grow-desk.vercel.app/ — ${tr(`slide.${activeSlide}.route`, PAGES[activeSlide].route)}`;
    }
    if (resetTimer) {
      scheduleNextSlide();
    }
  }

  function scheduleNextSlide() {
    if (slideTimer) {
      clearTimeout(slideTimer);
      slideTimer = null;
    }
    restartProgressBar();
    if (!isPaused && !prefersReducedMotion) {
      slideTimer = setTimeout(() => {
        showSlide(activeSlide + 1, true);
      }, SLIDE_INTERVAL_MS);
    }
  }

  function updateCarouselButton() {
    if (!carouselToggleBtn) return;
    if (isPaused) {
      carouselToggleIcon.innerHTML = '&#9654;';
      carouselToggleLabel.textContent = tr('carousel.play', 'Play');
      carouselToggleBtn.setAttribute('aria-label', 'Play screenshot slideshow');
      showcaseShell?.classList.add('is-paused');
    } else {
      carouselToggleIcon.innerHTML = '&#10074;&#10074;';
      carouselToggleLabel.textContent = tr('carousel.pause', 'Pause');
      carouselToggleBtn.setAttribute('aria-label', 'Pause screenshot slideshow');
      showcaseShell?.classList.remove('is-paused');
    }
  }

  carouselToggleBtn?.addEventListener('click', () => {
    isPaused = !isPaused;
    updateCarouselButton();
    scheduleNextSlide();
  });

  stageThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const idx = Number(thumb.dataset.goto);
      showSlide(idx, true);
    });
  });

  updateCarouselButton();
  showSlide(0, true);

  // ==========================================
  // 2. ARCHITECTURE FLOW PAUSE / PLAY
  // ==========================================
  const archFlow = document.getElementById('archFlow');
  const flowToggleBtn = document.getElementById('flowToggleBtn');
  const flowToggleIcon = document.getElementById('flowToggleIcon');
  const flowToggleLabel = document.getElementById('flowToggleLabel');
  let flowPaused = prefersReducedMotion;

  function updateFlowButton() {
    if (!flowToggleBtn) return;
    if (flowPaused) {
      archFlow?.classList.add('is-paused');
      flowToggleIcon.innerHTML = '&#9654;';
      flowToggleLabel.textContent = tr('arch.play', 'Play Flow');
      flowToggleBtn.setAttribute('aria-label', 'Play architecture flow animation');
    } else {
      archFlow?.classList.remove('is-paused');
      flowToggleIcon.innerHTML = '&#10074;&#10074;';
      flowToggleLabel.textContent = tr('arch.pause', 'Pause Flow');
      flowToggleBtn.setAttribute('aria-label', 'Pause architecture flow animation');
    }
  }

  flowToggleBtn?.addEventListener('click', () => {
    flowPaused = !flowPaused;
    updateFlowButton();
  });
  updateFlowButton();

  // ==========================================
  // 3. PAGE CATEGORY FILTER
  // ==========================================
  const filterButtons = Array.from(document.querySelectorAll('#pageFilters .filter-btn'));
  const pageCards = Array.from(document.querySelectorAll('#pagesList .page-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      pageCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match && card.classList.contains('js-reveal-pending')) {
          card.classList.add('js-reveal-visible');
        }
      });
    });
  });

  // ==========================================
  // 4. SCROLL REVEAL FALLBACK (only when CSS view-timeline unsupported)
  // ==========================================
  const supportsViewTimeline =
    window.CSS &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

  if (!supportsViewTimeline && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('js-reveal-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => {
      el.classList.add('js-reveal-pending');
      revealObserver.observe(el);
    });
  }

  // Scroll progress bar fallback when scroll() timeline unsupported
  const scrollProgressEl = document.querySelector('.scroll-progress');
  const supportsScrollTimeline = window.CSS && CSS.supports('animation-timeline: scroll()');
  if (scrollProgressEl && !supportsScrollTimeline && !prefersReducedMotion) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      scrollProgressEl.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // Subtle metric count-up on entry
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.countTo || '0');
          if (target > 0) {
            const duration = 650;
            const start = performance.now();
            const tick = (now) => {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = String(Math.round(target * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('[data-count-to]').forEach((el) => counterObserver.observe(el));
  }

  // ==========================================
  // 5. SIMULATED WINDOWS TOAST PREVIEW
  // ==========================================
  const previewToastBtn = document.getElementById('previewToastBtn');
  const demoToast = document.getElementById('demoToast');
  const demoToastClose = document.getElementById('demoToastClose');
  let toastTimeout = null;

  function playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(784, ctx.currentTime);
      gain1.gain.setValueAtTime(0.08, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.45);
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1046.5, ctx.currentTime);
        gain2.gain.setValueAtTime(0.09, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.55);
      }, 110);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  }

  function showDemoToast() {
    if (!demoToast) return;
    if (toastTimeout) clearTimeout(toastTimeout);
    demoToast.classList.add('is-open');
    demoToast.setAttribute('aria-hidden', 'false');
    playGentleChime();
    toastTimeout = setTimeout(hideDemoToast, 5500);
  }

  function hideDemoToast() {
    if (!demoToast) return;
    demoToast.classList.remove('is-open');
    demoToast.setAttribute('aria-hidden', 'true');
  }

  previewToastBtn?.addEventListener('click', showDemoToast);
  demoToastClose?.addEventListener('click', hideDemoToast);

  // ==========================================
  // 6. NATIVE <DIALOG> LIGHTBOX (with closedBy fallback)
  // ==========================================
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let lightboxIndex = 0;

  function renderLightbox(index) {
    lightboxIndex = (index + PAGES.length) % PAGES.length;
    const item = PAGES[lightboxIndex];
    lightboxTitle.textContent = tr(`slide.${lightboxIndex}.title`, item.title);
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = tr(`slide.${lightboxIndex}.lightbox`, item.caption);
  }

  window.addEventListener('demolanguagechange', () => {
    updateCarouselButton();
    updateFlowButton();
    if (stageTitle) {
      stageTitle.textContent = `https://grow-desk.vercel.app/ — ${tr(`slide.${activeSlide}.route`, PAGES[activeSlide].route)}`;
    }
    if (lightbox?.open) {
      renderLightbox(lightboxIndex);
    }
  });

  function openLightbox(index) {
    renderLightbox(index);
    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    }
  }

  document.querySelectorAll('[data-zoom-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.dataset.zoomIndex));
    });
  });

  lightboxPrev?.addEventListener('click', () => renderLightbox(lightboxIndex - 1));
  lightboxNext?.addEventListener('click', () => renderLightbox(lightboxIndex + 1));

  lightbox?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderLightbox(lightboxIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderLightbox(lightboxIndex + 1);
    }
  });

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  if (lightbox && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = lightbox.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightbox.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
    lightbox.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) lightbox.close();
    });
  }

  // ==========================================
  // 7. INTERACTIVE DAY PLANNER PREVIEW SWITCHER
  // ==========================================
  const ppGrid = document.getElementById('ppGrid');
  const ppModeBtns = Array.from(document.querySelectorAll('[data-pp-mode]'));
  ppModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.ppMode;
      ppModeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (!ppGrid) return;
      ppGrid.classList.toggle('mode-day', mode === 'day');
      ppGrid.classList.toggle('mode-month', mode === 'month');
    });
  });
})();
