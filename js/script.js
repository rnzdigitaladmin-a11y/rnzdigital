/**
 * RNZ DIGITAL — INTERACTIVE SCRIPTS
 * Vanilla JavaScript (ES6+)
 */

'use strict';

/**
 * Centralized Business Configuration
 * Update WhatsApp number or email here in one place.
 * Leave whatsappNumber as '' (empty string) to automatically hide WhatsApp buttons.
 */
const RNZ_CONFIG = {
  businessName: 'RNZ Digital',
  businessEmail: 'rnzdigitaladmin@gmail.com',
  whatsappNumber: '250799609886', // Digits only with country code (no '+' or spaces)
  whatsappDisplay: '+250 799 609 886',
};

document.addEventListener('DOMContentLoaded', () => {
  initCopyrightYear();
  initWhatsAppIntegration();
  initStickyHeaderAndBackToTop();
  initMobileMenu();
  initActiveNavHighlighting();
  initScrollReveal();
  initMotionInteractions();
  initPortfolioFilters();
  initPortfolioGalleries();
  initPortfolioLightbox();
  initServicePreselect();
  initFaqAccordion();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. AUTOMATIC COPYRIGHT YEAR
   -------------------------------------------------------------------------- */
function initCopyrightYear() {
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   2. WHATSAPP CONFIGURATION & PRICING ORDER ACTIONS
   -------------------------------------------------------------------------- */
function initWhatsAppIntegration() {
  const cleanNumber = (RNZ_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  const actionButtons = document.querySelectorAll('[data-whatsapp-action]');
  const whatsappBlocks = document.querySelectorAll('[data-whatsapp-block]');
  const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');
  const whatsappDisplays = document.querySelectorAll('[data-whatsapp-display]');

  if (!cleanNumber) {
    actionButtons.forEach((btn) => {
      btn.hidden = true;
    });
    whatsappBlocks.forEach((block) => {
      block.hidden = true;
    });
    return;
  }

  whatsappDisplays.forEach((el) => {
    el.textContent = RNZ_CONFIG.whatsappDisplay || `+${cleanNumber}`;
  });

  whatsappLinks.forEach((link) => {
    link.href = `https://wa.me/${cleanNumber}`;
  });

  actionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service || 'Digital Services';
      const price = btn.dataset.price || '';
      const message = price
        ? `Hello ${RNZ_CONFIG.businessName}, I would like to order "${service}" (starting at ${price}). Please let me know the next steps.`
        : `Hello ${RNZ_CONFIG.businessName}, I would like to inquire about your digital agency services.`;

      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });
}

/* --------------------------------------------------------------------------
   3. STICKY HEADER & BACK-TO-TOP BUTTON
   -------------------------------------------------------------------------- */
function initStickyHeaderAndBackToTop() {
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');

  const updateScrollUI = () => {
    const y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }

    if (backToTop) {
      backToTop.hidden = y <= 420;
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    });
  }
}

/* --------------------------------------------------------------------------
   4. RESPONSIVE MOBILE MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = (restoreFocus = false) => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Open navigation menu');
    mobileMenu.hidden = true;
    if (restoreFocus) {
      toggleBtn.focus();
    }
  };

  const openMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.setAttribute('aria-label', 'Close navigation menu');
    mobileMenu.hidden = false;
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900 && !mobileMenu.hidden) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   5. ACTIVE NAVIGATION HIGHLIGHTING
   -------------------------------------------------------------------------- */
function initActiveNavHighlighting() {
  const navIds = ['home', 'services', 'portfolio', 'about', 'pricing', 'contact'];
  const sections = navIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', targetId === activeId);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0.01,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. SUBTLE 3D HERO PARALLAX & SERVICE CARD TILT
   -------------------------------------------------------------------------- */
function initMotionInteractions() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || prefersReduced) return;

  // Hero 3D Scene Parallax
  const heroSection = document.getElementById('home');
  const heroScene = document.getElementById('hero-scene');

  if (heroSection && heroScene) {
    let rafId = null;

    heroSection.addEventListener('pointermove', (event) => {
      const rect = heroSection.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        heroScene.style.setProperty('--px', px.toFixed(3));
        heroScene.style.setProperty('--py', py.toFixed(3));
      });
    });

    heroSection.addEventListener('pointerleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      heroScene.style.setProperty('--px', '0');
      heroScene.style.setProperty('--py', '0');
    });
  }

  // Service Cards Subtle 3D Tilt
  const tiltCards = document.querySelectorAll('[data-tilt]');
  tiltCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 7).toFixed(2);
      const rotateY = (x * 7).toFixed(2);

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* --------------------------------------------------------------------------
   8. PORTFOLIO CATEGORY FILTERS
   -------------------------------------------------------------------------- */
function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('#portfolio-grid .portfolio-card');
  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';

      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      cards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = selected === 'all' || category === selected;
        card.hidden = !shouldShow;
        if (shouldShow) {
          card.classList.add('is-visible');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8B. PORTFOLIO SWIPE GALLERIES
   -------------------------------------------------------------------------- */
function initPortfolioGalleries() {
  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const track = gallery.querySelector('.portfolio-track');
    const slides = [...gallery.querySelectorAll('.portfolio-slide')];
    const dots = [...gallery.querySelectorAll('.gallery-dot')];
    const counter = gallery.querySelector('.gallery-counter');
    const prevBtn = gallery.querySelector('.gallery-prev');
    const nextBtn = gallery.querySelector('.gallery-next');

    if (!track || slides.length < 2) return;

    let current = 0;
    let startX = null;
    let startY = null;
    let swiped = false;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => {
        const isActive = i === current;
        dot.classList.toggle('is-active', isActive);
        if (isActive) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
      if (counter) {
        counter.textContent = `${current + 1} / ${slides.length}`;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => show(current - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => show(current + 1));
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => show(i));
    });

    gallery.addEventListener('pointerdown', (event) => {
      swiped = false;
      if (event.target.closest('.gallery-nav, .gallery-dot')) return;
      startX = event.clientX;
      startY = event.clientY;
    });

    gallery.addEventListener('pointerup', (event) => {
      if (startX === null) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        swiped = true;
        show(current + (dx < 0 ? 1 : -1));
      }
    });

    gallery.addEventListener('pointercancel', () => {
      startX = null;
      startY = null;
    });

    // A swipe ends in a click on the slide — stop that click from opening the lightbox.
    gallery.addEventListener(
      'click',
      (event) => {
        if (!swiped) return;
        swiped = false;
        if (!event.target.closest('.portfolio-slide')) return;
        event.preventDefault();
        event.stopPropagation();
      },
      true
    );

    show(current);
  });
}

/* --------------------------------------------------------------------------
   8C. PORTFOLIO LIGHTBOX PREVIEW
   -------------------------------------------------------------------------- */
function initPortfolioLightbox() {
  const dialog = document.getElementById('portfolio-lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const tagEl = document.getElementById('lightbox-tag');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const counterEl = document.getElementById('lightbox-counter');
  const triggers = document.querySelectorAll('.portfolio-preview-btn');

  if (!dialog || !imgEl || !triggers.length) return;

  let group = [];
  let current = 0;
  let startX = null;
  let startY = null;

  const render = () => {
    const btn = group[current];
    if (!btn) return;
    imgEl.src = btn.dataset.lightboxSrc || '';
    imgEl.alt = btn.dataset.lightboxAlt || '';
    if (titleEl) titleEl.textContent = btn.dataset.lightboxTitle || '';
    if (tagEl) tagEl.textContent = btn.dataset.lightboxTag || '';
    const multi = group.length > 1;
    if (prevBtn) prevBtn.hidden = !multi;
    if (nextBtn) nextBtn.hidden = !multi;
    if (counterEl) {
      counterEl.hidden = !multi;
      counterEl.textContent = multi ? `${current + 1} / ${group.length}` : '';
    }
  };

  const step = (direction) => {
    if (group.length < 2) return;
    current = (current + direction + group.length) % group.length;
    render();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const gallery = btn.closest('[data-gallery]');
      group = gallery ? [...gallery.querySelectorAll('.portfolio-slide')] : [btn];
      current = Math.max(0, group.indexOf(btn));
      render();
      if (!dialog.open) {
        dialog.showModal();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => step(-1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => step(1));
  }

  document.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft') {
      step(-1);
    } else if (event.key === 'ArrowRight') {
      step(1);
    }
  });

  dialog.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.lightbox-nav, .lightbox-close')) return;
    startX = event.clientX;
    startY = event.clientY;
  });

  dialog.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    startX = null;
    startY = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    }
  });

  dialog.addEventListener('pointercancel', () => {
    startX = null;
    startY = null;
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    imgEl.src = '';
    group = [];
    current = 0;
  });
}

/* --------------------------------------------------------------------------
   9. SERVICE LINK PRESELECTION IN CONTACT FORM
   -------------------------------------------------------------------------- */
function initServicePreselect() {
  const serviceSelect = document.getElementById('contact-service');
  const serviceLinks = document.querySelectorAll('[data-preselect-service]');
  if (!serviceSelect || !serviceLinks.length) return;

  serviceLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetService = link.dataset.preselectService;
      if (targetService) {
        serviceSelect.value = targetService;
        clearFieldError(serviceSelect);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. ACCESSIBLE FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const accordion = document.getElementById('faq-accordion');
  if (!accordion) return;

  const triggers = accordion.querySelectorAll('.faq-trigger');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closePanel = (trigger, panel) => {
    trigger.setAttribute('aria-expanded', 'false');
    panel.classList.remove('is-open');

    if (prefersReduced) {
      panel.hidden = true;
      return;
    }

    const transitions = panel.getAnimations().filter((anim) => anim instanceof CSSTransition);
    if (!transitions.length) {
      panel.hidden = true;
      return;
    }

    Promise.allSettled(transitions.map((t) => t.finished)).then(() => {
      if (trigger.getAttribute('aria-expanded') === 'false') {
        panel.hidden = true;
      }
    });
  };

  const openPanel = (trigger, panel) => {
    trigger.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    // Ensure initial frame paints before transitioning block-size to auto
    requestAnimationFrame(() => {
      panel.classList.add('is-open');
    });
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close other open panels for clean single-focus reading
      triggers.forEach((otherTrigger) => {
        if (otherTrigger !== trigger && otherTrigger.getAttribute('aria-expanded') === 'true') {
          const otherPanelId = otherTrigger.getAttribute('aria-controls');
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          if (otherPanel) {
            closePanel(otherTrigger, otherPanel);
          }
        }
      });

      if (isExpanded) {
        closePanel(trigger, panel);
      } else {
        openPanel(trigger, panel);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM VALIDATION & MAILTO SUBMISSION
   -------------------------------------------------------------------------- */
function clearFieldError(input) {
  const errorId = input.getAttribute('aria-describedby');
  const errorEl = errorId ? document.getElementById(errorId) : null;
  input.removeAttribute('aria-invalid');
  if (errorEl) {
    errorEl.textContent = '';
  }
}

function setFieldError(input, message) {
  const errorId = input.getAttribute('aria-describedby');
  const errorEl = errorId ? document.getElementById(errorId) : null;
  input.setAttribute('aria-invalid', 'true');
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const serviceSelect = document.getElementById('contact-service');
  const messageInput = document.getElementById('contact-message');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const validateField = (field) => {
    const value = field.value.trim();

    if (field === nameInput) {
      if (value.length < 2) {
        setFieldError(field, 'Please enter your name (at least 2 characters).');
        return false;
      }
    } else if (field === emailInput) {
      if (!value) {
        setFieldError(field, 'Please enter your email address.');
        return false;
      }
      if (!emailPattern.test(value)) {
        setFieldError(field, 'Please enter a valid email address (e.g. name@example.com).');
        return false;
      }
    } else if (field === serviceSelect) {
      if (!value) {
        setFieldError(field, 'Please select the service you need.');
        return false;
      }
    } else if (field === messageInput) {
      if (value.length < 10) {
        setFieldError(field, 'Please describe your project in at least 10 characters.');
        return false;
      }
    }

    clearFieldError(field);
    return true;
  };

  [nameInput, emailInput, serviceSelect, messageInput].forEach((field) => {
    if (!field) return;
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });
    field.addEventListener('change', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusEl.hidden = true;
    statusEl.textContent = '';

    const fields = [nameInput, emailInput, serviceSelect, messageInput];
    let firstInvalid = null;

    fields.forEach((field) => {
      if (!validateField(field) && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const service = serviceSelect.value.trim();
    const message = messageInput.value.trim();

    const subject = `Project Inquiry: ${service} — ${name}`;
    const body = [
      `Hello ${RNZ_CONFIG.businessName},`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Service Needed: ${service}`,
      '',
      'Project Details:',
      message,
      '',
      '---',
      `Sent from the ${RNZ_CONFIG.businessName} website`,
    ].join('\n');

    const mailtoHref = `mailto:${RNZ_CONFIG.businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Build safe DOM confirmation with direct fallback link
    const confirmText = document.createTextNode(
      'Your email app should open shortly. If it does not open automatically, '
    );
    const fallbackLink = document.createElement('a');
    fallbackLink.href = mailtoHref;
    fallbackLink.textContent = `click here to email ${RNZ_CONFIG.businessEmail}`;
    const endDot = document.createTextNode('.');

    statusEl.append(confirmText, fallbackLink, endDot);
    statusEl.hidden = false;

    window.location.href = mailtoHref;
  });
}
