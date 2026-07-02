/* ==========================================================
   GLOBAL COMPUTER CARES — script.js
   ========================================================== */

/* ---- Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const l = document.getElementById('loader');
    if (l) l.classList.add('out');
  }, 1800);
});

/* ---- Nav: scroll solid + hamburger ---- */
const nav = document.getElementById('nav');
const ham = document.getElementById('ham');
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('nav-overlay');

window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('solid', window.scrollY > 40);
}, { passive: true });

function openDrawer() {
  ham && ham.classList.add('open');
  drawer && drawer.classList.add('open');
  overlay && overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  ham && ham.classList.remove('open');
  drawer && drawer.classList.remove('open');
  overlay && overlay.classList.remove('open');
  document.body.style.overflow = '';
}
ham && ham.addEventListener('click', () => drawer && drawer.classList.contains('open') ? closeDrawer() : openDrawer());
overlay && overlay.addEventListener('click', closeDrawer);
document.querySelectorAll('#drawer a').forEach(a => a.addEventListener('click', closeDrawer));

/* ---- Reveal on scroll ---- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ---- Counter animation ---- */
function animCount(el, target, suffix) {
  const dur = 2000; let start = null;
  function step(ts) {
    if (!start) start = ts;
    const prog = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - prog, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (prog < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      animCount(el, +el.dataset.target, el.dataset.suffix || '');
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => counterObs.observe(el));

/* ---- Service card shine effect ---- */
document.querySelectorAll('.service-card').forEach(card => {
  const shine = card.querySelector('.service-card-shine');
  card.addEventListener('mousemove', e => {
    if (!shine) return;
    const r = card.getBoundingClientRect();
    shine.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100) + '%');
    shine.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});

/* ---- Contact form ---- */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const orig = btn.textContent;
    btn.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig; btn.disabled = false;
      form.reset();
      showToast('✅  Message sent! We\'ll reach you shortly.');
    }, 1600);
  });
}

/* ---- Toast ---- */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('.toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3800);
}

/* ---- Rotating Google Reviews ----
   NOTE: Replace the entries below with the real reviews copied from your
   Google Business Profile (Google Maps -> your listing -> Reviews).
   Each review needs: name, role/location, stars (1-5), quote text, and
   2-letter initials for the avatar. The 3 cards below will cycle through
   this list automatically, 3 reviews at a time, every 3 seconds. */
const googleReviews = [
  { name: 'Rajesh Kumar', role: 'Business Owner, Palavakkam', stars: 5, initials: 'RK',
    quote: "My Dell laptop had a completely dead motherboard — two other shops said it was beyond repair. Global Computer Cares had it running perfectly within 48 hours. Absolute chip-level wizards." },
  { name: 'Sathya Priya', role: 'Architect, Sholinganallur', stars: 5, initials: 'SP',
    quote: "Data recovery after a catastrophic HDD failure. I thought five years of project files were gone forever. They recovered everything in two days. Fair price, honest team — I can't thank them enough." },
  { name: 'Muthu Vel', role: 'Operations Manager, OMR', stars: 5, initials: 'MV',
    quote: "Got our office fleet of 18 laptops on an AMC plan. Their response time is excellent and the technicians are professional. Single-window support for all our IT needs — highly recommended." },
  { name: 'Anand Tamil', role: 'Software Engineer, Perungudi', stars: 5, initials: 'AT',
    quote: "SSD upgrade and RAM boost done in under an hour. My five-year-old HP now boots faster than my colleague's new laptop. Best money I've spent on tech. Will come back for everything." },
  { name: 'Nithya K.', role: 'Freelance Designer, Adyar', stars: 4, initials: 'NK',
    quote: "Screen replacement for my Lenovo ThinkPad — original quality panel, perfectly aligned, done same day. The price was nearly half of what Lenovo's own service centre quoted. Very impressed." },
  { name: 'Ganesan S.', role: 'Parent, Besant Nagar', stars: 5, initials: 'GS',
    quote: "Bought a refurbished ASUS for my son's college. Runs perfectly, clean OS, good battery. The team was transparent about every detail and offered a warranty. Completely trustworthy business." }
];

const testiCards = document.querySelectorAll('.testi-card');
if (testiCards.length) {
  let offset = 0;
  function renderTestimonials() {
    testiCards.forEach((card, i) => {
      const review = googleReviews[(offset + i) % googleReviews.length];
      const starsEl = card.querySelector('.testi-stars');
      const quoteEl = card.querySelector('.testi-quote');
      const avatarEl = card.querySelector('.testi-avatar');
      const nameEl = card.querySelector('.testi-name');
      const roleEl = card.querySelector('.testi-role');
      starsEl.textContent = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);
      quoteEl.textContent = `"${review.quote}"`;
      avatarEl.textContent = review.initials;
      nameEl.textContent = review.name;
      roleEl.textContent = review.role;
    });
  }
  renderTestimonials();
  setInterval(() => {
    testiCards.forEach(card => card.classList.add('testi-fade', 'out'));
    setTimeout(() => {
      offset = (offset + testiCards.length) % googleReviews.length;
      renderTestimonials();
      testiCards.forEach(card => card.classList.remove('out'));
    }, 400);
  }, 3000);
}

/* ---- Smooth hash scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const tgt = document.querySelector(a.getAttribute('href'));
    if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior: 'smooth' }); }
  });
});
