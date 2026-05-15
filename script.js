// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll state
const nav = document.getElementById('navbar');
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 16);
  document.getElementById('toTop').classList.toggle('show', window.scrollY > 400);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
document.getElementById('menuBtn').addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
const stored = localStorage.getItem('theme');
if (stored === 'dark') document.documentElement.classList.add('dark');
const updateThemeIcon = () => themeBtn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
updateThemeIcon();
themeBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  updateThemeIcon();
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Animated counters
const counters = document.querySelectorAll('.stat');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const end = +el.dataset.count;
    const t0 = performance.now();
    const dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    cio.unobserve(el);
  });
}, { threshold: 0.4 });
counters.forEach(c => cio.observe(c));

// Portfolio filter
document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip'); if (!btn) return;
  document.querySelectorAll('#filters .chip').forEach(c => c.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  document.querySelectorAll('#gallery .gallery__item').forEach(item => {
    item.classList.toggle('is-hidden', f !== 'all' && item.dataset.cat !== f);
  });
});

// Toast helper
function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2800);
}

// Form submissions
document.getElementById('quoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  toast('Thanks! We\'ll be in touch within 24 hours.');
  e.target.reset();
});
document.getElementById('newsletter').addEventListener('submit', (e) => {
  e.preventDefault();
  toast('Subscribed — welcome to the journal.');
  e.target.reset();
});

// Back to top
document.getElementById('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
