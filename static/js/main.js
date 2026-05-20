/* ── LOADING SCREEN ─────────────────────────────────── */
const loader = document.getElementById('loader');
if (loader) {
  setTimeout(() => {
    loader.classList.add('fade-out');
    loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  }, 800);
}

/* ── THEME TOGGLE ──────────────────────────────────── */
const html = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ── HAMBURGER MENU ────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── TYPED TEXT ANIMATION ──────────────────────────── */
const phrases = [
  'Python Developer',
  'Back-End Engineer',
  'API Architect',
  'Data Enthusiast',
  'Flask & FastAPI Dev',
];

let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
const typedEl = document.querySelector('.typed-text');

function type() {
  const phrase = phrases[phraseIdx];
  if (!deleting) {
    typedEl.textContent = phrase.slice(0, ++charIdx);
    if (charIdx === phrase.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = phrase.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

/* ── NAVBAR SCROLL STYLE + BACK TO TOP ─────────────── */
const navbar    = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 20 ? '0 2px 16px rgba(0,0,0,0.3)' : 'none';
  backToTop.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── FADE-UP SCROLL ANIMATIONS (with stagger) ───────── */
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Section titles animate first
  document.querySelectorAll('.section-title').forEach(el => {
    el.classList.add('fade-up');
    revealObserver.observe(el);
  });

  // Grid cards stagger per row (every 3 items resets delay)
  ['.skill-category', '.project-card', '.edu-card'].forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('fade-up');
      el.style.transitionDelay = `${(i % 3) * 100}ms`;
      revealObserver.observe(el);
    });
  });

  // Timeline cards stagger one after another
  document.querySelectorAll('.timeline-card').forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.transitionDelay = `${i * 120}ms`;
    revealObserver.observe(el);
  });

  // Single blocks
  document.querySelectorAll('.about-grid, .contact-wrapper').forEach(el => {
    el.classList.add('fade-up');
    revealObserver.observe(el);
  });

  /* ── ACTIVE NAV LINK ─────────────────────────────────── */
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

} else {
  // Fallback: show all animated elements immediately on browsers without IntersectionObserver
  document.querySelectorAll('.section-title, .skill-category, .project-card, .edu-card, .timeline-card, .about-grid, .contact-wrapper').forEach(el => {
    el.classList.add('fade-up', 'visible');
  });
}

/* ── SMOOTH SCROLL POLYFILL for nav anchor links ─────── */
// CSS scroll-behavior: smooth is supported in Safari 15.4+. For older
// Safari this JS handler ensures smooth scrolling still works.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── CONTACT FORM ──────────────────────────────────── */
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('submit-btn');
const btnText    = document.getElementById('btn-text');
const btnLoader  = document.getElementById('btn-loader');
const feedback   = document.getElementById('form-feedback');

function validateField(id, errorId, check, msg) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errorId);
  if (!check(el.value.trim())) {
    el.classList.add('invalid');
    err.textContent = msg;
    return false;
  }
  el.classList.remove('invalid');
  err.textContent = '';
  return true;
}

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nameOk  = validateField('name',    'name-error',    v => v.length > 0,   'Please enter your name.');
  const emailOk = validateField('email',   'email-error',   isValidEmail,         'Please enter a valid email.');
  const msgOk   = validateField('message', 'message-error', v => v.length >= 10, 'Message must be at least 10 characters.');

  if (!nameOk || !emailOk || !msgOk) return;

  btnText.hidden   = true;
  btnLoader.hidden = false;
  submitBtn.disabled = true;
  feedback.textContent = '';
  feedback.className = 'form-feedback';

  try {
    const res = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:    document.getElementById('name').value.trim(),
        email:   document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim(),
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      feedback.textContent = data.message;
      feedback.classList.add('success');
      form.reset();
    } else {
      feedback.textContent = data.error || 'Something went wrong. Please try again.';
      feedback.classList.add('error');
    }
  } catch {
    feedback.textContent = 'Network error. Please check your connection.';
    feedback.classList.add('error');
  } finally {
    btnText.hidden   = false;
    btnLoader.hidden = true;
    submitBtn.disabled = false;
  }
});

/* ── FOOTER YEAR ───────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ── PROJECT FILTER BUTTONS ─────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const tags = (card.dataset.tags || '').split(' ');
      card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
    });
  });
});
