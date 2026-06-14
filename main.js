/* ═══════════════════════════════════════════════════════
   main.js  —  Paresh Parkash Portfolio
   ═══════════════════════════════════════════════════════ */

/* ─── LOADER ─────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1700);
});

/* ─── NAVBAR SCROLL EFFECT ───────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
});

/* ─── MOBILE MENU ────────────────────────────────────── */
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobile-menu');

ham.addEventListener('click', () => mob.classList.toggle('open'));

function closeMobile() {
  mob.classList.remove('open');
}

/* ─── THEME TOGGLE (Dark / Light) ───────────────────── */
const themeBtn = document.getElementById('theme-toggle');
let dark = true;

themeBtn.addEventListener('click', () => {
  dark = !dark;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeBtn.textContent = dark ? '🌙' : '☀️';
});

/* ─── SCROLL REVEAL ANIMATION ────────────────────────── */
const allReveal = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

allReveal.forEach(r => revObs.observe(r));

/* ─── SKILL BARS ANIMATION ───────────────────────────── */
const skillBars = document.querySelectorAll('.skill-bar');

const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(b => barObs.observe(b));

/* ─── CONTACT FORM SUBMIT ────────────────────────────── */
function handleSubmit() {
  alert('Thank you! Please email me directly at soniparesh348@gmail.com or connect on LinkedIn.');
}

/* ─── ACTIVE NAV LINK ON SCROLL ──────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) cur = s.id;
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur
      ? 'var(--blue)'
      : 'var(--text2)';
  });
}, { passive: true });
