/* ============================================
   main.js — Navigation, Scroll, Animations, Blog
   ============================================ */

let lenis; // Global Lenis instance

document.addEventListener('DOMContentLoaded', () => {
  initLenis();
  initPreloader();
  initNavigation();
  initSmoothScroll();
  initScrollReveal();
  initBlogModals();
  initCounterAnimation();
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

/* ============================================
   LENIS SMOOTH SCROLL
   ============================================ */
function initLenis() {
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

/* ============================================
   PRELOADER (Rapid Counter)
   ============================================ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Prevent scrolling while loading and force scroll to top
  document.body.style.overflow = 'hidden';
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  const stat = document.querySelector('#number');
  if (!stat) return;
  stat.innerText = '0'; // reset text

  let currentDisplay = 0;
  let targetProgress = 0;
  let animationFrameId = null;

  // Track if both React and DOM are loaded
  let reactLoaded = false;
  let domLoaded = document.readyState === 'complete';

  window.addEventListener('load', () => {
    domLoaded = true;
    checkFinish();
  });

  // Listen for progress from React
  window.addEventListener('3d-progress', (e) => {
    targetProgress = Math.min(100, Math.floor(e.detail));
    startCounter();
  });

  function startCounter() {
    if (!animationFrameId) {
      animate();
    }
  }

  function animate() {
    const diff = targetProgress - currentDisplay;
    
    if (diff > 0) {
      // Calculate speed: fast when far, slower when close, but never stuck
      let step = Math.max(1, Math.ceil(diff * 0.2));
      currentDisplay += step;
      
      if (currentDisplay > 100) currentDisplay = 100;
      
      stat.innerText = currentDisplay;
      animationFrameId = requestAnimationFrame(animate);
    } else {
      animationFrameId = null;
      if (currentDisplay === 100) {
        reactLoaded = true;
        checkFinish();
      }
    }
  }

  // Force start if no react progress fires
  setTimeout(() => {
    if (targetProgress === 0) {
      targetProgress = 100;
      startCounter();
    }
  }, 3000);  function checkFinish() {
    if (reactLoaded && domLoaded) {
      setTimeout(() => {
        preloader.classList.add('is-loaded');
        
        // Show Welcome Screen
        const welcomeScreen = document.getElementById('welcome-screen');
        if (welcomeScreen) {
          
          // Kinetic Typography Split
          const targetText = document.getElementById('welcome-text-target');
          let textDelay = 1000;
          
          if (targetText && !targetText.classList.contains('splitted')) {
            targetText.classList.add('splitted');
            const words = targetText.textContent.trim().split(' ');
            targetText.innerHTML = '';
            
            let charDelay = 0;
            words.forEach(word => {
              const wordSpan = document.createElement('span');
              wordSpan.className = 'word';
              
              word.split('').forEach(char => {
                const charSpan = document.createElement('span');
                charSpan.className = 'char';
                charSpan.textContent = char;
                charSpan.style.transitionDelay = `${charDelay}s`;
                wordSpan.appendChild(charSpan);
                charDelay += 0.02; // 20ms stagger per letter (2x faster)
              });
              
              targetText.appendChild(wordSpan);
            });
            textDelay = words.join('').length * 20;
          }

          welcomeScreen.classList.add('is-active');
          
          // Breathing dwell time (let it fully reveal + scale up slowly)
          setTimeout(() => {
            welcomeScreen.classList.remove('is-active');
            welcomeScreen.classList.add('is-hiding');
            
            // Allow scrolling and trigger hero reveal after welcome screen finishes zoom exit
            setTimeout(() => {
              document.body.style.overflow = '';
              welcomeScreen.style.display = 'none'; // remove from layout
              
              // Trigger Home/Hero animations explicitly
              const hero = document.getElementById('hero');
              if (hero) hero.classList.add('is-revealed');
              
              initScrollReveal();
            }, 800); // Zoom exit transition time (faster)
          }, textDelay + 500); // Wait for text to finish + 500ms breathe
        } else {
          document.body.style.overflow = '';
          const hero = document.getElementById('hero');
          if (hero) hero.classList.add('is-revealed');
          initScrollReveal();
        }
      }, 300); // Short pause at 100 before hiding (faster)
    }
  } }

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('nav-links');
  const menuToggle = document.getElementById('nav-menu-toggle');
  const links = navLinks.querySelectorAll('a');

  // Prevent native HTML5 dragging on all nav links to fix the slider bug
  links.forEach(link => {
    link.setAttribute('draggable', 'false');
    link.addEventListener('dragstart', (e) => e.preventDefault());
  });
  
  // Scroll effect for navbar
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;

    // Update active nav link based on scroll position
    updateActiveLink();
  });

  // Draggable Indicator Logic
  const indicator = document.getElementById('nav-indicator');
  if (indicator && navLinks) {
    let startX = 0;
    let currentLeft = 0;
    let isDraggingMotion = false;

    const onDragStart = (e) => {
      // Only drag if target is the indicator OR an active link
      const targetLink = e.target.closest('a');
      const isActiveLink = targetLink && targetLink.classList.contains('active');
      const isIndicator = e.target === indicator || e.target.closest('#nav-indicator');

      if (!isActiveLink && !isIndicator) return;

      // Prevent native dragging text selection
      if (e.cancelable && e.type !== 'touchstart') {
        e.preventDefault();
      }

      isDraggingMotion = false;
      indicator.classList.add('dragging');
      startX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
      currentLeft = parseFloat(indicator.style.left) || 0;
      
      document.addEventListener('mousemove', onDragMove);
      document.addEventListener('touchmove', onDragMove, {passive: false});
      document.addEventListener('mouseup', onDragEnd);
      document.addEventListener('touchend', onDragEnd);
    };

    const onDragMove = (e) => {
      if (!indicator.classList.contains('dragging')) return;
      const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
      const deltaX = clientX - startX;

      if (Math.abs(deltaX) > 5) {
        isDraggingMotion = true;
      }

      if (isDraggingMotion) {
        if (e.cancelable) e.preventDefault(); // prevent scrolling while dragging
      }
      
      let newLeft = currentLeft + deltaX;
      
      // Boundary check (assuming 6px padding)
      const maxLeft = navLinks.offsetWidth - indicator.offsetWidth - 6;
      if (newLeft < 6) newLeft = 6;
      if (newLeft > maxLeft) newLeft = maxLeft;
      
      indicator.style.left = `${newLeft}px`;
    };

    const onDragEnd = (e) => {
      indicator.classList.remove('dragging');
      document.removeEventListener('mousemove', onDragMove);
      document.removeEventListener('touchmove', onDragMove);
      document.removeEventListener('mouseup', onDragEnd);
      document.removeEventListener('touchend', onDragEnd);
      
      if (!isDraggingMotion) {
         // It was just a click, let the normal link click handler deal with it.
         updateActiveLink(); // snap back if it moved slightly
         return; 
      }
      
      // Option B: Snap & Scroll
      const indicatorCenter = parseFloat(indicator.style.left) + (indicator.offsetWidth / 2);
      
      let closestLink = null;
      let minDistance = Infinity;
      
      links.forEach(link => {
        const linkCenter = link.offsetLeft + (link.offsetWidth / 2);
        const distance = Math.abs(indicatorCenter - linkCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestLink = link;
        }
      });
      
      if (closestLink) {
        // Snap the indicator
        indicator.style.width = `${closestLink.offsetWidth}px`;
        indicator.style.left = `${closestLink.offsetLeft}px`;
        
        // Scroll to section smoothly
        const targetId = closestLink.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          // Trigger Option A Page Transition Replay with Slide Effect
          if (typeof triggerPageTransition === 'function') {
            triggerPageTransition(targetSection);
          } else {
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }
      }
    };

    navLinks.addEventListener('mousedown', onDragStart);
    navLinks.addEventListener('touchstart', onDragStart, {passive: true});
  }

  // Mobile menu toggle
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }

  // Close mobile menu when link clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Set initial active link position after layout
  setTimeout(() => {
    window.navForceUpdate = true;
    updateActiveLink();
  }, 100);
}

/**
 * Update active navigation link based on scroll position
 */
let lastActiveSection = null;
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const indicator = document.getElementById('nav-indicator');

  // Prevent update while dragging
  if (indicator && indicator.classList.contains('dragging')) return;

  let currentSection = '';

  sections.forEach(section => {
    // Use dynamic offset so active state triggers midway through screen
    const sectionTop = section.offsetTop - (window.innerHeight / 3);
    const sectionHeight = section.offsetHeight;

    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  // Fix: If scrolled to the absolute bottom, select the last section
  const isAtBottom = Math.ceil(window.innerHeight + window.pageYOffset) >= document.documentElement.scrollHeight - 20;
  if (isAtBottom && sections.length > 0) {
    currentSection = sections[sections.length - 1].getAttribute('id');
  }

  // Prevent DOM thrashing: Only update if section changed or forced by resize
  if (currentSection === lastActiveSection && !window.navForceUpdate) return;
  lastActiveSection = currentSection;
  window.navForceUpdate = false;

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (currentSection && link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
      
      // Update sliding indicator
      if (indicator) {
        indicator.style.opacity = '1';
        indicator.style.width = `${link.offsetWidth}px`;
        indicator.style.left = `${link.offsetLeft}px`;
        indicator.style.height = `${link.offsetHeight}px`;
        indicator.style.top = `${link.offsetTop}px`;
      }
    }
  });
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        // Trigger Option A Page Transition Replay with Slide Effect
        if (typeof triggerPageTransition === 'function') {
          triggerPageTransition(target);
        } else {
          const navHeight = document.getElementById('navbar').offsetHeight;
          const targetPosition = target.offsetTop - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// Global reveal observer - shared between initScrollReveal and triggerPageTransition
let revealObserver = null;

function getRevealObserver() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else {
          // Remove visible when out of viewport so it replays on re-entry
          entry.target.classList.remove('visible');
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });
  }
  return revealObserver;
}

// Smooth auto-scroll page transition with reveal replay
function triggerPageTransition(targetSection) {
  const navHeight = document.getElementById('navbar').offsetHeight;
  const targetPosition = targetSection.offsetTop - navHeight;

  // Reset reveal animations on the target section
  const reveals = targetSection.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
  reveals.forEach(el => {
    el.style.transition = 'none';
    el.classList.remove('visible');
  });

  if (targetSection.id === 'hero') {
    targetSection.classList.remove('is-revealed');
  }

  // Force reflow so the reset is painted
  void targetSection.offsetWidth;

  // Restore transitions
  reveals.forEach(el => {
    el.style.transition = '';
  });

  const currentScroll = window.pageYOffset;
  const isAlreadyAtTarget = Math.abs(currentScroll - targetPosition) < 10;

  if (isAlreadyAtTarget) {
    // Already at target, scroll event won't fire. Replay reveals immediately.
    setTimeout(() => {
      reveals.forEach((el, i) => {
        el.style.transition = '';
        setTimeout(() => {
          el.classList.add('visible');
        }, i * 80);
      });
      if (targetSection.id === 'hero') {
        targetSection.classList.add('is-revealed');
      }
    }, 50);
    return;
  }

  // Smooth scroll to the section
  if (typeof lenis !== 'undefined' && lenis) {
    lenis.scrollTo(targetPosition, { duration: 1.2 });
  } else {
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }

  // Detect when scrolling finishes, then replay animations
  let scrollTimer = null;
  const onScrollEnd = () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      window.removeEventListener('scroll', onScrollEnd);

      // Replay reveal animations with stagger
      reveals.forEach((el, i) => {
        el.style.transition = '';
        setTimeout(() => {
          el.classList.add('visible');
        }, i * 80); // 80ms stagger between elements
      });

      if (targetSection.id === 'hero') {
        targetSection.classList.add('is-revealed');
      }
    }, 100); // 100ms after last scroll event = scroll finished
  };

  // Lenis uses its own event, but window scroll still fires, so this works for both
  window.addEventListener('scroll', onScrollEnd);
}

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
  const obs = getRevealObserver();

  revealElements.forEach(el => {
    obs.observe(el);
  });
}

/* ============================================
   BLOG MODALS
   ============================================ */
function initBlogModals() {
  const blogCards = document.querySelectorAll('.blog-card');
  const modalOverlay = document.getElementById('blog-modal-overlay');
  const modalTitle = document.getElementById('blog-modal-title');
  const modalContent = document.getElementById('blog-modal-content');
  const modalClose = document.getElementById('blog-modal-close');

  blogCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const blogId = parseInt(card.getAttribute('data-blog'));

      if (typeof getBlogContent === 'function') {
        const blog = getBlogContent(blogId);
        if (blog) {
          modalTitle.textContent = blog.title;
          modalContent.innerHTML = blog.content;
          modalOverlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      }
    });
  });

  // Close modal
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

function closeModal() {
  const modalOverlay = document.getElementById('blog-modal-overlay');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ============================================
   COUNTER ANIMATION (Hero Stats)
   ============================================ */
function initCounterAnimation() {
  const statElements = document.querySelectorAll('.stat-value');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statElements.forEach(el => observer.observe(el));
}

function animateCounter(element) {
  const text = element.textContent;
  const match = text.match(/(\d+)/);
  if (!match) return;

  const target = parseInt(match[1]);
  const suffix = text.replace(match[1], '');
  const duration = 1500;
  const steps = 40;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current = Math.min(Math.round(increment * step), target);
    element.textContent = current + suffix;

    if (step >= steps) {
      element.textContent = text; // restore original text exactly
      clearInterval(timer);
    }
  }, duration / steps);
}


window.triggerHeroReveal = function() {
  const hero = document.getElementById('hero');
  if (hero) hero.classList.add('is-revealed');
};
window.addEventListener('resize', () => {
  if (typeof updateActiveLink === 'function') {
    window.navForceUpdate = true;
    updateActiveLink();
  }
});
