/**
 * ============================================================
 * KINETIC MOTION & INTERACTION CONTROLLER
 * Discipline: cubic-bezier(0.16, 1, 0.3, 1) physics,
 *             magnetic attraction, and scroll spy.
 * ============================================================
 */

export class MotionManager {
  constructor() {
    this.observer = null;
  }

  init() {
    this.initScrollReveal();
    this.initMagneticButtons();
    this.initScrollSpy();
  }

  initScrollReveal() {
    const targets = document.querySelectorAll('.reveal-init');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach((el) => this.observer.observe(el));
  }

  initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.magnetic-target');

    magneticElements.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.25;
        const deltaY = (e.clientY - centerY) * 0.25;

        el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let currentId = '';
      const scrollPos = window.scrollY + 120;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentId = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    }, { passive: true });
  }
}

// ------------------------------------------------------------
// Owner: Võ Thanh Đạt
// Author: Claude (Anthropic)
// ------------------------------------------------------------
