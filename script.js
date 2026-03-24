/* ============================================
   EMROS STUDIO — script.js
   Handles: sticky header, mobile menu,
            Intersection Observer animations,
            smooth scroll offset
   ============================================ */

(function () {
  'use strict';

  /* ----------------------------------------
     STICKY HEADER
  ---------------------------------------- */
  const header = document.getElementById('site-header');

  function handleScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  // Run once on load in case page is loaded mid-scroll
  handleScroll();


  /* ----------------------------------------
     MOBILE MENU TOGGLE
  ---------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    if (mobileMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close on nav link click
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });


  /* ----------------------------------------
     SMOOTH SCROLL WITH HEADER OFFSET
  ---------------------------------------- */
  const headerHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
    10
  ) || 76;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    });
  });


  /* ----------------------------------------
     INTERSECTION OBSERVER — REVEAL ANIMATIONS
  ---------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show all immediately
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }


  /* ----------------------------------------
     SERVICE CARD STAGGER (Intersection)
  ---------------------------------------- */
  const serviceCards = document.querySelectorAll('.service-card');

  if ('IntersectionObserver' in window && serviceCards.length) {
    const cardObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    serviceCards.forEach(function (card, i) {
      // Add staggered delay via inline style
      card.style.transitionDelay = (i * 0.08) + 's';
      cardObserver.observe(card);
    });
  }


  /* ----------------------------------------
     GALLERY ITEM STAGGER (Intersection)
  ---------------------------------------- */
  const galleryItems = document.querySelectorAll('.gallery-item');

  if ('IntersectionObserver' in window && galleryItems.length) {
    const galleryObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    galleryItems.forEach(function (item, i) {
      item.classList.add('reveal');
      item.style.transitionDelay = (i * 0.07) + 's';
      galleryObserver.observe(item);
    });
  }


  /* ----------------------------------------
     ACTIVE NAV LINK HIGHLIGHTING (scroll spy)
  ---------------------------------------- */
  const navSections = ['services', 'about', 'gallery', 'contact'];
  const desktopNavLinks = document.querySelectorAll('.nav-desktop a:not(.nav-cta)');

  function updateActiveLink() {
    let currentId = '';

    navSections.forEach(function (id) {
      const section = document.getElementById(id);
      if (!section) return;

      const top = section.getBoundingClientRect().top;
      if (top <= headerHeight + 40) {
        currentId = id;
      }
    });

    desktopNavLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.style.color = '';
        link.setAttribute('data-active', 'true');
      } else {
        link.removeAttribute('data-active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });


  /* ----------------------------------------
     HERO PARALLAX (subtle, desktop only)
  ---------------------------------------- */
  const heroBgImg = document.querySelector('.hero-bg-img');

  function heroParallax() {
    if (!heroBgImg) return;
    if (window.innerWidth < 768) return;

    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    heroBgImg.style.transform = 'translateY(' + rate + 'px)';
  }

  window.addEventListener('scroll', heroParallax, { passive: true });


  /* ----------------------------------------
     PHONE NUMBER FORMATTING (display only)
  ---------------------------------------- */
  // Already formatted in HTML — nothing needed here


  /* ----------------------------------------
     LAZY LOAD FALLBACK (for older browsers)
  ---------------------------------------- */
  if (!('loading' in HTMLImageElement.prototype)) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const lazyObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            observer.unobserve(img);
          }
        });
      });

      lazyImages.forEach(function (img) {
        lazyObserver.observe(img);
      });
    }
  }


  /* ----------------------------------------
     YEAR AUTO-UPDATE (footer copyright)
  ---------------------------------------- */
  const yearSpans = document.querySelectorAll('.copyright-year');
  const currentYear = new Date().getFullYear();
  yearSpans.forEach(function (el) {
    el.textContent = currentYear;
  });


})();
