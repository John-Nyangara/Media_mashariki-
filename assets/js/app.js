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

  function closeMobileDrawer() {
    if (!menuBtn || !drawerEl) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    drawerEl.hidden = true;
  }

  if (menuBtn && drawerEl) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      drawerEl.hidden = isOpen;
    });

    drawerEl.querySelectorAll('[data-mobile-link]').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileDrawer();
    });
  }

  let scrollTicking = false;
  function updateScrollTelemetry() {
    const scrollY = window.scrollY;
    if (headerEl) {
      headerEl.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (playheadBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      playheadBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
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
              link.classList.toggle('is-active', link.getAttribute('href') === id);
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
  const camCodeEl = document.getElementById('vf-cam-code');
  const vfHeadlineEl = document.getElementById('vf-headline');
  const vfSubEl = document.getElementById('vf-sub');
  const viewfinderEl = document.querySelector('.hero-stage');
  const shutterFlashEl = document.getElementById('vf-shutter-flash');

  let activeFeedIndex = 0;
  let feedAutoTimer = null;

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

    feedBtns.forEach((b, i) => {
      const selected = i === index;
      b.classList.toggle('is-active', selected);
      b.setAttribute('aria-selected', String(selected));
    });

    feedImgs.forEach((img) => {
      img.classList.toggle('is-active', img.getAttribute('data-feed-img') === targetKey);
    });

    const activeImage = feedImgs.find((img) => img.getAttribute('data-feed-img') === targetKey);
    const backdropEl = viewfinderEl && viewfinderEl.querySelector('.hero-stage__backdrop');
    if (activeImage && backdropEl) {
      backdropEl.style.setProperty('--hero-backdrop-image', `url("${activeImage.currentSrc || activeImage.src}")`);
      backdropEl.classList.toggle('has-backdrop-fill', targetKey !== 'cam-a' && targetKey !== 'cam-f');
    }

    if (camCodeEl) camCodeEl.textContent = btn.getAttribute('data-feed-code') || '';
    if (vfHeadlineEl) vfHeadlineEl.innerHTML = btn.getAttribute('data-feed-headline') || '';
    if (vfSubEl) vfSubEl.textContent = btn.getAttribute('data-feed-sub') || '';
  }

  function startFeedAutoCycle() {
    if (prefersReducedMotion || feedBtns.length < 2) return;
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

  if (viewfinderEl) {
    viewfinderEl.addEventListener('mouseenter', () => clearInterval(feedAutoTimer));
    viewfinderEl.addEventListener('mouseleave', startFeedAutoCycle);
  }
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

    function drawOscilloscopeFrame() {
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
      if (!prefersReducedMotion && canvasVisible) {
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
    if (prefersReducedMotion || valueCards.length < 2) return;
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
  }
  startValuesAutoCycle();

  /* --------------------------------------------------------------------------
     7. Pointer-Tracked Cinema Spotlight & 3D Micro-Tilt on Service Bento Cards
     -------------------------------------------------------------------------- */
  const tiltCards = Array.from(document.querySelectorAll('[data-tilt-card]'));
  const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (supportsFinePointer && !prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        const rotateY = ((px - 0.5) * 5.5).toFixed(2);
        const rotateX = ((0.5 - py) * 5.5).toFixed(2);

        card.style.setProperty('--mx', `${x.toFixed(0)}px`);
        card.style.setProperty('--my', `${y.toFixed(0)}px`);
        card.style.setProperty('--rx', `${rotateX}deg`);
        card.style.setProperty('--ry', `${rotateY}deg`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. Experience Sector & Staggered Shutter Client Filtering
     -------------------------------------------------------------------------- */
  const filterPills = Array.from(document.querySelectorAll('[data-client-filter]'));
  const clientCards = Array.from(document.querySelectorAll('[data-client-category]'));
  const sectorTriggers = Array.from(document.querySelectorAll('[data-sector-trigger]'));

  function applyClientFilter(category) {
    filterPills.forEach((pill) => {
      const active = pill.getAttribute('data-client-filter') === category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    let visibleCount = 0;
    clientCards.forEach((card) => {
      const match = category === 'all' || card.getAttribute('data-client-category') === category;
      card.hidden = !match;
      if (match && !prefersReducedMotion) {
        card.classList.remove('is-entering');
        card.style.setProperty('--enter-delay', `${visibleCount * 35}ms`);
        void card.offsetWidth;
        card.classList.add('is-entering');
        visibleCount += 1;
      }
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      applyClientFilter(pill.getAttribute('data-client-filter') || 'all');
    });
  });

  sectorTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const cat = trigger.getAttribute('data-sector-trigger') || 'all';
      applyClientFilter(cat);
      const gridEl = document.getElementById('clients-grid');
      if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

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
