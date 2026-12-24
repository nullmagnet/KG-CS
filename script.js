/* ==========================================================================
   KAWAL GRAPHICS — Coming Soon Interactive Script
   Easy customization config at the top of this file.
   ========================================================================== */

const STUDIO_CONFIG = {
  // Update target launch date (ISO 8601 format with timezone offset)
  launchDate: '2027-02-01T00:00:00+05:30',
  launchLabel: '01 Feb 2027 · 00:00 IST',
  contactEmail: 'hello@kawalgraphics.com',
  timezone: 'Asia/Kolkata',
  autoRotateMs: 7500,
};

const PLATES = [
  {
    index: 0,
    code: 'PLATE 01 / 03',
    title: 'Nocturne in Prism',
    meta: 'Medium Format Portrait · 85mm · f/1.4 · ISO 100',
    src: 'assets/plate-01-hero.jpg',
    alt: 'Nocturne in Prism — moody portrait with warm amber refracted light',
    caption:
      'Single tungsten key beam shaped through fluted optical glass in a blackout studio. Uncropped frame from the upcoming Monograph I series.',
    specs: {
      Discipline: 'Editorial Portrait',
      Camera: 'Medium Format Digital',
      Lens: '85mm f/1.4',
      Exposure: '1/160s · ISO 100',
      Edition: 'Signed Print / 15',
    },
  },
  {
    index: 1,
    code: 'PLATE 02 / 03',
    title: 'Monolith & Mist',
    meta: 'Architecture & Matte Art · 35mm · f/5.6 · ISO 200',
    src: 'assets/plate-02-architecture.jpg',
    alt: 'Monolith and Mist — minimalist concrete pavilion on still black water',
    caption:
      'Blue-hour architectural plate extended through digital matte painting and atmospheric light grading to isolate silence and symmetry.',
    specs: {
      Discipline: 'Digital Composite',
      Camera: 'Full-Frame Mirrorless',
      Lens: '35mm f/5.6',
      Exposure: '4.0s · ISO 200',
      Edition: 'Signed Print / 10',
    },
  },
  {
    index: 2,
    code: 'PLATE 03 / 03',
    title: 'Suspended Chrome',
    meta: 'Sculptural Still Life · 90mm Macro · f/8 · ISO 64',
    src: 'assets/plate-03-stilllife.jpg',
    alt: 'Suspended Chrome — floating brushed metal sphere above smoked glass',
    caption:
      'An exploration of gravity, caustic reflections, and organic stillness merging macro studio capture with seamless composite retouching.',
    specs: {
      Discipline: 'Still Life & Retouch',
      Camera: 'Medium Format Digital',
      Lens: '90mm Macro f/8',
      Exposure: '1/125s · ISO 64',
      Edition: 'Signed Print / 20',
    },
  },
];

/* --------------------------------------------------------------------------
   Utility helpers
   -------------------------------------------------------------------------- */

const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

/* --------------------------------------------------------------------------
   1. Header scroll surface & live studio year
   -------------------------------------------------------------------------- */

const initHeader = () => {
  const header = document.getElementById('siteHeader');
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
  if (!header) return;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
};

/* --------------------------------------------------------------------------
   2. Live Launch Countdown
   -------------------------------------------------------------------------- */

const initCountdown = () => {
  const targetMs = new Date(STUDIO_CONFIG.launchDate).getTime();
  const labelEl = document.getElementById('countdownTargetLabel');
  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMinutes');
  const sEl = document.getElementById('cdSeconds');

  if (labelEl) labelEl.textContent = STUDIO_CONFIG.launchLabel;
  if (!dEl || !hEl || !mEl || !sEl) return;

  const tick = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      if (labelEl) labelEl.textContent = 'Exhibition Live';
      return;
    }

    const days = diff / 86400000;
    const hours = (diff % 86400000) / 3600000;
    const minutes = (diff % 3600000) / 60000;
    const seconds = (diff % 60000) / 1000;

    dEl.textContent = pad2(days);
    hEl.textContent = pad2(hours);
    mEl.textContent = pad2(minutes);
    sEl.textContent = pad2(seconds);
  };

  tick();
  window.setInterval(tick, 1000);
};

/* --------------------------------------------------------------------------
   3. Live Studio Clock (IST)
   -------------------------------------------------------------------------- */

const initStudioClock = () => {
  const clockEl = document.getElementById('studioClock');
  if (!clockEl) return;

  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: STUDIO_CONFIG.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const update = () => {
    clockEl.textContent = formatter.format(new Date());
  };

  update();
  window.setInterval(update, 1000);
};

/* --------------------------------------------------------------------------
   4. Early Access Notification Form (localStorage persistence)
   -------------------------------------------------------------------------- */

const initNotifyForm = () => {
  const form = document.getElementById('notifyForm');
  const input = document.getElementById('notifyEmail');
  const submitBtn = document.getElementById('notifySubmitBtn');
  const feedback = document.getElementById('notifyFeedback');
  const note = document.getElementById('notifyNote');
  if (!form || !input || !submitBtn || !feedback) return;

  const STORAGE_KEY = 'kg_waitlist_email';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setConfirmedState = (email, isReturning = false) => {
    input.value = email;
    input.disabled = true;
    submitBtn.classList.add('is-done');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>On the list ✓</span>';
    feedback.classList.remove('is-error');
    feedback.textContent = isReturning
      ? `Welcome back — ${email} is reserved for early access.`
      : `Reserved — we’ll send private viewing access to ${email}.`;
    if (note) note.style.display = 'none';
  };

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setConfirmedState(saved, true);
  } catch {
    // Ignore storage unavailability
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!emailRegex.test(email)) {
      feedback.classList.add('is-error');
      feedback.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, email);
    } catch {
      // Ignore storage unavailability
    }

    setConfirmedState(email, false);
  });
};

/* --------------------------------------------------------------------------
   5. Featured Plate Gallery Switcher & Lightbox
   -------------------------------------------------------------------------- */

const initGalleryAndLightbox = () => {
  const plateImgs = Array.from(document.querySelectorAll('.plate-img'));
  const plateCounter = document.getElementById('plateCounter');
  const plateTitle = document.getElementById('plateTitle');
  const plateMeta = document.getElementById('plateMeta');
  const dotBtns = Array.from(document.querySelectorAll('[data-select-plate]'));
  const prevBtn = document.getElementById('prevPlate');
  const nextBtn = document.getElementById('nextPlate');
  const plateFrame = document.getElementById('plateFrame');

  // Lightbox elements
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbIndex = document.getElementById('lightboxIndex');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbSpecs = document.getElementById('lightboxSpecs');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  const lbCloseTriggers = Array.from(document.querySelectorAll('[data-close-lightbox]'));

  let activeIndex = 0;
  let autoTimer = null;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderPlate = (index) => {
    activeIndex = (index + PLATES.length) % PLATES.length;
    const plate = PLATES[activeIndex];

    plateImgs.forEach((img, idx) => {
      img.classList.toggle('is-active', idx === activeIndex);
    });

    dotBtns.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeIndex);
    });

    if (plateCounter) plateCounter.textContent = plate.code;
    if (plateTitle) plateTitle.textContent = plate.title;
    if (plateMeta) plateMeta.textContent = plate.meta;

    if (lightbox && !lightbox.hidden) {
      updateLightbox(plate);
    }
  };

  const updateLightbox = (plate) => {
    if (lbImg) {
      lbImg.src = plate.src;
      lbImg.alt = plate.alt;
    }
    if (lbIndex) lbIndex.textContent = plate.code;
    if (lbTitle) lbTitle.textContent = plate.title;
    if (lbCaption) lbCaption.textContent = plate.caption;
    if (lbSpecs) {
      lbSpecs.innerHTML = Object.entries(plate.specs)
        .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
        .join('');
    }
  };

  const startAuto = () => {
    if (prefersReduced) return;
    stopAuto();
    autoTimer = window.setInterval(() => {
      renderPlate(activeIndex + 1);
    }, STUDIO_CONFIG.autoRotateMs);
  };

  const stopAuto = () => {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const openLightbox = () => {
    if (!lightbox) return;
    stopAuto();
    updateLightbox(PLATES[activeIndex]);
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
    startAuto();
    if (plateFrame) plateFrame.focus();
  };

  dotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-select-plate'));
      renderPlate(target);
      startAuto();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      renderPlate(activeIndex - 1);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      renderPlate(activeIndex + 1);
      startAuto();
    });
  }

  if (plateFrame) {
    plateFrame.addEventListener('click', openLightbox);
    plateFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox();
      } else if (e.key === 'ArrowRight') {
        renderPlate(activeIndex + 1);
        startAuto();
      } else if (e.key === 'ArrowLeft') {
        renderPlate(activeIndex - 1);
        startAuto();
      }
    });
    plateFrame.addEventListener('mouseenter', stopAuto);
    plateFrame.addEventListener('mouseleave', () => {
      if (lightbox && lightbox.hidden) startAuto();
    });
  }

  lbCloseTriggers.forEach((el) => el.addEventListener('click', closeLightbox));
  if (lbPrev) lbPrev.addEventListener('click', () => renderPlate(activeIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderPlate(activeIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') renderPlate(activeIndex + 1);
    if (e.key === 'ArrowLeft') renderPlate(activeIndex - 1);
  });

  renderPlate(0);
  startAuto();
};

/* --------------------------------------------------------------------------
   6. Interactive Before / After Comparison Slider
   -------------------------------------------------------------------------- */

const initCompareSlider = () => {
  const stage = document.getElementById('compareStage');
  const range = document.getElementById('compareRange');
  const readout = document.getElementById('compareReadout');
  const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));
  if (!stage || !range) return;

  const setSplit = (val) => {
    const pct = Math.max(0, Math.min(100, Math.round(Number(val))));
    stage.style.setProperty('--split', `${pct}%`);
    range.value = String(pct);

    if (readout) {
      readout.textContent = `${pct}% RAW · ${100 - pct}% COMPOSITE`;
    }

    presetBtns.forEach((btn) => {
      const target = Number(btn.getAttribute('data-split'));
      btn.classList.toggle('is-active', Math.abs(target - pct) <= 2);
    });
  };

  range.addEventListener('input', (e) => setSplit(e.target.value));

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setSplit(btn.getAttribute('data-split'));
    });
  });

  setSplit(50);
};

/* --------------------------------------------------------------------------
   7. Commission Inquiry Slide-Over Drawer
   -------------------------------------------------------------------------- */

const initInquiryDrawer = () => {
  const drawer = document.getElementById('inquiryDrawer');
  const openTriggers = Array.from(document.querySelectorAll('[data-open-drawer]'));
  const closeTriggers = Array.from(document.querySelectorAll('[data-close-drawer]'));
  const form = document.getElementById('inquiryForm');
  const successView = document.getElementById('inquirySuccess');
  const errorEl = document.getElementById('inquiryError');
  const pillBtns = Array.from(document.querySelectorAll('.pill-btn'));
  const typeInput = document.getElementById('inquiryType');
  const mailtoAction = document.getElementById('mailtoAction');
  const copyBtn = document.getElementById('copyBriefBtn');
  const resetBtn = document.getElementById('resetInquiryBtn');
  const successName = document.getElementById('successName');
  const successType = document.getElementById('successType');

  if (!drawer || !form || !successView) return;

  let lastPreparedBrief = '';
  let lastFocusedEl = null;

  const selectPill = (label) => {
    pillBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-pill') === label;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    if (typeInput) typeInput.value = label;
  };

  const openDrawer = (projectType) => {
    lastFocusedEl = document.activeElement;
    if (projectType) selectPill(projectType);
    drawer.hidden = false;
    document.body.classList.add('modal-open');
    const nameInput = document.getElementById('inquiryName');
    if (nameInput && !form.hidden) {
      window.setTimeout(() => nameInput.focus(), 60);
    }
  };

  const closeDrawer = () => {
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  openTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const type = trigger.getAttribute('data-project-type');
      openDrawer(type);
    });
  });

  closeTriggers.forEach((el) => el.addEventListener('click', closeDrawer));

  pillBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectPill(btn.getAttribute('data-pill'));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      closeDrawer();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inquiryName').value.trim();
    const email = document.getElementById('inquiryEmail').value.trim();
    const timeline = document.getElementById('inquiryTimeline').value.trim();
    const brief = document.getElementById('inquiryBrief').value.trim();
    const type = typeInput ? typeInput.value : 'Editorial Shoot';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!name || !emailRegex.test(email) || !brief) {
      if (errorEl) {
        errorEl.textContent = 'Please add your name, a valid email, and a short brief.';
      }
      return;
    }

    if (errorEl) errorEl.textContent = '';

    const subject = `Kawal Graphics Inquiry — ${type} (${name})`;
    const bodyText = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Discipline: ${type}`,
      timeline ? `Target Timeline: ${timeline}` : null,
      '',
      'Project Brief:',
      brief,
    ]
      .filter((line) => line !== null)
      .join('\n');

    lastPreparedBrief = `Subject: ${subject}\n\n${bodyText}`;

    if (mailtoAction) {
      mailtoAction.href = `mailto:${STUDIO_CONFIG.contactEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;
    }
    if (successName) successName.textContent = name;
    if (successType) successType.textContent = type;

    form.hidden = true;
    successView.hidden = false;
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!lastPreparedBrief) return;
      try {
        await navigator.clipboard.writeText(lastPreparedBrief);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied to clipboard ✓';
        window.setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2200);
      } catch {
        copyBtn.textContent = 'Press Ctrl+C to copy from email';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      selectPill('Editorial Shoot');
      form.hidden = false;
      successView.hidden = true;
      if (copyBtn) copyBtn.textContent = 'Copy brief to clipboard';
    });
  }
};

/* --------------------------------------------------------------------------
   8. Subtle Optical Reticle Cursor (Desktop fine pointer only)
   -------------------------------------------------------------------------- */

const initApertureCursor = () => {
  const cursor = document.getElementById('apertureCursor');
  const label = document.getElementById('apertureLabel');
  if (!cursor || !label) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;
  let rafId = null;

  const animate = () => {
    curX += (mouseX - curX) * 0.2;
    curY += (mouseY - curY) * 0.2;
    cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
    rafId = window.requestAnimationFrame(animate);
  };

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-visible');
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });

  const labeledZones = document.querySelectorAll('[data-cursor]');
  labeledZones.forEach((zone) => {
    zone.addEventListener('mouseenter', () => {
      label.textContent = zone.getAttribute('data-cursor') || '';
      cursor.classList.add('has-label');
    });
    zone.addEventListener('mouseleave', () => {
      cursor.classList.remove('has-label');
    });
  });
};

/* --------------------------------------------------------------------------
   9. IntersectionObserver Scroll Reveals
   -------------------------------------------------------------------------- */

const initReveals = () => {
  const items = Array.from(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('is-visible'));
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
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
};

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initCountdown();
  initStudioClock();
  initNotifyForm();
  initGalleryAndLightbox();
  initCompareSlider();
  initInquiryDrawer();
  initApertureCursor();
  initReveals();
});
