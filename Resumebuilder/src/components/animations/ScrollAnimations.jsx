import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollAnimations Component
 * Initializes and manages all scroll-based animations using GSAP
 * This component doesn't render anything - it just sets up animations
 */
const ScrollAnimations = () => {
  useEffect(() => {
    // Kill all previous ScrollTriggers to avoid duplicates
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    // ============================================
    // 1. FADE IN ANIMATIONS
    // ============================================
    
    // Fade in elements with class 'fade-in'
    gsap.utils.toArray('.fade-in').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 2. SLIDE UP ANIMATIONS
    // ============================================
    
    // Slide up animations
    gsap.utils.toArray('.slide-up').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    });

    // ============================================
    // 3. SLIDE FROM LEFT
    // ============================================
    
    gsap.utils.toArray('.slide-left').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    });

    // ============================================
    // 4. SLIDE FROM RIGHT
    // ============================================
    
    gsap.utils.toArray('.slide-right').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    });

    // ============================================
    // 5. SCALE IN ANIMATIONS
    // ============================================
    
    gsap.utils.toArray('.scale-in').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });
    });

    // ============================================
    // 6. ROTATE IN ANIMATIONS
    // ============================================
    
    gsap.utils.toArray('.rotate-in').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        rotation: 180,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 7. STAGGER ANIMATIONS (for lists/grids)
    // ============================================
    
    // Stagger animation for feature cards
    gsap.utils.toArray('.feature-card').forEach((element, index) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: 'power3.out',
      });
    });

    // Stagger for testimonial cards
    gsap.utils.toArray('.testimonial-card').forEach((element, index) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: 'power3.out',
      });
    });

    // Stagger for step items
    gsap.utils.toArray('.step-item').forEach((element, index) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: 'power3.out',
      });
    });

    // Stagger for stat items
    gsap.utils.toArray('.stat-item').forEach((element, index) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'back.out(1.7)',
      });
    });

    // ============================================
    // 8. HERO SECTION ANIMATIONS
    // ============================================
    
    // Hero title animation
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      gsap.from(heroTitle, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
      });
    }

    // Hero subtitle animation
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
      gsap.from(heroSubtitle, {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
      });
    }

    // Hero CTA animation
    const heroCTA = document.querySelector('.hero-cta');
    if (heroCTA) {
      gsap.from(heroCTA, {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out',
      });
    }

    // Hero image animation
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
      gsap.from(heroImage, {
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        delay: 0.6,
        ease: 'power3.out',
      });
    }

    // ============================================
    // 9. PARALLAX EFFECTS
    // ============================================
    
    gsap.utils.toArray('.parallax').forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: (i, target) => -ScrollTrigger.maxScroll(window) * target.dataset.speed,
        ease: 'none',
      });
    });

    // ============================================
    // 10. REVEAL ANIMATIONS
    // ============================================
    
    // Reveal from bottom with clip-path
    gsap.utils.toArray('.reveal-bottom').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 11. TEXT REVEAL ANIMATIONS
    // ============================================
    
    // Split text reveal (word by word)
    gsap.utils.toArray('.text-reveal').forEach((element) => {
      const words = element.textContent.split(' ');
      element.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(' ');
      
      gsap.from(element.querySelectorAll('.word'), {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 12. NUMBER COUNTER ANIMATIONS
    // ============================================
    
    gsap.utils.toArray('.counter').forEach((element) => {
      const target = parseInt(element.getAttribute('data-target')) || 0;
      
      ScrollTrigger.create({
        trigger: element,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(element, {
            innerHTML: target,
            duration: 2,
            ease: 'power1.out',
            snap: { innerHTML: 1 },
            onUpdate: function() {
              element.innerHTML = Math.ceil(element.innerHTML);
            }
          });
        }
      });
    });

    // ============================================
    // 13. IMAGE ANIMATIONS
    // ============================================
    
    // Image zoom on scroll
    gsap.utils.toArray('.image-zoom').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        scale: 1.2,
        duration: 1.5,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 14. CARD FLIP ANIMATIONS
    // ============================================
    
    gsap.utils.toArray('.flip-card').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        rotationY: 90,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 15. PROGRESS BAR ANIMATIONS
    // ============================================
    
    gsap.utils.toArray('.progress-bar').forEach((element) => {
      const width = element.getAttribute('data-width') || '100%';
      
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        width: 0,
        duration: 1.5,
        ease: 'power2.out',
      });
    });

    // ============================================
    // 16. PIN ANIMATIONS (Sticky Elements)
    // ============================================
    
    gsap.utils.toArray('.pin-section').forEach((element) => {
      ScrollTrigger.create({
        trigger: element,
        start: 'top top',
        end: 'bottom bottom',
        pin: true,
        pinSpacing: false,
      });
    });

    // ============================================
    // 17. CUSTOM ANIMATIONS FOR SPECIFIC SECTIONS
    // ============================================
    
    // Features section animation
    const featuresSection = document.querySelector('.features-section');
    if (featuresSection) {
      ScrollTrigger.create({
        trigger: featuresSection,
        start: 'top 80%',
        onEnter: () => {
          gsap.from('.features-section .feature-card', {
            y: 50,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out',
          });
        },
        once: true,
      });
    }

    // Stats section animation
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      ScrollTrigger.create({
        trigger: statsSection,
        start: 'top 80%',
        onEnter: () => {
          gsap.from('.stats-section .stat-item', {
            scale: 0.8,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'back.out(1.7)',
          });
        },
        once: true,
      });
    }

    // How it works section animation
    const howItWorksSection = document.querySelector('.how-it-works-section');
    if (howItWorksSection) {
      ScrollTrigger.create({
        trigger: howItWorksSection,
        start: 'top 80%',
        onEnter: () => {
          gsap.from('.how-it-works-section .step-item', {
            x: -50,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out',
          });
        },
        once: true,
      });
    }

    // Testimonials section animation
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
      ScrollTrigger.create({
        trigger: testimonialsSection,
        start: 'top 80%',
        onEnter: () => {
          gsap.from('.testimonials-section .testimonial-card', {
            y: 50,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out',
          });
        },
        once: true,
      });
    }

    // ============================================
    // 18. SMOOTH SCROLL
    // ============================================
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
          gsap.to(window, {
            duration: 1,
            scrollTo: {
              y: target,
              offsetY: 80, // Offset for fixed header
            },
            ease: 'power3.inOut',
          });
        }
      });
    });

    // ============================================
    // 19. HOVER ANIMATIONS (GSAP-based)
    // ============================================
    
    gsap.utils.toArray('.hover-lift').forEach((element) => {
      element.addEventListener('mouseenter', () => {
        gsap.to(element, {
          y: -10,
          duration: 0.3,
          ease: 'power2.out',
        });
      });
      
      element.addEventListener('mouseleave', () => {
        gsap.to(element, {
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
        });
      });
    });

    // ============================================
    // 20. CLEANUP
    // ============================================
    
    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []); // Empty dependency array - run once on mount

  // This component doesn't render anything
  return null;
};

export default ScrollAnimations;