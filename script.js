/* ============================================================
   ABHISHEKA B — PORTFOLIO  |  script.js
   ============================================================ */

'use strict';

/* ── Loader ──────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initReveal();
    initSkillBars();
    initCounters();
  }, 800);
});
document.body.style.overflow = 'hidden';

/* ── Overlay for mobile ───────────────────────────────────── */
const overlay = document.createElement('div');
overlay.className = 'overlay';
overlay.id = 'overlay';
document.body.appendChild(overlay);

/* ── Navbar scroll ────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar style
  if (scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top
  if (scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  // Active nav link
  highlightActiveNav();
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Active nav link ─────────────────────────────────────── */
const sections = ['about', 'skills', 'projects', 'education', 'contact'];
function highlightActiveNav() {
  const scrollMid = window.scrollY + window.innerHeight / 2;
  sections.forEach(id => {
    const section = document.getElementById(id);
    const link = document.getElementById(`nav-${id}`);
    if (!section || !link) return;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollMid >= top && scrollMid < bottom) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ── Mobile menu ─────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

function openMenu() {
  hamburger.classList.add('open');
  mobileMenu.classList.add('open');
  overlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  overlay.classList.remove('visible');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});
overlay.addEventListener('click', closeMenu);

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    closeMenu();
  });
});

/* ── Smooth scroll for all nav links ───────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Reveal on Scroll (IntersectionObserver) ─────────────── */
function initReveal() {
  const elements = document.querySelectorAll(
    '.about-text, .about-stats, .stat-card, .skill-category, ' +
    '.project-card, .timeline-item, .contact-card, .section-label, .section-title'
  );

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    // stagger siblings
    el.style.transitionDelay = `${(i % 6) * 0.08}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── Skill Bars ──────────────────────────────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const level = bar.getAttribute('data-level') || '0';
        bar.style.width = level + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => observer.observe(bar));
}

/* ── Counters ────────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1400;
  const step = 16;
  const increments = Math.ceil(duration / step);
  let current = 0;
  const increment = target / increments;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, step);
}

/* ── Tilt effect on project cards ────────────────────────── */
document.querySelectorAll('.project-card:not(.project-placeholder)').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-6px) perspective(600px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.35s';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s, box-shadow 0.35s';
  });
});

/* ── Typed-like cursor blink on hero snippet ─────────────── */
(function typedSnippet() {
  const lines = [
    'const me = {',
    '  name: "Abhisheka B",',
    '  passion: "Innovation",',
    '  goal: "Real Impact"',
    '};'
  ];
  const snippet = document.getElementById('hero-snippet');
  if (!snippet) return;

  // already rendered via HTML; add subtle blinking cursor to last line
  const spans = snippet.querySelectorAll('.cs-line');
  if (!spans.length) return;
  const last = spans[spans.length - 1];
  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.cssText = `
    color: var(--clr-accent);
    animation: blink 1s step-end infinite;
    font-family: var(--font-mono);
    margin-left: 2px;
  `;
  last.appendChild(cursor);
})();

/* ── Dynamic year in footer ──────────────────────────────── */
(function updateYear() {
  const el = document.querySelector('.footer-copy');
  if (!el) return;
  const currentYear = new Date().getFullYear();
  el.textContent = el.textContent.replace('2026', currentYear);
})();

/* ── Hover glow on contact cards ─────────────────────────── */
document.querySelectorAll('.contact-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 12px 40px rgba(122,98,72,.18)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});

/* ── Keyboard navigation for accessibility ───────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

/* ── Scroll progress bar ─────────────────────────────────── */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 3px;
    width: 0%;
    background: linear-gradient(90deg, #5a8a6e, #7a6248, #c68a3a);
    z-index: 9999;
    transition: width 0.1s linear;
    pointer-events: none;
    border-radius: 0 99px 99px 0;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ── Parallax on hero blobs ───────────────────────────────── */
(function initParallax() {
  const blob1 = document.querySelector('.blob-1');
  const blob2 = document.querySelector('.blob-2');
  const blob3 = document.querySelector('.blob-3');
  if (!blob1) return;

  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    blob1.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
    blob2.style.transform = `translate(${-x * 0.4}px, ${-y * 0.4}px)`;
    blob3.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  }, { passive: true });
})();
