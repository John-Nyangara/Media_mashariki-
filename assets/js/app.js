/**
 * Media Mashariki Africa — Serverless Interactive Studio UX & Motion Graphics Engine
 * Zero external runtime dependencies.
 */

(() => {
  'use strict';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = motion.matches;

  // Sticky header, scroll progress and mobile navigation.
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
    scheduleScrollUpdate();
    if (restoreFocus) menuBtn.focus();
  }

  if (menuBtn && drawerEl) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      drawerEl.hidden = isOpen;
      scheduleScrollUpdate();
    });

    drawerEl.querySelectorAll('[data-mobile-link]').forEach((link) => {
      link.addEventListener('click', () => closeMobileDrawer());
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
  const heroContent = document.querySelector('.hero-stage__container');
  const mobileHero = window.matchMedia('(max-width: 860px)');
  mobileHero.addEventListener('change', () => closeMobileDrawer());
  const parallaxLayers = document.querySelectorAll('.red-band-wave, .podcast-wave-bg, .podcast-feature');
  const contactEl = document.getElementById('contact');
  const podcastContent = document.querySelector('#podcast .container');
  const serviceContent = document.querySelector('.services-grid');
  const impactContent = document.querySelector('.impact-stories');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link], [data-mobile-link]'));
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
    const hideShortcuts = drawerEl?.hidden === false || contactInView || overlapsShortcuts(podcastContent) || overlapsShortcuts(serviceContent) ||
      (mobileHero.matches && (overlapsShortcuts(heroContent) || overlapsShortcuts(impactContent)));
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
      if (heroBackdropEl && !mobileHero.matches && scrollY < window.innerHeight * 1.4) {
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

  // Reveal each section once, just before it comes into view.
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
      { rootMargin: '0px 0px 60px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Pause each slideshow while its section or the browser tab is out of view.
  function watchSlideshow(element, update, threshold) {
    let visible = !('IntersectionObserver' in window);
    const refresh = () => update(visible && !document.hidden);
    if (!visible) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      }, { threshold });
      observer.observe(element);
    }
    document.addEventListener('visibilitychange', refresh);
    refresh();
  }

  function setRotationLabel(button, paused, name = 'slideshow') {
    if (!button) return;
    const label = (paused ? 'Play ' : 'Pause ') + name;
    if (button.hasAttribute('aria-label')) {
      button.setAttribute('aria-label', label);
      button.classList.toggle('is-paused', paused);
    } else {
      button.textContent = label;
    }
  }

  // The hero images and tabs are rendered from the same ordered stories.
  const feedBtns = Array.from(document.querySelectorAll('[data-feed-target]'));
  const feedImgs = document.querySelectorAll('[data-feed-img]');
  const feedPageSize = Number(document.querySelector('[data-page-size]')?.dataset.pageSize) || 1;
  const feedNumber = document.querySelector('[data-feed-number]');
  const feedCaption = document.querySelector('.hero-caption');
  const feedRotation = document.querySelector('.hero-rotation');
  const camCodeEl = document.getElementById('vf-cam-code');
  const vfHeadlineEl = document.getElementById('vf-headline');
  const vfSubEl = document.getElementById('vf-sub');
  const viewfinderEl = document.querySelector('.hero-stage');
  const shutterFlashEl = document.getElementById('vf-shutter-flash');

  let activeFeedIndex = 0;
  let feedPageStart = 0;
  let feedAutoTimer = null;
  let heroIsVisible = false;
  const saveData = navigator.connection?.saveData;
  let feedPaused = motion.matches || saveData === true;
  let swipeStart = null;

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

      // The filmstrip uses previews instead of downloading every full-size photo.
      const photo = feedImgs[btnIndex];
      if (!photo) return;
      const frame = new Image();
      frame.alt = '';
      frame.decoding = 'async';
      frame.fetchPriority = 'low';
      frame.src = photo.dataset.preview;
      btn.setAttribute('aria-label', `${btn.textContent.trim()} · ${btn.dataset.feedHeadline}`);
      btn.prepend(frame);
    });

    if (feedNumber) feedNumber.textContent = String(index + 1).padStart(2, '0');
  }

  function loadFeedImage(img) {
    if (img.dataset.src) {
      img.srcset = img.dataset.srcset;
      img.src = img.dataset.src;
      delete img.dataset.src;
      delete img.dataset.srcset;
    }
  }

  function preloadFeedAt(index) {
    const img = feedImgs[index];
    if (!img || img.getAttribute('src')) return;
    const preload = () => {
      if (!document.hidden && !feedPaused && heroIsVisible && index === (activeFeedIndex + 1) % feedImgs.length) loadFeedImage(img);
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
    updateFeedButtonWindow(index);

    feedBtns.forEach((b, i) => {
      const selected = i === index;
      b.classList.toggle('is-active', selected);
      b.setAttribute('aria-selected', String(selected));
    });

    feedImgs.forEach((img, i) => {
      const isTarget = i === index;
      img.classList.toggle('is-active', isTarget);
      if (isTarget && !motion.matches) {
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
      }
    });

    const activeImage = feedImgs[index];
    if (activeImage && heroBackdropEl) {
      loadFeedImage(activeImage);
      // Reuse the preview behind uncropped photos for the blurred background.
      const preview = new URL(activeImage.dataset.preview, document.baseURI);
      heroBackdropEl.style.setProperty('--hero-backdrop-image', 'url("' + preview.href + '")');
      heroBackdropEl.classList.toggle('has-backdrop-fill', !activeImage.hasAttribute('data-no-blur'));
    }


    if (camCodeEl) camCodeEl.textContent = btn.dataset.feedCode || '';
    if (vfHeadlineEl) vfHeadlineEl.textContent = btn.dataset.feedHeadline || '';
    if (vfSubEl) vfSubEl.textContent = btn.dataset.feedSub || '';
    scheduleScrollUpdate();
  }

  function startFeedAutoCycle() {
    clearTimeout(feedAutoTimer);
    setRotationLabel(feedRotation, feedPaused, 'hero slideshow');
    if (feedCaption) feedCaption.setAttribute('aria-live', feedPaused ? 'polite' : 'off');
    if (feedPaused || swipeStart || feedBtns.length < 2 || !heroIsVisible) return;
    const next = (activeFeedIndex + 1) % feedBtns.length;
    if (!saveData) preloadFeedAt(next);
    feedAutoTimer = setTimeout(() => {
      activateFeed(next);
      startFeedAutoCycle();
    }, 7000);
  }

  function selectFeed(index) {
    feedPaused = true;
    startFeedAutoCycle();
    activateFeed(index);
  }

  feedRotation?.addEventListener('click', () => {
    feedPaused = !feedPaused;
    startFeedAutoCycle();
  });

  // A horizontal swipe changes one photo. Leave scrolling and zooming to the browser.
  heroBackdropEl?.addEventListener('pointerdown', (event) => {
    if (!mobileHero.matches || !event.isPrimary || event.pointerType === 'mouse' || !feedBtns.length) return;
    swipeStart = { x: event.clientX, y: event.clientY };
    clearTimeout(feedAutoTimer);
  });
  heroBackdropEl?.addEventListener('pointerup', (event) => {
    if (!swipeStart || !event.isPrimary) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      const count = feedBtns.length;
      selectFeed((activeFeedIndex + (dx < 0 ? 1 : -1) + count) % count);
    } else {
      startFeedAutoCycle();
    }
  });
  heroBackdropEl?.addEventListener('pointercancel', () => {
    swipeStart = null;
    startFeedAutoCycle();
  });

  feedBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectFeed(idx));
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
      selectFeed(next);
      feedBtns[next].focus({ preventScroll: true });
    });
  });

  document.querySelector('[data-feed-prev]')?.addEventListener('click', () => {
    selectFeed((activeFeedIndex + feedBtns.length - 1) % feedBtns.length);
  });
  document.querySelector('[data-feed-next]')?.addEventListener('click', () => {
    selectFeed((activeFeedIndex + 1) % feedBtns.length);
  });

  activateFeed(0, false);
  if (viewfinderEl) {
    viewfinderEl.addEventListener('focusin', event => {
      if (event.target !== feedRotation) {
        feedPaused = true;
        startFeedAutoCycle();
      }
    });
    watchSlideshow(viewfinderEl, (visible) => {
      heroIsVisible = visible;
      startFeedAutoCycle();
    }, 0.05);
  }
  motion.addEventListener('change', () => {
    if (motion.matches) feedPaused = true;
    startFeedAutoCycle();
  });

  // In-Page YouTube Episode Player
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

    const episodeTitle = card.getAttribute('data-video-title') || card.getAttribute('aria-label') || `${podcastVideoModal.dataset.show} episode`;
    const episodePoster = card.dataset.videoPoster || card.querySelector('img')?.src;
    lastPodcastVideoTrigger = card;
    if (podcastVideoTitle) podcastVideoTitle.textContent = episodeTitle;
    if (podcastVideoYoutubeLink) podcastVideoYoutubeLink.href = videoUrl;
    podcastVideoFrame.title = `${episodeTitle} — ${podcastVideoModal.dataset.show} video`;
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

  // The gallery also includes posters without a corresponding impact figure.
  const impactStories = Array.from(document.querySelectorAll('[data-impact-story]'));
  const impactPhotos = document.querySelectorAll('.impact-print');
  const nextStory = document.querySelector('.impact-next');
  if (impactPhotos.length && nextStory) {
    let current = 0;
    function showStory(index) {
      current = index;
      impactStories.forEach((button) => {
        const selected = Number(button.dataset.impactStory) === index;
        button.setAttribute('aria-expanded', String(selected));
        button.setAttribute('aria-disabled', String(selected));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      });
      impactPhotos.forEach((photo, i) => {
        photo.dataset.depth = (i - index + impactPhotos.length) % impactPhotos.length;
        photo.setAttribute('aria-hidden', String(i !== index));
      });
      scheduleScrollUpdate();
    }
    impactStories.forEach((button) => {
      button.addEventListener('click', () => showStory(Number(button.dataset.impactStory)));
    });
    nextStory.addEventListener('click', () => showStory((current + 1) % impactPhotos.length));
  }

  // Pointer tracking for cards and the featured podcast.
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

  // Stat counters and magnetic hero buttons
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

  // Episode rotation starts only when requested.
  function setupCarousel(trackId, name) {
    const track = document.getElementById(trackId);
    if (!track || track.children.length < 2) return;
    const slider = track.parentElement;
    const rotationButton = slider.querySelector(`[data-${name}-rotation]`);
    const controls = rotationButton.parentElement;
    let rotating = false;
    let visible = false;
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
      if (rotating && visible && !hovering && !controls.hidden) {
        timer = window.setInterval(() => {
          if (!podcastVideoModal?.open) advance(1);
        }, 8000);
      }
      setRotationLabel(rotationButton, !rotating);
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
    motion.addEventListener('change', () => {
      if (motion.matches) pauseRotation();
    });
    watchSlideshow(track, (inView) => {
      visible = inView;
      scheduleRotation();
    }, 0.2);

    // With only a few visible items the entire row may fit on a wide screen.
    const updateControls = () => {
      controls.hidden = track.scrollWidth <= track.clientWidth + 1;
      scheduleRotation();
    };
    if ('ResizeObserver' in window) new ResizeObserver(updateControls).observe(track);
    else window.addEventListener('resize', updateControls);
    updateControls();
  }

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
    const topic = document.getElementById('contact-topic');
    const channels = Array.from(contactEl.querySelectorAll('[data-message-param]'), (link) => ({
      link,
      base: link.href,
      param: link.dataset.messageParam
    }));

    function updateContactLinks() {
      const subject = topic.value ? topic.selectedOptions[0].textContent : '';
      const text = message.value.trim();
      channels.forEach(({ link, base, param }) => {
        const email = param === 'body';
        const body = email ? text.replace(/\n/g, '\r\n') : [subject, text].filter(Boolean).join('\n\n');
        const fields = [];
        if (email && subject) fields.push('subject=' + encodeURIComponent(subject));
        if (body) fields.push(param + '=' + encodeURIComponent(body));
        link.href = fields.length ? base + '?' + fields.join('&') : base;
      });
    }

    // Changing the subject never overwrites the visitor's own words.
    document.querySelectorAll('a[href="#contact"]').forEach(link => {
      link.addEventListener('click', () => {
        topic.value = link.dataset.enquiry || '';
        updateContactLinks();
      });
    });
    topic.addEventListener('change', updateContactLinks);
    message.addEventListener('input', updateContactLinks);
    window.addEventListener('pageshow', updateContactLinks);
    draft.hidden = false;
  }
})();
