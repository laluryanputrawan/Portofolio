/* ============================================================
   PORTFOLIO — MAIN JAVASCRIPT
   Author: Lalu Ryan Putrawan (raynnn)
   Version: 2025
   ============================================================ */

'use strict';

// ============================================================
// PRELOADER
// ============================================================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 1200);
});

// ============================================================
// INIT AOS
// ============================================================
function initAnimations() {
  AOS.init({
    duration: 700,
    once: true,
    easing: 'ease-out-cubic',
    offset: 80,
  });
}

// ============================================================
// CUSTOM CURSOR
// ============================================================
(function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');

  if (!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.12;
    outlineY += (mouseY - outlineY) * 0.12;
    outline.style.left = outlineX + 'px';
    outline.style.top = outlineY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Hover states
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .filter-btn, .tech-icon-item, .cert-card, .portfolio-card')) {
      dot.style.transform = 'translate(-50%, -50%) scale(0)';
      outline.style.width = '60px';
      outline.style.height = '60px';
      outline.style.borderColor = 'var(--accent-cyan)';
      outline.style.background = 'rgba(6, 182, 212, 0.05)';
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .filter-btn, .tech-icon-item, .cert-card, .portfolio-card')) {
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
      outline.style.width = '40px';
      outline.style.height = '40px';
      outline.style.borderColor = 'rgba(139, 92, 246, 0.5)';
      outline.style.background = 'transparent';
    }
  });
})();

// ============================================================
// NAVBAR — SCROLL & HAMBURGER
// ============================================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
    handleBackToTop();
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active link on scroll
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (link) {
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }
})();

// ============================================================
// DARK / LIGHT MODE TOGGLE (CIRCULAR RIPPLE, VIEW TRANSITION & SPARKS)
// ============================================================
(function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const html = document.documentElement;

  const saved = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', saved);
  updateIcon(saved);

  toggle.addEventListener('click', (e) => {
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';

    // 1. Icon spin & flip
    if (icon) {
      icon.classList.remove('theme-icon-spin');
      void icon.offsetWidth;
      icon.classList.add('theme-icon-spin');
    }

    // 2. Radial sparks burst
    createSparks(next);

    // 3. Circular ripple reveal
    const rect = toggle.getBoundingClientRect();
    const x = e.clientX || (rect.left + rect.width / 2);
    const y = e.clientY || (rect.top + rect.height / 2);

    if (document.startViewTransition) {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateIcon(next);
      });

      transition.ready.then(() => {
        const clipPath = [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ];
        document.documentElement.animate(
          {
            clipPath: clipPath
          },
          {
            duration: 650,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });
    } else {
      createRippleFallback(x, y, next);
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      setTimeout(() => updateIcon(next), 150);
    }
  });

  function updateIcon(theme) {
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  function createSparks(next) {
    const rect = toggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const colors = next === 'light'
      ? ['#f59e0b', '#fbbf24', '#38bdf8', '#a78bfa', '#ec4899', '#fde047']
      : ['#818cf8', '#38bdf8', '#c084fc', '#e0e7ff', '#a78bfa', '#67e8f9'];

    for (let i = 0; i < 10; i++) {
      const spark = document.createElement('span');
      spark.className = 'theme-spark';
      const angle = (i / 10) * Math.PI * 2 + (Math.random() * 0.25 - 0.12);
      const dist = 32 + Math.random() * 22;
      const sx = Math.cos(angle) * dist;
      const sy = Math.sin(angle) * dist;
      spark.style.setProperty('--sx', `${sx}px`);
      spark.style.setProperty('--sy', `${sy}px`);
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.backgroundColor = colors[i % colors.length];
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  }

  function createRippleFallback(x, y, next) {
    const ripple = document.createElement('div');
    ripple.className = 'theme-fallback-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.background = next === 'dark' ? '#080c18' : '#e8ecf6';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  }
})();

// ============================================================
// PARTICLES CANVAS
// ============================================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.r = Math.random() * 1.5 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
      const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#a78bfa'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function init() {
    resize();
    particles = [];
    const count = Math.floor((w * h) / 12000);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = '#8b5cf6';
          ctx.globalAlpha = (1 - dist / 100) * 0.08;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }

  init();
  animate();
  window.addEventListener('resize', init);
})();

// ============================================================
// TYPING TEXT ANIMATION
// ============================================================
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const texts = [
    'UI/UX Designer',
    'Web Developer',
    'Figma Expert',
    'Frontend Developer',
    'Mobile UI Designer'
  ];

  let textIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 120;

  function type() {
    const current = texts[textIdx];

    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      delay = 110;
    }

    if (!isDeleting && charIdx === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      textIdx = (textIdx + 1) % texts.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  type();
})();

// ============================================================
// ANIMATED COUNTERS
// ============================================================
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + '+';
      }
    }, 16);
  }
})();

// ============================================================
// SKILL BAR ANIMATION
// ============================================================
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill[data-width]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
})();

// ============================================================
// PORTFOLIO FILTER
// ============================================================
(function initPortfolioFilter() {
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active filter
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach((card, idx) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;

        if (show) {
          card.style.display = '';
          card.style.animation = `fadeInUp 0.4s ease ${idx * 0.05}s both`;
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

// ============================================================
// TESTIMONIALS SLIDER
// ============================================================
(function initTestimonialsSlider() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('test-prev');
  const nextBtn = document.getElementById('test-next');
  const dotsContainer = document.getElementById('test-dots');

  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let autoplay;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'test-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.test-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });

  function startAutoplay() {
    autoplay = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplay);
    startAutoplay();
  }

  startAutoplay();
})();

// ============================================================
// CONTACT FORM
// ============================================================
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate sending
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      success.classList.add('show');

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        submitBtn.disabled = false;
        success.classList.remove('show');
      }, 4000);
    }, 1800);
  });
})();

// ============================================================
// BACK TO TOP
// ============================================================
function handleBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (window.scrollY > 400) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
}

document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// PROFILE IMAGE FALLBACK
// ============================================================
(function initProfileImg() {
  const img = document.getElementById('profile-img');
  const fallback = document.getElementById('avatar-fallback');

  if (!img) return;

  img.addEventListener('error', () => {
    img.style.display = 'none';
    if (fallback) fallback.style.display = 'flex';
  });
})();

// ============================================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ============================================================
// NAVBAR LINK HIGHLIGHT ON PAGE LOAD
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.nav-link[href="#home"]')?.classList.add('active');
});

// ============================================================
// CERTIFICATE MODAL LIGHTBOX
// ============================================================
function openCertModal(card) {
  const overlay = document.getElementById('cert-modal');
  const img = document.getElementById('modal-cert-img');
  const placeholder = document.getElementById('modal-placeholder');
  const titleEl = document.getElementById('modal-title');
  const platformEl = document.getElementById('modal-platform');
  const yearEl = document.getElementById('modal-year');
  const downloadBtn = document.getElementById('modal-download');

  // Read data attributes
  const certImg = card.getAttribute('data-cert-img') || '';
  const certTitle = card.getAttribute('data-cert-title') || 'Sertifikat';
  const certPlatform = card.getAttribute('data-cert-platform') || '';
  const certYear = card.getAttribute('data-cert-year') || '';

  // Populate modal header
  titleEl.textContent = certTitle;
  platformEl.textContent = certPlatform;
  yearEl.innerHTML = `<i class="fas fa-calendar"></i> ${certYear}`;

  // Load certificate image
  if (certImg) {
    img.src = certImg;
    img.style.display = 'block';
    placeholder.style.display = 'none';
    downloadBtn.href = certImg;
    downloadBtn.style.display = 'inline-flex';

    img.onerror = () => {
      img.style.display = 'none';
      placeholder.style.display = 'flex';
      downloadBtn.style.display = 'none';
    };
  } else {
    img.style.display = 'none';
    placeholder.style.display = 'flex';
    downloadBtn.style.display = 'none';
  }

  // Open modal
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCertModal(event) {
  // Only close when clicking the overlay backdrop (not the modal box)
  if (event.target.id === 'cert-modal') {
    _closeCertModalInner();
  }
}

function closeCertModalBtn() {
  _closeCertModalInner();
}

function _closeCertModalInner() {
  const overlay = document.getElementById('cert-modal');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  // Reset image after animation
  setTimeout(() => {
    const img = document.getElementById('modal-cert-img');
    if (img) { img.src = ''; img.style.display = 'none'; }
  }, 350);
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('cert-modal');
    if (overlay && overlay.classList.contains('open')) {
      _closeCertModalInner();
    }
  }
});

// ============================================================
// INTERACTIVE 3D CARD TILT & MOUSE SPECULAR SHINE
// ============================================================
(function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const tiltCards = document.querySelectorAll(
    '.portfolio-card, .cert-card, .skill-category, .service-card, .timeline-content'
  );

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle 3D tilt
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });
})();
