/* ════════════════════════════════════════
   VASTRAA CLOTHING — main.js
════════════════════════════════════════ */

// ── Navbar scroll effect ──
const navbar   = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);
  scrollTopBtn.classList.toggle('visible', scrolled);

  // Active nav link highlighting
  const sections = ['hero','products','printing','why','serve','gallery','testimonials','contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 110) current = id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// ── Mobile menu ──
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

function openMobile()  {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scroll
  hamburger.setAttribute('aria-expanded', 'true');
}
function closeMobile() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  hamburger.setAttribute('aria-expanded', 'false');
}
function toggleMobile() {
  mobileMenu.classList.contains('open') ? closeMobile() : openMobile();
}

hamburger.addEventListener('click', toggleMobile);
hamburger.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMobile(); }
});

// Close mobile menu when tapping outside
document.addEventListener('click', e => {
  if (mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    closeMobile();
  }
});

// Close mobile menu on any nav link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMobile);
});

// ── Gallery filter ──
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.gallery-item').forEach(item => {
      const show = filter === 'all' || item.dataset.cat === filter;
      item.style.display = show ? '' : 'none';
    });
  });
});

// ── Quote form → WhatsApp ──
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    const name     = document.getElementById('name').value.trim();
    const phone    = document.getElementById('phone').value.trim();
    const product  = document.getElementById('product').value;
    const quantity = document.getElementById('quantity').value;

    if (!name || !phone || !product || !quantity) {
      // Mobile-friendly validation — highlight empty fields
      [['name', name], ['phone', phone], ['product', product], ['quantity', quantity]].forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (!val) {
          el.style.borderColor = '#E53935';
          el.addEventListener('input', () => el.style.borderColor = '', { once: true });
        }
      });
      document.getElementById('name').focus();
      return;
    }

    const printing = document.getElementById('printing').value || 'Not sure yet';
    const deadline = document.getElementById('deadline').value || 'Flexible';
    const message  = document.getElementById('message').value || 'N/A';

    const waText = encodeURIComponent(
      `Hi Vastraa! 👋 I'd like to get a quote.\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Product:* ${product}\n` +
      `*Quantity:* ${quantity}\n` +
      `*Printing:* ${printing}\n` +
      `*Deadline:* ${deadline}\n` +
      `*Details:* ${message}`
    );

    window.open(`https://wa.me/91XXXXXXXXXX?text=${waText}`, '_blank');
  });
}

// ── Counter animation on scroll ──
function animateCounter(el, target, suffix = '') {
  const duration = 1400;
  let startTime = null;
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el  = entry.target;
      const raw = el.dataset.count;
      if (raw) animateCounter(el, parseInt(raw), el.dataset.suffix || '');
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stat-num').forEach((el, i) => {
  const vals     = [500, 7, 48, null];
  const suffixes = ['+', '+', 'hr', ''];
  if (vals[i] !== null) {
    el.dataset.count  = vals[i];
    el.dataset.suffix = suffixes[i];
    statsObserver.observe(el);
  }
});

// ── Fade-in cards on scroll ──
// Skip animation on low-power / prefers-reduced-motion devices
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.product-card, .print-card, .why-card, .serve-card, .testi-card').forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(18px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    fadeObserver.observe(el);
  });
}

// ── Smooth scroll for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH   = navbar ? navbar.offsetHeight : 70;
      const top    = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Swipe gesture: close mobile menu on swipe up ──
let touchStartY = 0;
mobileMenu.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
mobileMenu.addEventListener('touchend',   e => {
  const delta = touchStartY - e.changedTouches[0].clientY;
  if (delta > 50) closeMobile(); // swiped up → close
}, { passive: true });
