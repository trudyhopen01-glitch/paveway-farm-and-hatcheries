/* ════════════════════════════════════════
   PAVEWAY FARM & HATCHERIES — main.js
   ════════════════════════════════════════ */

/* ── PAGE NAVIGATION ── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(initReveal, 80);
}

/* ── HAMBURGER MENU ── */
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
}

/* Close menu when clicking outside */
document.addEventListener('click', function (e) {
  const nav = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
    nav.classList.remove('open');
  }
});

/* ── NAVBAR SCROLL SHADOW ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
});

/* ── NEXT HATCH DATE ──
   Rolls every 21 days from REF_DATE.
   Update REF_DATE to your most recent actual hatch date. */
function getNextHatchDate() {
  const now = new Date();
  const REF_DATE = new Date('2025-01-07');
  const MS_PER_CYCLE = 21 * 24 * 60 * 60 * 1000;
  const cyclesPassed = Math.ceil((now - REF_DATE) / MS_PER_CYCLE);
  const nextHatch = new Date(REF_DATE.getTime() + cyclesPassed * MS_PER_CYCLE);
  return nextHatch.toLocaleDateString('en-UG', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });
}

const hatchDateEl = document.getElementById('nextHatchDate');
if (hatchDateEl) hatchDateEl.textContent = getNextHatchDate();

/* ── SCROLL REVEAL ── */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}

initReveal();
setTimeout(initReveal, 100);