/**
 * Ocean Pishina & Spa — Main JavaScript
 * =============================================
 * UI interactions: scroll reveal, counters, parallax, back-to-top.
 * Menu and language toggle are now handled by Alpine.js stores.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ================================================
  // 1. HEADER SCROLL STATE
  // ================================================
  const header = document.getElementById('site-header');
  if (header) {
    // Check if we're on a subpage (no hero section)
    const heroSection = document.getElementById('hero');
    const isSubpage = !heroSection;

    // If subpage, always show scrolled state
    if (isSubpage) {
      header.classList.add('scrolled');
    } else {
      function updateHeaderState() {
        if (window.scrollY > 80) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
      window.addEventListener('scroll', updateHeaderState, { passive: true });
      updateHeaderState();
    }
  }


  // ================================================
  // 2. SCROLL REVEAL ANIMATIONS
  // ================================================
  const revealElements = document.querySelectorAll('.reveal-element, .reveal-left, .reveal-right');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));
  }


  // ================================================
  // 3. ANIMATED COUNTERS (only on index.html)
  // ================================================
  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    function animateCounter(element) {
      const target = parseInt(element.getAttribute('data-target'), 10);
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;
      function updateCounter() {
        current += increment;
        if (current < target) {
          element.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target;
        }
      }
      requestAnimationFrame(updateCounter);
    }

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          counters.forEach((counter, index) => {
            setTimeout(() => animateCounter(counter), index * 200);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }


  // ================================================
  // 4. SMOOTH SCROLL FOR ANCHOR LINKS
  // ================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length <= 1) return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });


  // ================================================
  // 5. BACK TO TOP BUTTON
  // ================================================
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('is-visible');
      } else {
        backToTop.classList.remove('is-visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ================================================
  // 6. HERO PARALLAX (only on index.html)
  // ================================================
  const heroSection = document.getElementById('hero');
  if (heroSection) {
    const heroImage = heroSection.querySelector('img');
    if (heroImage) {
      window.addEventListener('scroll', () => {
        if (window.scrollY < window.innerHeight) {
          const scrollRatio = window.scrollY / window.innerHeight;
          heroImage.style.transform = `scale(${1 + scrollRatio * 0.1}) translateY(${scrollRatio * 30}px)`;
        }
      }, { passive: true });
    }
  }


  // ================================================
  // 7. PAGE ENTRY ANIMATION
  // ================================================
  document.body.classList.add('page-enter');


  // ================================================
  // DONE
  // ================================================
  console.log('🌊 Ocean Pishina & Spa — Initialized');
  document.body.classList.add('is-loaded');
});
