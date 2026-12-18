/**
 * Media Mashariki Africa — Serverless Interactive Studio UX & Motion Graphics Engine
 * Zero external runtime dependencies.
 */

(() => {
  'use strict';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = motion.matches;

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
  const parallaxLayers = document.querySelectorAll('.red-band-wave, .podcast-wave-bg, .podcast-feature');
  const contactEl = document.getElementById('contact');
  const podcastContent = document.querySelector('#podcast .container');
  const impactContent = document.querySelector('.impact-stories');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  // The podcast shortcut sits outside the main list. Follow the page order.
  const watchedSections = Array.from(document.querySelectorAll('main section[id]'))
    .filter((section) => navLinks.some((link) => link.hash === `#${section.id}`))
    .reverse();
  let activeSection;

  function updateActiveSection(atBottom) {
    // The final section can be too short to reach the usual scroll position.
    const current = atBottom ? watchedSections[0] :
      watchedSections.find((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4);
    if (!current || current === activeSection) return;
    activeSection = current;
    navLinks.forEach((link) => {
      const isActive = link.hash === `#${current.id}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function overlapsShortcuts(element) {
    const bounds = element?.getBoundingClientRect();
    return bounds && bounds.top < window.innerHeight && bounds.bottom > window.innerHeight - 90;
  }

  let scrollTicking = false;
  function updateScrollTelemetry() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const contactInView = contactEl && contactEl.getBoundingClientRect().top < window.innerHeight - 90;
    const hideShortcuts = contactInView || overlapsShortcuts(podcastContent) ||
      (window.innerWidth <= 860 && overlapsShortcuts(impactContent));
    updateActiveSection(scrollY >= docHeight - 1);
    document.body.classList.toggle('hide-shortcuts', hideShortcuts);
    if (headerEl) {
      headerEl.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (backToTopBtn) {
      const showBackToTop = scrollY > 600 && !hideShortcuts;
      backToTopBtn.classList.toggle('is-visible', showBackToTop);
      backToTopBtn.setAttribute('aria-hidden', String(!showBackToTop));
      backToTopBtn.tabIndex = showBackToTop ? 0 : -1;
    }
    if (playheadBar) {
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      playheadBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (!prefersReducedMotion) {
      if (heroBackdropEl && scrollY < window.innerHeight * 1.4) {
        const shift = Math.min(scrollY * 0.2, 130);
        heroBackdropEl.style.setProperty('--hero-parallax', `${shift.toFixed(1)}px`);
      }
      const vh = window.innerHeight || 1;
      parallaxLayers.forEach((layer) => {
        const parent = layer.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const progress = ((vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh + rect.height)) * 2;
        const clamped = Math.max(-1, Math.min(1, progress));
        layer.style.setProperty('--sec-p', clamped.toFixed(3));
      });
    }
    scrollTicking = false;
  }

  function scheduleScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollTelemetry);
  }
  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate);
  updateScrollTelemetry();

  /* --------------------------------------------------------------------------
     3. Cinema-Shutter Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up, .approach__icon');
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
  let feedPageStart = 0;
  let feedAutoTimer = null;
  let heroIsVisible = !('IntersectionObserver' in window);
  let feedIsHovered = false;
  let feedIsFocused = false;

  function updateFeedButtonWindow(index) {
    // Overlap the last page with the preceding frames to keep the strip full.
    if (index < feedPageStart || index >= feedPageStart + feedPageSize) {
      const page = Math.floor(index / feedPageSize);
      feedPageStart = Math.min(page * feedPageSize, Math.max(0, feedBtns.length - feedPageSize));
    }
    const pageEnd = feedPageStart + feedPageSize;

    feedBtns.forEach((btn, btnIndex) => {
      btn.hidden = btnIndex < feedPageStart || btnIndex >= pageEnd;
      btn.tabIndex = btnIndex === index ? 0 : -1;
      if (btn.hidden || btn.querySelector('img')) return;

      // Share the backdrop's cached photo. Only request previews for the visible strip.
      const photo = feedImgs.find((img) => img.dataset.feedImg === btn.dataset.feedTarget);
      if (!photo) return;
      const frame = new Image();
      frame.alt = '';
      frame.decoding = 'async';
      frame.fetchPriority = 'low';
      frame.src = photo.getAttribute('src') || photo.dataset.src;
      btn.setAttribute('aria-label', `${btn.textContent.trim()} · ${btn.dataset.feedHeadline}`);
      btn.prepend(frame);
    });

    if (feedPagePrevBtn) feedPagePrevBtn.disabled = feedPageStart === 0;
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
    if (!shutterFlashEl || motion.matches) return;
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
      if (isTarget && !motion.matches) {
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
    if (vfHeadlineEl) vfHeadlineEl.textContent = btn.getAttribute('data-feed-headline') || '';
    if (vfSubEl) vfSubEl.textContent = btn.getAttribute('data-feed-sub') || '';
  }

  function startFeedAutoCycle() {
    clearInterval(feedAutoTimer);
    if (
      motion.matches ||
      feedBtns.length < 2 ||
      document.hidden ||
      !heroIsVisible ||
      feedIsHovered ||
      feedIsFocused
    ) return;
    feedAutoTimer = setInterval(() => {
      activateFeed((activeFeedIndex + 1) % feedBtns.length, true);
    }, 5200);
  }

  feedBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activateFeed(idx, true);
      clearInterval(feedAutoTimer);
    });
    btn.addEventListener('keydown', (event) => {
      const count = feedBtns.length;
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (idx + count - 1) % count; break;
        case 'ArrowRight': next = (idx + 1) % count; break;
        case 'Home': next = 0; break;
        case 'End': next = count - 1; break;
        default: return;
      }
      event.preventDefault();
      activateFeed(next);
      feedBtns[next].focus({ preventScroll: true });
    });
  });

  if (feedPagePrevBtn) {
    feedPagePrevBtn.addEventListener('click', () => {
      const previousPage = Math.floor((feedPageStart - 1) / feedPageSize);
      activateFeed(previousPage * feedPageSize);
      clearInterval(feedAutoTimer);
    });
  }

  if (feedPageNextBtn) {
    feedPageNextBtn.addEventListener('click', () => {
      activateFeed(feedPageStart + feedPageSize);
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
  motion.addEventListener('change', startFeedAutoCycle);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(feedAutoTimer);
    else startFeedAutoCycle();
  });
  startFeedAutoCycle();

  /* --------------------------------------------------------------------------
     4. In-Page YouTube Episode Player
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
    const episodePoster = card.dataset.videoPoster || card.querySelector('img')?.src;
    lastPodcastVideoTrigger = card;
    if (podcastVideoTitle) podcastVideoTitle.textContent = episodeTitle;
    if (podcastVideoYoutubeLink) podcastVideoYoutubeLink.href = videoUrl;
    podcastVideoFrame.title = `${episodeTitle} — I TESTIFY! video`;
    if (podcastVideoPoster && episodePoster) podcastVideoPoster.src = episodePoster;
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

  document.querySelectorAll('#podcast [data-video-title]').forEach((card) => {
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

  // Each impact figure and the photo stack select the same field story.
  const impactStories = Array.from(document.querySelectorAll('[data-impact-story]'));
  const impactPhotos = document.querySelectorAll('.impact-print');
  const nextStory = document.querySelector('.impact-next');
  if (impactStories.length && nextStory) {
    let current = 0;
    function showStory(index) {
      current = index;
      impactStories.forEach((button, i) => {
        const selected = i === index;
        button.setAttribute('aria-expanded', String(selected));
        button.setAttribute('aria-disabled', String(selected));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
        impactPhotos[i].dataset.depth = (i - index + impactStories.length) % impactStories.length;
        impactPhotos[i].setAttribute('aria-hidden', String(!selected));
      });
      scheduleScrollUpdate();
    }
    impactStories.forEach((button, i) => {
      button.addEventListener('click', () => showStory(i));
    });
    nextStory.addEventListener('click', () => showStory((current + 1) % impactStories.length));
  }

  /* --------------------------------------------------------------------------
     5. Web Audio Reference Pad
     -------------------------------------------------------------------------- */
  const audioBtn = document.getElementById('audio-tone-toggle');
  const audioBtnIcon = document.getElementById('audio-btn-icon');
  const audioBtnLabel = document.getElementById('audio-btn-label');
  const eqVisualizer = document.getElementById('eq-visualizer');

  let isReferencePlaying = false;
  let audioCtx = null;
  let activeNodes = [];
  let audioStopTimeout = null;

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
    if (audioBtnLabel) audioBtnLabel.textContent = 'Play sound check';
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
        if (audioBtnLabel) audioBtnLabel.textContent = 'Stop sound check';
        if (eqVisualizer) eqVisualizer.classList.add('is-playing');

        audioStopTimeout = setTimeout(stopStudioChord, 4800);
      } catch {
        showToast('Audio playback blocked by browser settings.');
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Pointer tracking for cards and the featured podcast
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
     7. Stat counters and magnetic hero buttons
     -------------------------------------------------------------------------- */
  if (supportsFinePointer && !prefersReducedMotion) {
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

  // Count up the impact figures once when they enter the viewport.
  const metricValues = Array.from(document.querySelectorAll('.impact-story__number'));
  if ('IntersectionObserver' in window && metricValues.length && !prefersReducedMotion) {
    const animateMetric = (el) => {
      const raw = el.textContent.trim();
      if (motion.matches) return;
      const match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = match[2] || '';
      const startTime = performance.now();

      const step = (now) => {
        const t = motion.matches ? 1 : Math.min(1, (now - startTime) / 850);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(target * eased);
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

  // Both sliders advance by one card and pause on touch, focus or manual navigation.
  function setupCarousel(trackId, name) {
    const track = document.getElementById(trackId);
    if (!track || track.children.length < 2) return;
    const slider = track.parentElement;
    const rotationButton = slider.querySelector(`[data-${name}-rotation]`);
    const controls = rotationButton.parentElement;
    let rotating = !motion.matches;
    let visible = !('IntersectionObserver' in window);
    let hovering = false;
    let timer;

    function advance(direction) {
      const last = track.scrollWidth - track.clientWidth;
      const left = track.scrollLeft;
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      // Jump across the boundary without sweeping through every episode.
      const wrap = direction > 0 ? left >= last - 1 : left <= 1;
      const target = wrap ? (direction > 0 ? 0 : last) : left + direction * step;
      track.scrollTo({ left: target, behavior: wrap || motion.matches ? 'instant' : 'smooth' });
    }

    function scheduleRotation() {
      window.clearInterval(timer);
      if (rotating && visible && !hovering && !document.hidden) {
        timer = window.setInterval(() => {
          if (!podcastVideoModal?.open) advance(1);
        }, 8000);
      }
      const label = rotating ? 'Pause slideshow' : 'Play slideshow';
      if (rotationButton.hasAttribute('aria-label')) {
        rotationButton.setAttribute('aria-label', label);
        rotationButton.classList.toggle('is-paused', !rotating);
      } else {
        rotationButton.textContent = label;
      }
    }

    function pauseRotation() {
      rotating = false;
      scheduleRotation();
    }

    rotationButton.addEventListener('click', () => {
      rotating = !rotating;
      scheduleRotation();
    });
    controls.querySelector(`[data-${name}-prev]`).addEventListener('click', () => {
      pauseRotation();
      advance(-1);
    });
    controls.querySelector(`[data-${name}-next]`).addEventListener('click', () => {
      pauseRotation();
      advance(1);
    });
    track.addEventListener('focusin', pauseRotation);
    track.addEventListener('pointerdown', pauseRotation);
    track.addEventListener('wheel', pauseRotation, { passive: true });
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
      observer.observe(track);
    }
    controls.hidden = false;
    scheduleRotation();
  }

  setupCarousel('services-track', 'service');
  setupCarousel('podcast-episodes-rail', 'podcast');

  // Turn the visible covers toward the centre. Keep the links flat so swiping,
  // snap positions and keyboard focus don't move with the cover artwork.
  const episodeRail = document.getElementById('podcast-episodes-rail');
  if (episodeRail && episodeRail.children.length > 1) {
    const cards = episodeRail.children;
    let frame = 0;

    function turnCovers() {
      frame = 0;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      if (motion.matches || step <= 0) return;
      const halfSpan = (episodeRail.clientWidth - cards[0].offsetWidth) / 2;
      const centre = (episodeRail.scrollLeft + halfSpan) / step;
      const radius = Math.max(1, halfSpan / step);
      const first = Math.max(0, Math.floor(centre - radius));
      const last = Math.min(cards.length - 1, Math.ceil(centre + radius));
      for (let i = first; i <= last; i++) {
        const turn = Math.max(-1, Math.min(1, (centre - i) / radius));
        cards[i].style.setProperty('--turn', turn.toFixed(3));
      }
    }

    function scheduleCovers() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(turnCovers);
    }

    episodeRail.addEventListener('scroll', scheduleCovers, { passive: true });
    window.addEventListener('resize', scheduleCovers);
    motion.addEventListener('change', scheduleCovers);
    scheduleCovers();
  }

  // A single control pauses both partner rows without resetting their positions.
  const partners = document.getElementById('clients');
  const partnerToggle = partners?.querySelector('.partner-toggle');
  if (partnerToggle) {
    partnerToggle.hidden = false;
    partnerToggle.addEventListener('click', () => {
      const paused = partners.classList.toggle('is-paused');
      partnerToggle.querySelector('span').textContent = paused ? 'Resume scrolling' : 'Pause scrolling';
    });
  }

  // Keep the draft on this page until the visitor opens their chosen app.
  const draft = document.getElementById('contact-draft');
  if (draft) {
    const message = draft.querySelector('textarea');
    const channels = Array.from(contactEl.querySelectorAll('[data-message-param]'), (link) => ({
      link,
      base: link.href,
      param: link.dataset.messageParam
    }));

    function updateContactLinks() {
      const text = message.value.trim();
      channels.forEach(({ link, base, param }) => {
        const body = param === 'body' ? text.replace(/\n/g, '\r\n') : text;
        link.href = body ? `${base}?${param}=${encodeURIComponent(body)}` : base;
      });
    }

    message.addEventListener('input', updateContactLinks);
    window.addEventListener('pageshow', updateContactLinks);
    draft.hidden = false;
  }
})();
