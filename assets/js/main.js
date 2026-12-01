const SITE_CONFIG = {
  siteUrl: 'https://marime.com',
  ga4MeasurementId: ''
};

let lenisInstance = null;

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
  initLenisSmoothScroll();
  initScreenDetection();
  initHeaderScroll();
  initHistoryTimeline();
  initMoodSelector();
  initMenuWireframe();
  initOrderSimulator();
  initScrollReveal();
  initMobileMenu();
  initSkiperSectionParallax();
  initSkiper19SvgTracer();
  initReviewsCarousel();
  initWebHubTextRevealTest();
  initAnalyticsTracking();
});

function initScreenDetection() {
  function updateScreenMetrics() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    document.documentElement.style.setProperty('--viewport-height', `${h}px`);

    let heightCategory = 'standard';
    if (h <= 740) {
      heightCategory = 'compact';
    } else if (h >= 941) {
      heightCategory = 'tall';
    }

    let widthCategory = 'desktop';
    if (w < 1024) {
      widthCategory = 'mobile';
    } else if (w <= 1440) {
      widthCategory = 'laptop';
    } else if (w <= 1920) {
      widthCategory = 'desktop';
    } else {
      widthCategory = 'ultrawide';
    }

    document.documentElement.setAttribute('data-screen-h', heightCategory);
    document.documentElement.setAttribute('data-screen-w', widthCategory);
  }

  window.addEventListener('resize', updateScreenMetrics, { passive: true });
  window.addEventListener('orientationchange', updateScreenMetrics, { passive: true });
  updateScreenMetrics();
}

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

const MOOD_RECOMMENDATIONS = {
  celebrate: {
    title: "O Centro da Festa de Aniversário",
    desc: "Bolo imponente com altura dupla, decoração com flores de açúcar ou brigadeiros gourmet e acabamento impecável para a foto de família.",
    recommendation: "Recomendado: Trufado Belga com Nozes (20 a 40 fatias)",
    tag: "Celebração Memorável"
  },
  wedding: {
    title: "Casamentos & Momentos Especiais",
    desc: "Delicadeza estética com tons suaves, perfeito para noivados, casamentos intimistas, bodas ou celebrações românticas.",
    recommendation: "Recomendado: Red Velvet com Ninho & Frutas Vermelhas",
    tag: "Amor & Cumplicidade"
  },
  dessert: {
    title: "Sobremesas Artesanais & Família",
    desc: "Para quem não abre mão do melhor cacau e sobremesas de destaque: tortas nobres, texturas sedosas e frescor artesanal.",
    recommendation: "Recomendado: Banoffee Especial & Torta de Pistache Artesanal",
    tag: "Puro Prazer Gourmet"
  },
  visitas: {
    title: "Receber Visitas & Café Acolhedor",
    desc: "Fatias generosas, café quentinho e bolos caseiros aromáticos que resgatam o carinho de quando a Maria recebia visitas na cozinha de casa.",
    recommendation: "Recomendado: Bolos Caseiros de Cenoura, Limão Siciliano ou Doce de Leite",
    tag: "Aconchego & Carinho"
  },
  love: {
    title: "Casamentos & Momentos Especiais",
    desc: "Delicadeza estética com tons suaves, perfeito para noivados, casamentos intimistas, bodas ou celebrações românticas.",
    recommendation: "Recomendado: Red Velvet com Ninho & Frutas Vermelhas",
    tag: "Amor & Cumplicidade"
  },
  chocolate: {
    title: "Sobremesas Artesanais & Família",
    desc: "Para quem não abre mão do melhor cacau e sobremesas de destaque: tortas nobres, texturas sedosas e frescor artesanal.",
    recommendation: "Recomendado: Banoffee Especial & Torta de Pistache Artesanal",
    tag: "Puro Prazer Gourmet"
  },
  tea: {
    title: "Receber Visitas & Café Acolhedor",
    desc: "Fatias generosas, café quentinho e bolos caseiros aromáticos que resgatam o carinho de quando a Maria recebia visitas na cozinha de casa.",
    recommendation: "Recomendado: Bolos Caseiros de Cenoura, Limão Siciliano ou Doce de Leite",
    tag: "Aconchego & Carinho"
  }
};

function initMoodSelector() {
  const cards = document.querySelectorAll('.mood-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function initMenuWireframe() {
  const filterButtons = document.querySelectorAll('.menu-filter-btn');
  const menuCards = Array.from(document.querySelectorAll('.menu-card'));
  const expandContainer = document.getElementById('menu-expand-container');
  const expandBtn = document.getElementById('menu-expand-btn');

  if (!menuCards.length) return;

  const CARDS_PER_PAGE = 3;
  let currentFilter = 'all';
  let isExpanded = false;

  function renderCards(animate = false) {
    const matchingCards = menuCards.filter(card => {
      const category = card.getAttribute('data-category');
      return currentFilter === 'all' || category === currentFilter;
    });

    const hasMore = matchingCards.length > CARDS_PER_PAGE;
    if (expandContainer) {
      expandContainer.style.display = hasMore ? 'flex' : 'none';
      if (expandBtn) {
        expandBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
        const iconSpan = expandBtn.querySelector('.menu-expand-icon');
        const textSpan = expandBtn.querySelector('.menu-expand-label');
        if (iconSpan) iconSpan.textContent = isExpanded ? '−' : '+';
        if (textSpan) textSpan.textContent = isExpanded ? 'Mostrar menos' : 'Ver mais opções';
      }
    }

    menuCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const matchesFilter = currentFilter === 'all' || category === currentFilter;

      if (!matchesFilter) {
        card.classList.add('is-hidden');
        card.classList.remove('is-overflow-hidden');
      } else {
        const indexInMatching = matchingCards.indexOf(card);
        const shouldBeVisible = isExpanded || indexInMatching < CARDS_PER_PAGE;

        if (shouldBeVisible) {
          card.classList.remove('is-hidden');
          card.classList.remove('is-overflow-hidden');
          if (animate) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
              card.style.opacity = '1';
              card.style.transform = 'none';
            });
          }
        } else {
          card.classList.remove('is-hidden');
          card.classList.add('is-overflow-hidden');
        }
      }
    });
  }

  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      renderCards(true);
    });
  }

  if (filterButtons.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        currentFilter = btn.getAttribute('data-filter') || 'all';
        isExpanded = false;

        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        renderCards(true);
      });
    });
  }

  renderCards(false);
}

function initOrderSimulator() {
  const modal = document.getElementById('order-modal');
  const openButtons = document.querySelectorAll('[data-open-modal="order"]');
  const closeButton = document.getElementById('order-modal-close');
  const sendButton = document.getElementById('order-submit-whatsapp');

  const WHATSAPP_NUMBER = '5511927427215';
  const DEFAULT_MESSAGE = 'Olá, Marimê! Vim pelo site e gostaria de mais algumas informações.';

  function sanitizeOrderField(value, maxLen, allowNewlines = false) {
    if (typeof value !== 'string') return '';
    const cleaned = allowNewlines
      ? value.replace(/[\x00-\x09\x0B-\x1F\x7F]/g, '')
      : value.replace(/[\x00-\x1F\x7F]/g, ' ');
    return cleaned.trim().slice(0, maxLen);
  }

  function openExternalUrl(url) {
    if (typeof url !== 'string' || !url.startsWith('https://wa.me/')) return;
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) win.opener = null;
  }

  openButtons.forEach(btn => btn.addEventListener('click', (e) => {

    if (btn.tagName === 'A' && btn.href && btn.href.includes('wa.me')) {
      return;
    }
    e.preventDefault();
    const chosenItem = sanitizeOrderField(btn.getAttribute('data-item') || '', 80);
    if (chosenItem) {
      const text = `${DEFAULT_MESSAGE} (${chosenItem})`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      openExternalUrl(url);
      return;
    }
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }));

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (closeButton) closeButton.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (sendButton) {
    sendButton.addEventListener('click', (e) => {
      e.preventDefault();

      const name = sanitizeOrderField(document.getElementById('order-input-name')?.value || '', 80);
      const rawDate = sanitizeOrderField(document.getElementById('order-input-date')?.value || '', 20);
      const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : '';
      const size = sanitizeOrderField(document.getElementById('order-select-size')?.value || '', 80);
      const flavor = sanitizeOrderField(document.getElementById('order-select-flavor')?.value || '', 80);
      const occasion = sanitizeOrderField(document.getElementById('order-select-occasion')?.value || '', 80);
      const source = sanitizeOrderField(document.getElementById('order-select-source')?.value || '', 80);
      const notes = sanitizeOrderField(document.getElementById('order-input-notes')?.value || '', 500, true);

      let message = `${DEFAULT_MESSAGE}\n\n`;
      if (name) message += `✨ *Nome:* ${name}\n`;
      if (flavor) message += `🍰 *Item / Sabor:* ${flavor}\n`;
      if (size) message += `📏 *Tamanho:* ${size}\n`;
      if (occasion) message += `🎉 *Ocasião:* ${occasion}\n`;
      if (date) message += `📅 *Data da Ocasião:* ${date}\n`;
      if (source) message += `🔎 *Como conheceu:* ${source}\n`;
      if (notes) message += `📝 *Observações:* ${notes}\n`;

      const encoded = encodeURIComponent(message.trim().slice(0, 1500));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

      openExternalUrl(whatsappUrl);
      closeModal();
    });
  }
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-fade');
  if (!revealElements.length || !('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  const siteImages = document.querySelectorAll('main img:not(.hero-el):not([aria-hidden="true"]), .site-footer-image');
  if (siteImages.length) {
    if (!('IntersectionObserver' in window)) {
      siteImages.forEach(img => img.classList.add('img-fade-in', 'visible'));
      return;
    }

    const revealImg = (img) => {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('visible');
      } else {
        img.addEventListener('load', () => img.classList.add('visible'), { once: true });
        img.addEventListener('error', () => img.classList.add('visible'), { once: true });
      }
    };

    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealImg(entry.target);
          imgObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -24px 0px'
    });

    siteImages.forEach(img => {
      img.classList.add('img-fade-in');
      imgObserver.observe(img);
    });
  }
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-drawer-link');

  if (!toggleBtn || !mobileDrawer) return;

  function toggleMenu() {
    mobileDrawer.classList.toggle('active');
    document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

function initHistoryTimeline() {
  const section = document.getElementById('historia');
  const scrollTrack = section ? (section.querySelector('.history-scroll-track') || section) : null;
  const markers = document.querySelectorAll('.history-hmarker');
  const slides = document.querySelectorAll('.history-slide');
  const track = document.getElementById('history-slides-track');
  const progress = document.getElementById('history-htrack-progress');
  const prevBtn = document.getElementById('history-prev');
  const nextBtn = document.getElementById('history-next');
  const counter = document.getElementById('history-step-counter');

  if (!section || !scrollTrack || !markers.length || !slides.length || !track) return;

  const totalSteps = slides.length;
  let currentStep = -1;
  let ticking = false;

  function applyStep(stepIndex, ratioPercent = null) {
    const safeIndex = Math.min(totalSteps - 1, Math.max(0, stepIndex));

    if (safeIndex !== currentStep) {
      currentStep = safeIndex;

      markers.forEach((m, idx) => {
        m.classList.toggle('active', idx === currentStep);
      });

      slides.forEach((s, idx) => {
        s.classList.toggle('active', idx === currentStep);
      });

      if (counter) {
        counter.textContent = `${currentStep + 1} / ${totalSteps}`;
      }
    }

    if (progress) {
      const pct = ratioPercent !== null
        ? ratioPercent
        : (totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 100);
      progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
  }

  function applyScrollTransform(ratio) {
    const transitions = totalSteps - 1;
    if (transitions <= 0) return;

    const p = Math.min(transitions, Math.max(0, ratio * transitions));

    const baseIndex = Math.floor(p);
    const frac = p - baseIndex;

    let easedFrac = 0;
    if (baseIndex >= transitions) {
      easedFrac = 0;
    } else if (frac <= 0.12) {
      easedFrac = 0;
    } else if (frac >= 0.88) {
      easedFrac = 1;
    } else {
      const raw = (frac - 0.12) / 0.76;
      easedFrac = raw * raw * (3 - 2 * raw);
    }

    const smoothedP = Math.min(transitions, baseIndex + easedFrac);
    const translatePercent = (smoothedP / transitions) * (transitions * 100);

    track.style.transform = `translate3d(-${translatePercent.toFixed(2)}%, 0, 0)`;

    if (progress) {
      progress.style.width = `${(ratio * 100).toFixed(1)}%`;
    }

    const activeStep = Math.min(transitions, Math.round(p));
    applyStep(activeStep, ratio * 100);
  }

  function isStickyMode() {
    return window.innerWidth > 768 && scrollTrack.offsetHeight > window.innerHeight + 60;
  }

  function syncWithScroll() {
    ticking = false;
    if (!isStickyMode()) return;

    const rect = scrollTrack.getBoundingClientRect();
    const scrollableDistance = scrollTrack.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
    const ratio = scrolled / scrollableDistance;

    applyScrollTransform(ratio);
  }

  function scrollToStep(stepIndex) {
    const targetStep = Math.min(totalSteps - 1, Math.max(0, stepIndex));
    const targetRatio = totalSteps > 1 ? targetStep / (totalSteps - 1) : 0;

    if (!isStickyMode()) {
      track.style.transform = `translate3d(-${targetStep * 100}%, 0, 0)`;
      applyStep(targetStep, targetRatio * 100);
      return;
    }

    const trackTop = scrollTrack.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = scrollTrack.offsetHeight - window.innerHeight;

    window.scrollTo({
      top: trackTop + scrollableDistance * targetRatio,
      behavior: 'smooth'
    });
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(syncWithScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    syncWithScroll();
  }, { passive: true });

  markers.forEach((m, idx) => {
    m.addEventListener('click', () => scrollToStep(idx));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => scrollToStep(currentStep - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => scrollToStep(currentStep + 1));
  }

  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        scrollToStep(currentStep + 1);
      } else {
        scrollToStep(currentStep - 1);
      }
    }
  }, { passive: true });

  const skipBtn = document.getElementById('history-skip-btn');
  if (skipBtn) {
    skipBtn.addEventListener('click', (e) => {
      const targetId = skipBtn.getAttribute('href');
      const targetEl = targetId ? document.querySelector(targetId) : null;
      if (targetEl) {
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(targetEl, { duration: 1.3 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  const heroScrollBtn = document.querySelector('.hero-scroll-indicator-wrap');
  if (heroScrollBtn) {
    heroScrollBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('historia');
      if (target) {
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { duration: 1.4 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  applyStep(0, 0);
  applyScrollTransform(0);
}

function initLenisSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof Lenis === 'undefined' || prefersReduced) return;

  try {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const hash = anchor.getAttribute('href');
        if (hash && hash !== '#') {
          const target = document.querySelector(hash);
          if (target) {
            e.preventDefault();
            lenisInstance.scrollTo(target, { duration: 1.3, offset: 0 });
          }
        }
      });
    });
  } catch (err) {
    console.warn('Lenis smooth scroll skipped:', err);
  }
}

function initSkiperSectionParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const sectionIds = [
    'hero',
    'historia',
    'ocasioes',
    'sabores',
    'essencia',
    'depoimentos',
    'contato'
  ];

  function getSectionTarget(sec) {
    if (sec.id === 'hero') {
      return sec.querySelector('.hero-figma-canvas') || sec.querySelector('.hero-container');
    }
    if (sec.id === 'historia') {
      return sec.querySelector('.history-container');
    }
    if (sec.id === 'essencia') {
      return sec.querySelector('.story-grid') || sec.querySelector('.container');
    }
    if (sec.id === 'ocasioes') {
      return sec.querySelector('.mood-container') || sec.querySelector('.container');
    }
    if (sec.id === 'sabores') {
      return sec.querySelector('.menu-container') || sec.querySelector('.featured-grid') || sec.querySelector('.container');
    }
    if (sec.id === 'contato') {
      return sec.querySelector('.cta-banner-card') || sec.querySelector('.container');
    }
    return sec.querySelector('.container') || sec.firstElementChild;
  }

  const items = [];
  sectionIds.forEach(id => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const target = getSectionTarget(sec);
    if (!target) return;

    target.classList.add('skiper-parallax-target');

    const mediaElements = target.querySelectorAll(
      '.hero-el.hero-bg-left-img, .mood-card-inner, .cake-card-media, .craft-step-visual, .dna-360-container, .story-characters-card, .story-photo-wrapper, .packaging-card-media, .review-card'
    );
    mediaElements.forEach(m => m.classList.add('skiper-parallax-media'));

    items.push({
      section: sec,
      target: target,
      isSticky: id === 'historia',
      isHero: id === 'hero',
      medias: mediaElements
    });
  });

  if (!items.length) return;

  let ticking = false;

  function updateParallax() {
    ticking = false;
    const vh = window.innerHeight;
    const isMobile = window.innerWidth <= 768;

    items.forEach(item => {
      const rect = item.section.getBoundingClientRect();
      const h = item.section.offsetHeight || rect.height;

      if (rect.bottom < -80 || rect.top > vh + 80) {
        return;
      }

      if (item.isSticky && rect.top <= 0 && rect.bottom >= vh) {
        item.target.style.transform = 'translate3d(0, 0, 0) scale(1)';
        item.target.style.opacity = '1';
        item.target.style.borderRadius = '0px';
        item.target.classList.remove('skiper-receding');
        item.medias.forEach(m => {
          m.style.transform = 'none';
        });
        return;
      }

      const travel = vh + h;
      if (travel <= 0) return;

      const progress = Math.min(1.0, Math.max(0.0, (vh - rect.top) / travel));

      const minScale = isMobile ? 0.97 : 0.94;
      const maxLift = isMobile ? 16 : 28;

      let scale = 1.0;
      let translateY = 0;
      let opacity = 1.0;
      let borderRadius = 0;

      if (progress < 0.44) {

        if (item.isHero && window.scrollY < 50) {
          scale = 1.0;
          translateY = 0;
          opacity = 1.0;
          borderRadius = 0;
        } else {
          const p = progress / 0.44;
          const ease = p * (2 - p);
          scale = minScale + (1.0 - minScale) * ease;
          translateY = (1.0 - ease) * maxLift;
          opacity = 0.88 + 0.12 * ease;
          borderRadius = (1.0 - ease) * 16;
        }
        item.target.classList.remove('skiper-receding');
      } else if (progress <= 0.56) {

        scale = 1.0;
        translateY = 0;
        opacity = 1.0;
        borderRadius = 0;
        item.target.classList.remove('skiper-receding');
      } else {

        const p = (progress - 0.56) / 0.44;
        const ease = p * p;
        scale = 1.0 - (1.0 - minScale) * ease;
        translateY = -ease * (maxLift * 0.85);
        opacity = 1.0 - 0.12 * ease;
        borderRadius = ease * 22;
        item.target.classList.add('skiper-receding');
      }

      item.target.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      item.target.style.opacity = opacity.toFixed(3);
      if (borderRadius > 0.5) {
        item.target.style.borderRadius = `${borderRadius.toFixed(1)}px`;
      } else {
        item.target.style.borderRadius = '';
      }

      if (item.medias.length && !isMobile) {
        const mediaCounterScale = 1.0 + (1.0 - scale) * 1.35;
        const mediaDrift = (progress - 0.5) * -20;
        item.medias.forEach(m => {
          m.style.transform = `translate3d(0, ${mediaDrift.toFixed(1)}px, 0) scale(${mediaCounterScale.toFixed(4)})`;
        });
      }
    });
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  if (lenisInstance) {
    lenisInstance.on('scroll', requestTick);
  }

  requestAnimationFrame(updateParallax);
}

function initSkiper19SvgTracer() {
  const path = document.getElementById('skiper19-path');
  const wrapper = document.querySelector('.skiper19-canvas-wrap');
  if (!path || !wrapper) return;

  const totalLength = path.getTotalLength ? path.getTotalLength() : 9900;
  const initialOffset = totalLength * 0.96;
  path.style.strokeDasharray = `${totalLength} ${totalLength}`;
  path.style.strokeDashoffset = `${initialOffset.toFixed(2)}`;

  let currentOffset = initialOffset;
  let targetOffset = initialOffset;
  let rafId = null;

  function render() {
    const diff = targetOffset - currentOffset;
    if (Math.abs(diff) > 0.5) {
      currentOffset += diff * 0.45;
      path.style.strokeDashoffset = currentOffset.toFixed(2);
      rafId = requestAnimationFrame(render);
    } else {
      currentOffset = targetOffset;
      path.style.strokeDashoffset = currentOffset.toFixed(2);
      rafId = null;
    }
  }

  function updateScroll() {
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - window.innerHeight;
    if (docHeight <= 0) return;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const scrollProgress = Math.min(1.0, Math.max(0.0, scrollY / docHeight));

    const drawRatio = Math.min(1.0, 0.04 + scrollProgress * 0.96);
    targetOffset = totalLength * (1 - drawRatio);

    if (!rafId) {
      rafId = requestAnimationFrame(render);
    }
  }

  updateScroll();

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', () => {
    updateScroll();
  }, { passive: true });

  if (lenisInstance) {
    lenisInstance.on('scroll', updateScroll);
  }

  if (window.innerWidth > 960) {
    let mouseX = 0, mouseY = 0;
    let swayX = 0, swayY = 0;

    window.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX = ((e.clientX - cx) / cx) * 22;
      mouseY = ((e.clientY - cy) / cy) * 18;
    }, { passive: true });

    function renderSway() {
      swayX += (mouseX - swayX) * 0.05;
      swayY += (mouseY - swayY) * 0.05;
      wrapper.style.transform = `translate3d(${swayX.toFixed(2)}px, ${swayY.toFixed(2)}px, 0)`;
      requestAnimationFrame(renderSway);
    }
    requestAnimationFrame(renderSway);
  }

  updateScroll();
}

function initReviewsCarousel() {
  const viewport = document.getElementById('reviewsViewport');
  const track = document.getElementById('reviewsTrack');
  const prevBtn = document.getElementById('reviewsPrevBtn');
  const nextArrowBtn = document.getElementById('reviewsNextArrowBtn');

  if (!viewport || !track) return;

  const originalCards = Array.from(track.children);
  const count = originalCards.length;
  if (count === 0) return;

  const beforeClones = originalCards.map(c => c.cloneNode(true));
  const afterClones = originalCards.map(c => c.cloneNode(true));

  beforeClones.reverse().forEach(clone => {
    track.insertBefore(clone, track.firstChild);
  });
  afterClones.forEach(clone => {
    track.appendChild(clone);
  });

  let currentIndex = count;
  let isAnimating = false;

  function getStepWidth() {
    const card = track.querySelector('.review-card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return card.offsetWidth + gap;
  }

  function setTrackPosition(index, withTransition = true) {
    const step = getStepWidth();
    if (withTransition) {
      track.style.transition = 'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)';
    } else {
      track.style.transition = 'none';
    }
    track.style.transform = `translateX(-${index * step}px)`;
  }

  function goToIndex(targetIndex) {
    if (isAnimating) return;
    isAnimating = true;
    currentIndex = targetIndex;
    setTrackPosition(currentIndex, true);
  }

  function nextSlide() {
    if (isAnimating) return;
    goToIndex(currentIndex + 1);
  }

  function prevSlide() {
    if (isAnimating) return;
    goToIndex(currentIndex - 1);
  }

  track.addEventListener('transitionend', () => {
    isAnimating = false;

    if (currentIndex >= count * 2) {
      currentIndex = currentIndex - count;
      setTrackPosition(currentIndex, false);
    }

    else if (currentIndex < count) {
      currentIndex = currentIndex + count;
      setTrackPosition(currentIndex, false);
    }
  });

  if (nextArrowBtn) {
    nextArrowBtn.addEventListener('click', nextSlide);
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', prevSlide);
  }

  let touchStartX = 0;
  let touchStartY = 0;

  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }, { passive: true });

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      setTrackPosition(currentIndex, false);
    }, 100);
  }, { passive: true });

  requestAnimationFrame(() => {
    setTrackPosition(currentIndex, false);
  });
}

function initWebHubTextRevealTest() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof gsap === 'undefined' || typeof SplitText === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText);

  if (lenisInstance) {
    lenisInstance.on('scroll', ScrollTrigger.update);
  }

  const titles = document.querySelectorAll('.subheading-eyebrow, .heading-section, .cta-banner-title');
  titles.forEach((title) => {
    const isInHistoryHeader = Boolean(title.closest('.history-header'));
    const split = new SplitText(title, {
      type: 'lines, words',
      mask: 'lines'
    });
    gsap.from(split.words, {
      y: '105%',
      opacity: 0,
      stagger: 0.06,
      ease: 'none',
      scrollTrigger: {
        trigger: isInHistoryHeader ? '#historia' : title,
        start: isInHistoryHeader ? 'top 88%' : 'top 95%',
        end: isInHistoryHeader ? 'top 35%' : 'top 68%',
        scrub: 0.6
      }
    });
  });

  const longTexts = document.querySelectorAll(
    '.history-lead, .mood-header p, .menu-header-desc, #depoimentos .container > .reveal-fade p, .faq-header p, .cta-banner-card > p, .story-text-wrap > p, .story-quote-text'
  );
  longTexts.forEach((el) => {
    const isInHistoryHeader = Boolean(el.closest('.history-header'));
    const split = new SplitText(el, {
      type: 'lines, words',
      mask: 'lines'
    });
    gsap.from(split.words, {
      y: '105%',
      opacity: 0,
      stagger: 0.03,
      ease: 'none',
      scrollTrigger: {
        trigger: isInHistoryHeader ? '#historia' : el,
        start: isInHistoryHeader ? 'top 85%' : 'top 95%',
        end: isInHistoryHeader ? 'top 30%' : 'top 68%',
        scrub: 0.6
      }
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  setTimeout(() => ScrollTrigger.refresh(), 300);
}

function initAnalyticsTracking() {
  if (/^G-[A-Z0-9]{6,16}$/.test(SITE_CONFIG.ga4MeasurementId)) {
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'strict-origin-when-cross-origin';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE_CONFIG.ga4MeasurementId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', SITE_CONFIG.ga4MeasurementId);
  }

  function trackCta(eventName, label) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        event_category: 'conversao',
        event_label: label
      });
    }
  }

  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => trackCta('whatsapp_click', link.textContent.trim() || 'WhatsApp Flutuante'));
  });

  const driveBtn = document.getElementById('btn-cardapio-drive');
  if (driveBtn) {
    driveBtn.addEventListener('click', () => trackCta('cardapio_drive_click', 'Visualizar Cardápio no Google Drive'));
  }

  document.querySelectorAll('a[href*="instagram.com"]').forEach((link) => {
    link.addEventListener('click', () => trackCta('instagram_click', link.getAttribute('aria-label') || 'Instagram'));
  });
}

