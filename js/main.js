// ============================================
// MAROLINKS MAIN JAVASCRIPT
// Premium interactions: mobile menu, counters,
// scroll fade-in, smooth behavior
// ============================================

(function() {
    'use strict';

    // ---------- Mobile Menu Toggle ----------
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking outside (optional)
        document.addEventListener('click', function(event) {
            if (!menuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    }

    // ---------- Animated Counters (Trigger when in view) ----------
    const counters = document.querySelectorAll('.counter-number');
    let countersStarted = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            if (isNaN(target)) return;
            let current = 0;
            const increment = target / 50; // smooth over ~1.5s at 60fps
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }

    // Use Intersection Observer to start counters when stats section becomes visible
    if (counters.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    animateCounters();
                    countersStarted = true;
                    observer.disconnect(); // only trigger once
                }
            });
        }, { threshold: 0.3 });
        // Find a parent section that contains counters (e.g., the stats grid or hero)
        const targetSection = document.querySelector('.bg-surface .grid, .hero-stats, .stats-grid');
        if (targetSection) {
            observer.observe(targetSection);
        } else if (counters[0]) {
            // fallback: observe the first counter's parent
            observer.observe(counters[0].closest('section') || counters[0].parentElement);
        }
    }

    // ---------- Scroll Reveal: Fade-Up Elements ----------
    const fadeElements = document.querySelectorAll('.fade-up');

    function checkFadeIn() {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 80) {
                el.classList.add('visible');
            }
        });
    }

    // Initial check on load
    window.addEventListener('load', checkFadeIn);
    // Check on scroll
    window.addEventListener('scroll', checkFadeIn);
    // Also check after any possible DOM changes
    window.addEventListener('resize', checkFadeIn);

    // ---------- Stagger children support (optional) ----------
    const staggerContainers = document.querySelectorAll('.stagger-children');
    function checkStagger() {
        staggerContainers.forEach(container => {
            const rect = container.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                container.classList.add('visible');
            }
        });
    }
    window.addEventListener('load', checkStagger);
    window.addEventListener('scroll', checkStagger);

    // ---------- Smooth scroll for anchor links (optional) ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---------- Back to Top button (handled in HTML, but ensure dynamic if created) ----------
    // No extra code needed – the inline onclick works.

    // ---------- Add 'visible' class to any element with .fade-up that might already be visible on load
    setTimeout(checkFadeIn, 100);
})();