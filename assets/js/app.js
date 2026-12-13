/**
 * Media Mashariki Africa — Serverless Interactive Studio UX & Motion Graphics Engine
 * Zero external runtime dependencies.
 */

(() => {
  'use strict';

  const STUDIO_WHATSAPP = '254723340413';
  const STUDIO_EMAIL = 'hzemirah@gmail.com';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('studio-toast');
  const toastTextEl = document.getElementById('studio-toast-text');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 4200);
  }

  /* --------------------------------------------------------------------------
     1. Live Eldoret (EAT) Clock & Viewfinder Timecode
     -------------------------------------------------------------------------- */
  const eatClockEl = document.getElementById('eat-clock');
  const timecodeEl = document.getElementById('vf-timecode');

  function updateClock() {
    if (!eatClockEl) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Nairobi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);
      eatClockEl.textContent = `${formatted} EAT`;
    } catch {
      eatClockEl.textContent = 'EAT UTC+3';
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  if (timecodeEl && !prefersReducedMotion) {
    let frame = 9;
    let sec = 6;
    setInterval(() => {
      frame = (frame + 1) % 24;
      if (frame === 0) sec = (sec + 1) % 60;
      const ss = String(sec).padStart(2, '0');
      const ff = String(frame).padStart(2, '0');
      timecodeEl.textContent = `00:20:${ss}:${ff}`;
    }, 125);
  }

  /* --------------------------------------------------------------------------
     2. Sticky Header, Scroll-Linked Playhead, Mobile Drawer & Scroll-Spy
     -------------------------------------------------------------------------- */
  const headerEl = document.getElementById('site-header');
  const playheadBar = document.getElementById('scroll-playhead-bar');
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawerEl = document.getElementById('mobile-drawer');
  const backToTopBtn = document.getElementById('back-to-top');

  function closeMobileDrawer(restoreFocus = false) {
    if (!menuBtn || !drawerEl) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    drawerEl.hidden = true;
    if (restoreFocus) menuBtn.focus();
  }

  if (menuBtn && drawerEl) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      drawerEl.hidden = isOpen;
    });

    drawerEl.querySelectorAll('[data-mobile-link]').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        closeMobileDrawer(true);
      }
    });

    document.addEventListener('click', (e) => {
      if (
        menuBtn.getAttribute('aria-expanded') === 'true' &&
        !drawerEl.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        closeMobileDrawer();
      }
    });
  }

  const heroBackdropEl = document.querySelector('.hero-stage__backdrop');
  const parallaxWaves = Array.from(document.querySelectorAll('.red-band-wave, .podcast-wave-bg'));

  let scrollTicking = false;
  function updateScrollTelemetry() {
    const scrollY = window.scrollY;
    if (headerEl) {
      headerEl.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (backToTopBtn) {
      const showBackToTop = scrollY > 600;
      backToTopBtn.classList.toggle('is-visible', showBackToTop);
      backToTopBtn.setAttribute('aria-hidden', String(!showBackToTop));
      backToTopBtn.tabIndex = showBackToTop ? 0 : -1;
    }
    if (playheadBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      playheadBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (!prefersReducedMotion) {
      if (heroBackdropEl && scrollY < window.innerHeight * 1.4) {
        const shift = Math.min(scrollY * 0.2, 130);
        heroBackdropEl.style.setProperty('--hero-parallax', `${shift.toFixed(1)}px`);
      }
      const vh = window.innerHeight || 1;
      parallaxWaves.forEach((wave) => {
        const parent = wave.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const progress = ((vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh + rect.height)) * 2;
        const clamped = Math.max(-1, Math.min(1, progress));
        wave.style.setProperty('--sec-p', clamped.toFixed(3));
      });
    }
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollTelemetry);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollTelemetry();

  // Scroll-Spy for Primary Nav
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const watchedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && watchedSections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const isActive = link.getAttribute('href') === id;
              link.classList.toggle('is-active', isActive);
              if (isActive) link.setAttribute('aria-current', 'location');
              else link.removeAttribute('aria-current');
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    watchedSections.forEach((sec) => spyObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
     3. Cinema-Shutter Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     4. Hero Live Broadcast Switcher + Shutter Wipe Stinger
     -------------------------------------------------------------------------- */
  const feedBtns = Array.from(document.querySelectorAll('[data-feed-target]'));
  const feedImgs = Array.from(document.querySelectorAll('[data-feed-img]'));
  const feedPageSize = 5;
  const feedPagePrevBtn = document.querySelector('[data-feed-page-prev]');
  const feedPageNextBtn = document.querySelector('[data-feed-page-next]');
  const camCodeEl = document.getElementById('vf-cam-code');
  const vfHeadlineEl = document.getElementById('vf-headline');
  const vfSubEl = document.getElementById('vf-sub');
  const viewfinderEl = document.querySelector('.hero-stage');
  const shutterFlashEl = document.getElementById('vf-shutter-flash');

  let activeFeedIndex = 0;
  let feedAutoTimer = null;
  let heroIsVisible = !('IntersectionObserver' in window);
  let feedIsHovered = false;
  let feedIsFocused = false;

  function updateFeedButtonWindow(index) {
    const pageStart = Math.floor(index / feedPageSize) * feedPageSize;
    const pageEnd = Math.min(pageStart + feedPageSize, feedBtns.length);

    feedBtns.forEach((btn, btnIndex) => {
      btn.hidden = btnIndex < pageStart || btnIndex >= pageEnd;
    });

    if (feedPagePrevBtn) feedPagePrevBtn.disabled = pageStart === 0;
    if (feedPageNextBtn) feedPageNextBtn.disabled = pageEnd >= feedBtns.length;
  }

  updateFeedButtonWindow(activeFeedIndex);

  function loadFeedImage(img) {
    if (!img) return '';
    const loadedSource = img.getAttribute('src');
    if (loadedSource) return loadedSource;
    const source = img.getAttribute('data-src');
    if (!source) return '';
    img.setAttribute('src', source);
    img.removeAttribute('data-src');
    return source;
  }

  function preloadFeedAt(index) {
    const targetKey = feedBtns[index]?.getAttribute('data-feed-target');
    const img = feedImgs.find((image) => image.getAttribute('data-feed-img') === targetKey);
    if (!img || img.getAttribute('src')) return;
    const preload = () => {
      if (!document.hidden) loadFeedImage(img);
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(preload, { timeout: 1400 });
    else window.setTimeout(preload, 650);
  }

  function triggerShutterFlash() {
    if (!shutterFlashEl || prefersReducedMotion) return;
    shutterFlashEl.classList.remove('is-flashing');
    void shutterFlashEl.offsetWidth;
    shutterFlashEl.classList.add('is-flashing');
  }

  function activateFeed(index, withFlash = true) {
    const btn = feedBtns[index];
    if (!btn) return;
    if (withFlash && index !== activeFeedIndex) triggerShutterFlash();

    activeFeedIndex = index;
    const targetKey = btn.getAttribute('data-feed-target');
    updateFeedButtonWindow(index);

    feedBtns.forEach((b, i) => {
      const selected = i === index;
      b.classList.toggle('is-active', selected);
      b.setAttribute('aria-selected', String(selected));
    });

    feedImgs.forEach((img) => {
      const isTarget = img.getAttribute('data-feed-img') === targetKey;
      img.classList.toggle('is-active', isTarget);
      if (isTarget && !prefersReducedMotion) {
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
      }
    });

    const activeImage = feedImgs.find((img) => img.getAttribute('data-feed-img') === targetKey);
    const backdropEl = viewfinderEl && viewfinderEl.querySelector('.hero-stage__backdrop');
    if (activeImage && backdropEl) {
      const source = loadFeedImage(activeImage);
      if (source) backdropEl.style.setProperty('--hero-backdrop-image', `url("${source}")`);
      backdropEl.classList.toggle('has-backdrop-fill', targetKey !== 'cam-a' && targetKey !== 'cam-f');
    }

    if (feedBtns.length > 1) preloadFeedAt((index + 1) % feedBtns.length);

    if (camCodeEl) camCodeEl.textContent = btn.getAttribute('data-feed-code') || '';
    if (vfHeadlineEl) vfHeadlineEl.innerHTML = btn.getAttribute('data-feed-headline') || '';
    if (vfSubEl) vfSubEl.textContent = btn.getAttribute('data-feed-sub') || '';
  }

  function startFeedAutoCycle() {
    if (
      prefersReducedMotion ||
      feedBtns.length < 2 ||
      document.hidden ||
      !heroIsVisible ||
      feedIsHovered ||
      feedIsFocused
    ) return;
    clearInterval(feedAutoTimer);
    feedAutoTimer = setInterval(() => {
      activateFeed((activeFeedIndex + 1) % feedBtns.length, true);
    }, 5200);
  }

  feedBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activateFeed(idx, true);
      clearInterval(feedAutoTimer);
    });
  });

  if (feedPagePrevBtn) {
    feedPagePrevBtn.addEventListener('click', () => {
      const pageStart = Math.floor(activeFeedIndex / feedPageSize) * feedPageSize;
      if (pageStart <= 0) return;
      activateFeed(Math.max(0, pageStart - feedPageSize), true);
      clearInterval(feedAutoTimer);
    });
  }

  if (feedPageNextBtn) {
    feedPageNextBtn.addEventListener('click', () => {
      const pageStart = Math.floor(activeFeedIndex / feedPageSize) * feedPageSize;
      const nextPageStart = pageStart + feedPageSize;
      if (nextPageStart >= feedBtns.length) return;
      activateFeed(nextPageStart, true);
      clearInterval(feedAutoTimer);
    });
  }

  if (viewfinderEl) {
    viewfinderEl.addEventListener('mouseenter', () => {
      feedIsHovered = true;
      clearInterval(feedAutoTimer);
    });
    viewfinderEl.addEventListener('mouseleave', () => {
      feedIsHovered = false;
      startFeedAutoCycle();
    });
    viewfinderEl.addEventListener('focusin', () => {
      feedIsFocused = true;
      clearInterval(feedAutoTimer);
    });
    viewfinderEl.addEventListener('focusout', () => {
      window.setTimeout(() => {
        feedIsFocused = viewfinderEl.contains(document.activeElement);
        startFeedAutoCycle();
      }, 0);
    });
  }
  if ('IntersectionObserver' in window && viewfinderEl) {
    const heroFeedObserver = new IntersectionObserver((entries) => {
      heroIsVisible = entries.some((entry) => entry.isIntersecting);
      if (heroIsVisible) startFeedAutoCycle();
      else clearInterval(feedAutoTimer);
    }, { threshold: 0.05 });
    heroFeedObserver.observe(viewfinderEl);
  }
  if (feedBtns.length > 1) preloadFeedAt(1);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(feedAutoTimer);
    else startFeedAutoCycle();
  });
  startFeedAutoCycle();

  /* --------------------------------------------------------------------------
     4a. I TESTIFY! Episode Thumbnail Carousel
     -------------------------------------------------------------------------- */
  const podcastRails = Array.from(document.querySelectorAll('.podcast-episodes__rail'));

  podcastRails.forEach((rail) => {
    const cards = Array.from(rail.querySelectorAll('.podcast-episode-card'));
    if (cards.length < 2) return;

    let activeIndex = 0;
    let isVisible = !('IntersectionObserver' in window);
    let isHovered = false;
    let isFocused = false;
    let isInteracting = false;
    let isAutoScrolling = false;
    let autoTimer = null;
    let scrollEndTimer = null;
    let interactionTimer = null;
    let autoScrollTimer = null;

    function setActiveCard(index) {
      activeIndex = index;
      cards.forEach((card, cardIndex) => {
        card.classList.toggle('is-active', cardIndex === index);
      });
    }

    function scrollToCard(index) {
      const card = cards[index];
      if (!card) return;
      const railRect = rail.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const left = rail.scrollLeft + cardRect.left - railRect.left - (rail.clientWidth - cardRect.width) / 2;

      isAutoScrolling = true;
      clearTimeout(autoScrollTimer);
      rail.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      autoScrollTimer = setTimeout(() => {
        isAutoScrolling = false;
      }, 900);
    }

    function nearestCardIndex() {
      const center = rail.getBoundingClientRect().left + rail.clientWidth / 2;
      let nearestIndex = 0;
      let nearestDistance = Infinity;

      cards.forEach((card, index) => {
        const cardRect = card.getBoundingClientRect();
        const distance = Math.abs(cardRect.left + cardRect.width / 2 - center);
        if (distance < nearestDistance) {
          nearestIndex = index;
          nearestDistance = distance;
        }
      });

      return nearestIndex;
    }

    function canAutoAdvance() {
      return !prefersReducedMotion && isVisible && !isHovered && !isFocused && !isInteracting && !document.hidden;
    }

    function scheduleNextCard() {
      clearTimeout(autoTimer);
      if (!canAutoAdvance()) return;

      autoTimer = setTimeout(() => {
        const nextIndex = (activeIndex + 1) % cards.length;
        setActiveCard(nextIndex);
        scrollToCard(nextIndex);
        scheduleNextCard();
      }, 4600);
    }

    setActiveCard(0);

    const sectionRoot = rail.closest('.podcast-band') || document;
    const prevBtn = sectionRoot.querySelector('[data-podcast-prev]');
    const nextBtn = sectionRoot.querySelector('[data-podcast-next]');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        clearTimeout(autoTimer);
        const step = rail.clientWidth >= 900 ? 2 : 1;
        const prevIndex = (activeIndex - step + cards.length) % cards.length;
        setActiveCard(prevIndex);
        scrollToCard(prevIndex);
        scheduleNextCard();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        clearTimeout(autoTimer);
        const step = rail.clientWidth >= 900 ? 2 : 1;
        const nextIndex = (activeIndex + step) % cards.length;
        setActiveCard(nextIndex);
        scrollToCard(nextIndex);
        scheduleNextCard();
      });
    }

    rail.addEventListener('mouseenter', () => {
      isHovered = true;
      clearTimeout(autoTimer);
    });
    rail.addEventListener('mouseleave', () => {
      isHovered = false;
      scheduleNextCard();
    });
    rail.addEventListener('focusin', () => {
      isFocused = true;
      clearTimeout(autoTimer);
    });
    rail.addEventListener('focusout', () => {
      window.setTimeout(() => {
        isFocused = rail.contains(document.activeElement);
        scheduleNextCard();
      }, 0);
    });
    rail.addEventListener('pointerdown', () => {
      isInteracting = true;
      clearTimeout(autoTimer);
      clearTimeout(interactionTimer);
    });
    window.addEventListener('pointerup', () => {
      if (!isInteracting) return;
      interactionTimer = setTimeout(() => {
        isInteracting = false;
        scheduleNextCard();
      }, 900);
    });
    rail.addEventListener('scroll', () => {
      if (isAutoScrolling) return;
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(() => {
        setActiveCard(nearestCardIndex());
        scheduleNextCard();
      }, 160);
    }, { passive: true });
    document.addEventListener('visibilitychange', scheduleNextCard);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        scheduleNextCard();
      }, { threshold: 0.15 });
      observer.observe(rail);
    } else {
      scheduleNextCard();
    }
  });

  /* --------------------------------------------------------------------------
     4b. In-Page YouTube Episode Player
     -------------------------------------------------------------------------- */
  const podcastVideoModal = document.getElementById('podcast-video-modal');
  const podcastVideoFrame = document.getElementById('podcast-video-frame');
  const podcastVideoTitle = document.getElementById('podcast-video-title');
  const podcastVideoClose = document.getElementById('podcast-video-close');
  const podcastVideoYoutubeLink = document.getElementById('podcast-video-youtube-link');
  const podcastVideoLoading = document.getElementById('podcast-video-loading');
  const podcastVideoPoster = document.getElementById('podcast-video-poster');
  const podcastVideoLoadingText = document.getElementById('podcast-video-loading-text');
  let lastPodcastVideoTrigger = null;
  let podcastVideoLoadingTimeout = null;

  function getYouTubeVideoId(url) {
    try {
      const parsedUrl = new URL(url, window.location.href);
      const host = parsedUrl.hostname.toLowerCase().replace(/^www\./, '');

      if (host === 'youtu.be') {
        return parsedUrl.pathname.split('/').filter(Boolean)[0] || null;
      }

      if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
        if (parsedUrl.pathname === '/watch') return parsedUrl.searchParams.get('v');
        const match = parsedUrl.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
        return match ? match[1] : null;
      }
    } catch {
      return null;
    }

    return null;
  }

  function openPodcastVideo(card) {
    if (!podcastVideoModal?.showModal || !podcastVideoFrame) return false;

    const videoUrl = card.href;
    const videoId = getYouTubeVideoId(videoUrl);
    if (!videoId || !/^[\w-]{6,}$/.test(videoId)) return false;

    const episodeTitle = card.getAttribute('data-video-title') || card.getAttribute('aria-label') || 'I TESTIFY! episode';
    const episodePoster = card.querySelector('.podcast-episode-card__art img');
    lastPodcastVideoTrigger = card;
    if (podcastVideoTitle) podcastVideoTitle.textContent = episodeTitle;
    if (podcastVideoYoutubeLink) podcastVideoYoutubeLink.href = videoUrl;
    podcastVideoFrame.title = `${episodeTitle} — I TESTIFY! video`;
    if (podcastVideoPoster && episodePoster) podcastVideoPoster.src = episodePoster.currentSrc || episodePoster.src;
    if (podcastVideoLoading) podcastVideoLoading.hidden = false;
    if (podcastVideoLoadingText) podcastVideoLoadingText.textContent = 'Loading video...';
    clearTimeout(podcastVideoLoadingTimeout);
    podcastVideoLoadingTimeout = setTimeout(() => {
      if (podcastVideoLoadingText && podcastVideoLoading && !podcastVideoLoading.hidden) {
        podcastVideoLoadingText.textContent = 'Still loading. You can also open the video on YouTube below.';
      }
    }, 12000);
    podcastVideoFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    podcastVideoModal.showModal();
    return true;
  }

  document.querySelectorAll('.podcast-episode-card').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (openPodcastVideo(card)) event.preventDefault();
    });
  });

  if (podcastVideoClose && podcastVideoModal?.close) {
    podcastVideoClose.addEventListener('click', () => podcastVideoModal.close());
  }

  if (podcastVideoModal) {
    podcastVideoFrame?.addEventListener('load', () => {
      if (!podcastVideoFrame.hasAttribute('src')) return;
      clearTimeout(podcastVideoLoadingTimeout);
      if (podcastVideoLoading) podcastVideoLoading.hidden = true;
    });

    podcastVideoModal.addEventListener('click', (event) => {
      if (event.target === podcastVideoModal) podcastVideoModal.close();
    });
    podcastVideoModal.addEventListener('close', () => {
      clearTimeout(podcastVideoLoadingTimeout);
      podcastVideoFrame?.removeAttribute('src');
      if (podcastVideoLoading) podcastVideoLoading.hidden = true;
      podcastVideoPoster?.removeAttribute('src');
      lastPodcastVideoTrigger?.focus();
      lastPodcastVideoTrigger = null;
    });
  }

  /* --------------------------------------------------------------------------
     5. 60fps HTML5 Canvas Dolby Oscilloscope + Web Audio Reference Pad
     -------------------------------------------------------------------------- */
  const audioBtn = document.getElementById('audio-tone-toggle');
  const audioBtnIcon = document.getElementById('audio-btn-icon');
  const audioBtnLabel = document.getElementById('audio-btn-label');
  const eqVisualizer = document.getElementById('eq-visualizer');
  const oscCanvas = document.getElementById('dolby-waveform-canvas');

  let isReferencePlaying = false;
  let audioCtx = null;
  let activeNodes = [];
  let audioStopTimeout = null;

  // Live Multi-Harmonic Oscilloscope Renderer
  if (oscCanvas && oscCanvas.getContext) {
    const ctx = oscCanvas.getContext('2d');
    let phase = 0;
    let currentAmp = 0.22;
    let canvasVisible = true;
    let previousFrameAt = 0;

    function drawOscilloscopeFrame(timestamp = 0) {
      if (prefersReducedMotion || !canvasVisible || document.hidden) return;
      if (timestamp - previousFrameAt < 34) {
        window.requestAnimationFrame(drawOscilloscopeFrame);
        return;
      }
      previousFrameAt = timestamp;
      const w = oscCanvas.width;
      const h = oscCanvas.height;
      const midY = h * 0.5;
      ctx.clearRect(0, 0, w, h);

      const targetAmp = isReferencePlaying ? 0.85 : 0.24;
      currentAmp += (targetAmp - currentAmp) * 0.08;

      // Center zero-crossing reference line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();

      // Secondary harmonic wave
      ctx.strokeStyle = 'rgba(255, 138, 117, 0.48)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const env = Math.sin((x / w) * Math.PI);
        const y =
          midY +
          Math.sin(x * 0.036 - phase * 1.6) * (h * 0.34 * currentAmp * env) +
          Math.cos(x * 0.018 + phase) * (h * 0.12 * currentAmp * env);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Primary Broadcast Vermilion Dolby carrier wave
      ctx.strokeStyle = '#EA442A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI);
        const y =
          midY +
          Math.sin(x * 0.024 + phase) * (h * 0.38 * currentAmp * env) +
          Math.sin(x * 0.055 - phase * 1.9) * (h * 0.14 * currentAmp * env);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += isReferencePlaying ? 0.14 : 0.045;
      if (!prefersReducedMotion && canvasVisible && !document.hidden) {
        window.requestAnimationFrame(drawOscilloscopeFrame);
      }
    }

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const oscObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const wasVisible = canvasVisible;
          canvasVisible = entry.isIntersecting;
          if (canvasVisible && !wasVisible) {
            window.requestAnimationFrame(drawOscilloscopeFrame);
          }
        });
      });
      oscObserver.observe(oscCanvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && canvasVisible && !prefersReducedMotion) {
        window.requestAnimationFrame(drawOscilloscopeFrame);
      }
    });
    drawOscilloscopeFrame();
  }

  function stopStudioChord() {
    clearTimeout(audioStopTimeout);
    isReferencePlaying = false;
    activeNodes.forEach((node) => {
      try {
        if (node.gain && audioCtx) {
          node.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.15);
        }
        setTimeout(() => {
          try { node.osc.stop(); } catch {}
        }, 250);
      } catch {}
    });
    activeNodes = [];
    if (audioBtn) audioBtn.setAttribute('aria-pressed', 'false');
    if (audioBtnIcon) audioBtnIcon.textContent = '▶';
    if (audioBtnLabel) audioBtnLabel.textContent = 'Test Studio Reference';
    if (eqVisualizer) eqVisualizer.classList.remove('is-playing');
  }

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      if (isReferencePlaying) {
        stopStudioChord();
        return;
      }

      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
          showToast('Web Audio is not supported in this browser.');
          return;
        }
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const freqs = [146.83, 220.0, 293.66, 369.99, 440.0];
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(920, audioCtx.currentTime);
        filter.connect(audioCtx.destination);

        freqs.forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.035 / (idx * 0.35 + 1), audioCtx.currentTime + 0.45);
          osc.connect(gain);
          gain.connect(filter);
          osc.start();
          activeNodes.push({ osc, gain });
        });

        isReferencePlaying = true;
        audioBtn.setAttribute('aria-pressed', 'true');
        if (audioBtnIcon) audioBtnIcon.textContent = '■';
        if (audioBtnLabel) audioBtnLabel.textContent = 'Playing Reference...';
        if (eqVisualizer) eqVisualizer.classList.add('is-playing');

        audioStopTimeout = setTimeout(stopStudioChord, 4800);
      } catch {
        showToast('Audio playback blocked by browser settings.');
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Interactive + Auto-Stepping 4-Stage Values Pipeline
     -------------------------------------------------------------------------- */
  const valueCards = Array.from(document.querySelectorAll('[data-value-card]'));
  const railFill = document.getElementById('values-rail-fill');
  const valuesPipelineEl = document.getElementById('values-pipeline');
  let activeValueIdx = 0;
  let valueAutoTimer = null;
  let valuesAreVisible = !('IntersectionObserver' in window);

  function activateValueStep(idx) {
    activeValueIdx = idx;
    valueCards.forEach((card, i) => {
      card.classList.toggle('is-active', i === idx);
    });
    if (railFill) {
      railFill.style.width = `${((idx + 1) / Math.max(valueCards.length, 1)) * 100}%`;
    }
  }

  function startValuesAutoCycle() {
    if (prefersReducedMotion || valueCards.length < 2 || document.hidden || !valuesAreVisible) return;
    clearInterval(valueAutoTimer);
    valueAutoTimer = setInterval(() => {
      activateValueStep((activeValueIdx + 1) % valueCards.length);
    }, 3600);
  }

  valueCards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      clearInterval(valueAutoTimer);
      activateValueStep(idx);
    });
    card.addEventListener('focus', () => {
      clearInterval(valueAutoTimer);
      activateValueStep(idx);
    });
    card.addEventListener('click', () => {
      clearInterval(valueAutoTimer);
      activateValueStep(idx);
    });
  });

  if (valuesPipelineEl) {
    valuesPipelineEl.addEventListener('mouseleave', startValuesAutoCycle);
    if ('IntersectionObserver' in window) {
      const valuesObserver = new IntersectionObserver((entries) => {
        valuesAreVisible = entries.some((entry) => entry.isIntersecting);
        if (valuesAreVisible) startValuesAutoCycle();
        else clearInterval(valueAutoTimer);
      }, { threshold: 0.1 });
      valuesObserver.observe(valuesPipelineEl);
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(valueAutoTimer);
    else startValuesAutoCycle();
  });
  startValuesAutoCycle();

  /* --------------------------------------------------------------------------
     7. Pointer-Tracked Cinema Spotlight & 3D Micro-Tilt on Service Bento Cards
     -------------------------------------------------------------------------- */
  const tiltCards = Array.from(document.querySelectorAll('[data-tilt-card]'));
  const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (supportsFinePointer && !prefersReducedMotion) {
    tiltCards.forEach((card) => {
      let rect = null;
      let pendingPointer = null;
      let pointerFrame = 0;

      card.addEventListener('pointerenter', () => {
        rect = card.getBoundingClientRect();
      });

      card.addEventListener('pointermove', (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        pendingPointer = { x: e.clientX, y: e.clientY };
        if (pointerFrame) return;
        pointerFrame = window.requestAnimationFrame(() => {
          pointerFrame = 0;
          if (!pendingPointer || !rect) return;
          const x = pendingPointer.x - rect.left;
          const y = pendingPointer.y - rect.top;
          const px = Math.min(1, Math.max(0, x / rect.width));
          const py = Math.min(1, Math.max(0, y / rect.height));
          card.style.setProperty('--mx', `${x.toFixed(0)}px`);
          card.style.setProperty('--my', `${y.toFixed(0)}px`);
          card.style.setProperty('--rx', `${((0.5 - py) * 2.8).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${((px - 0.5) * 2.8).toFixed(2)}deg`);
        });
      });

      card.addEventListener('pointerleave', () => {
        rect = null;
        pendingPointer = null;
        if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. Whole-Site Cinema Motion Graphics: Key-Light Glow, Stat Counters & Magnetic CTAs
     -------------------------------------------------------------------------- */
  if (supportsFinePointer && !prefersReducedMotion) {
    // Cursor-tracked studio key-light spotlight on narrative & approach cards
    const glowCards = Array.from(
      document.querySelectorAll('.value-card, .vm-card, .metric-chip, .about-story-card')
    );
    glowCards.forEach((card) => {
      let rect = null;
      let frameId = 0;
      let lastPos = null;

      card.addEventListener('pointerenter', () => {
        rect = card.getBoundingClientRect();
      });
      card.addEventListener('pointermove', (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        lastPos = { x: e.clientX, y: e.clientY };
        if (frameId) return;
        frameId = window.requestAnimationFrame(() => {
          frameId = 0;
          if (!lastPos || !rect) return;
          card.style.setProperty('--mx', `${(lastPos.x - rect.left).toFixed(0)}px`);
          card.style.setProperty('--my', `${(lastPos.y - rect.top).toFixed(0)}px`);
        });
      });
      card.addEventListener('pointerleave', () => {
        rect = null;
        lastPos = null;
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
      });
    });

    // Subtle magnetic micro-follow on hero CTAs
    const magneticBtns = Array.from(document.querySelectorAll('.hero-btn'));
    magneticBtns.forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 5;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3.5;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Smooth eased metric counter animation when About highlights scroll into view
  const metricValues = Array.from(document.querySelectorAll('.metric-chip__value'));
  if ('IntersectionObserver' in window && metricValues.length && !prefersReducedMotion) {
    const animateMetric = (el) => {
      const raw = (el.textContent || '').trim();
      const match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = match[2] || '';
      const start = target >= 1900 ? target - 16 : 0;
      const duration = target >= 1900 ? 950 : 850;
      const startTime = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(start + (target - start) * eased);
        el.textContent = `${current}${suffix}`;
        if (t < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    const metricObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateMetric(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    metricValues.forEach((el) => metricObserver.observe(el));
  }

  /* Service cards slide one position at a time, including after a swipe or resize. */
  const servicesTrack = document.getElementById('services-track');
  if (servicesTrack && servicesTrack.children.length > 1) {
    const slider = servicesTrack.closest('.services-slider');
    const controls = slider.querySelector('.services-slider__controls');
    const rotationButton = controls.querySelector('[data-service-rotation]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rotating = !motion.matches;
    let visible = !('IntersectionObserver' in window);
    let hovering = false;
    let timer;

    function slideService(direction) {
      const last = servicesTrack.scrollWidth - servicesTrack.clientWidth;
      const left = servicesTrack.scrollLeft;
      const step = servicesTrack.children[1].offsetLeft - servicesTrack.children[0].offsetLeft;
      let target = left + direction * step;
      if (direction > 0 && left >= last - 1) target = 0;
      if (direction < 0 && left <= 1) target = last;
      servicesTrack.scrollTo({ left: target, behavior: motion.matches ? 'instant' : 'smooth' });
    }

    function scheduleRotation() {
      window.clearInterval(timer);
      if (rotating && visible && !hovering && !document.hidden) {
        timer = window.setInterval(() => slideService(1), 8000);
      }
      rotationButton.textContent = rotating ? 'Pause slideshow' : 'Play slideshow';
    }

    function pauseRotation() {
      rotating = false;
      scheduleRotation();
    }

    rotationButton.addEventListener('click', () => {
      rotating = !rotating;
      scheduleRotation();
    });
    controls.querySelector('[data-service-prev]').addEventListener('click', () => {
      pauseRotation();
      slideService(-1);
    });
    controls.querySelector('[data-service-next]').addEventListener('click', () => {
      pauseRotation();
      slideService(1);
    });
    servicesTrack.addEventListener('focusin', pauseRotation);
    servicesTrack.addEventListener('pointerdown', pauseRotation);
    servicesTrack.addEventListener('wheel', pauseRotation, { passive: true });
    slider.addEventListener('pointerenter', (event) => {
      hovering = event.pointerType === 'mouse';
      scheduleRotation();
    });
    slider.addEventListener('pointerleave', () => {
      hovering = false;
      scheduleRotation();
    });
    document.addEventListener('visibilitychange', scheduleRotation);
    motion.addEventListener('change', () => {
      if (motion.matches) pauseRotation();
    });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        scheduleRotation();
      }, { threshold: 0.2 });
      observer.observe(servicesTrack);
    }
    controls.hidden = false;
    scheduleRotation();
  }

  /* --------------------------------------------------------------------------
     9. Service Chips, Smart Pre-Selection & Lead-Time Readiness Meter
     -------------------------------------------------------------------------- */
  const briefChips = Array.from(document.querySelectorAll('[data-brief-chip]'));
  const serviceSelectBtns = Array.from(document.querySelectorAll('[data-select-service]'));

  function toggleBriefChip(chip, forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !chip.classList.contains('is-selected');
    chip.classList.toggle('is-selected', next);
    chip.setAttribute('aria-pressed', String(next));
  }

  briefChips.forEach((chip) => {
    chip.addEventListener('click', () => toggleBriefChip(chip));
  });

  serviceSelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-select-service');
      const targetChip = briefChips.find((c) => c.getAttribute('data-brief-chip') === serviceName);
      if (targetChip) {
        toggleBriefChip(targetChip, true);
      }
      const contactSec = document.getElementById('contact');
      if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected "${serviceName}" in your production brief.`);
    });
  });

  const eventDateInput = document.getElementById('event-date');
  const meterStatus = document.getElementById('prep-meter-status');
  const meterFill = document.getElementById('prep-meter-fill');
  const meterHint = document.getElementById('prep-meter-hint');

  function getLeadTimeTier() {
    if (!eventDateInput || !eventDateInput.value) {
      return { label: 'Flexible / TBD', width: '35%', days: null };
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${eventDateInput.value}T00:00:00`);
    const diffDays = Math.ceil((chosen - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        label: 'Past Date Selected',
        width: '15%',
        hint: 'Please select an upcoming shoot or event date so we can plan crew availability.',
        days: diffDays
      };
    }
    if (diffDays <= 7) {
      return {
        label: `Rapid-Response (${diffDays}d lead)`,
        width: '45%',
        hint: 'Short-notice deployment—dispatch via WhatsApp immediately to lock camera & audio crew.',
        days: diffDays
      };
    }
    if (diffDays <= 21) {
      return {
        label: `Standard Prep (${diffDays}d lead)`,
        width: '76%',
        hint: 'Great window for run-of-show alignment, crew call sheets, and multi-cam rigging.',
        days: diffDays
      };
    }
    return {
      label: `Optimal Early Booking (${diffDays}d lead)`,
      width: '100%',
      hint: 'Maximum readiness unlocked: full site reconnaissance, pre-event scripting, and zero-chance execution.',
      days: diffDays
    };
  }

  if (eventDateInput) {
    eventDateInput.addEventListener('change', () => {
      const tier = getLeadTimeTier();
      if (meterStatus) meterStatus.textContent = tier.label;
      if (meterFill) meterFill.style.width = tier.width;
      if (meterHint && tier.hint) meterHint.textContent = tier.hint;
    });
  }

  /* --------------------------------------------------------------------------
     10. Serverless Brief Formatter & Instant Multi-Channel Dispatch
     -------------------------------------------------------------------------- */
  const briefForm = document.getElementById('brief-form');
  const emailBtn = document.getElementById('dispatch-email-btn');
  const copyBtn = document.getElementById('copy-brief-btn');

  function collectBriefPayload() {
    const name = (document.getElementById('client-name')?.value || '').trim();
    const org = (document.getElementById('client-org')?.value || '').trim();
    const email = (document.getElementById('client-email')?.value || '').trim();
    const phone = (document.getElementById('client-phone')?.value || '').trim();
    const sector = document.getElementById('client-sector')?.value || 'Corporate / Institutional';
    const eventDate = document.getElementById('event-date')?.value || 'TBD / Flexible';
    const notes = (document.getElementById('project-brief')?.value || '').trim();

    const selectedServices = briefChips
      .filter((c) => c.classList.contains('is-selected'))
      .map((c) => c.getAttribute('data-brief-chip'));

    const refId = `MMA-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    const tier = getLeadTimeTier();

    const formattedText = [
      `*MEDIA MASHARIKI AFRICA — PRODUCTION BRIEF (${refId})*`,
      `-----------------------------------------`,
      `• *Client:* ${name || 'Not provided'}${org ? ` (${org})` : ''}`,
      `• *Sector:* ${sector}`,
      `• *Services:* ${selectedServices.length ? selectedServices.join(', ') : 'General Consultation'}`,
      `• *Target Date:* ${eventDate} (${tier.label})`,
      email ? `• *Email:* ${email}` : null,
      phone ? `• *Phone:* ${phone}` : null,
      notes ? `\n*Project Objectives & Venue:*\n${notes}` : null
    ]
      .filter(Boolean)
      .join('\n');

    return { name, email, refId, selectedServices, formattedText };
  }

  function validateMinimumFields(payload) {
    if (!payload.name) {
      document.getElementById('client-name')?.focus();
      showToast('Please enter your name before dispatching your brief.');
      return false;
    }
    return true;
  }

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = collectBriefPayload();
      if (!validateMinimumFields(payload)) return;

      const waUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(payload.formattedText)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast(`Opening WhatsApp brief (${payload.refId}) for CEO Zemirah Harrup's desk.`);
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const payload = collectBriefPayload();
      if (!validateMinimumFields(payload)) return;

      const subject = `Production Brief [${payload.refId}] — ${payload.selectedServices.join(', ') || 'Media Mashariki Africa'}`;
      const plainBody = payload.formattedText.replace(/\*/g, '');
      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`;
      showToast(`Prepared email brief (${payload.refId}) to ${STUDIO_EMAIL}.`);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const payload = collectBriefPayload();
      const plainBody = payload.formattedText.replace(/\*/g, '');
      try {
        await navigator.clipboard.writeText(plainBody);
        showToast(`Copied brief (${payload.refId}) to clipboard.`);
      } catch {
        showToast('Could not access clipboard automatically—please use WhatsApp or Email.');
      }
    });
  }
})();
