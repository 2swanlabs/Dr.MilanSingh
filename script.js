// Loader — staggered reveal, hides once the sequence has played out
const loader = document.getElementById('loader');
if (loader) {
  const totalDelay = 2200; // covers clinic name -> doctor -> line -> location + a short hold
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), totalDelay);
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('is-open'));
  mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mainNav.classList.remove('is-open'));
  });
}

// Scroll reveal
const revealTargets = document.querySelectorAll('.service-card, .gallery-item, .contact-card, .about-media, .about-copy');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity .7s cubic-bezier(.22,.8,.32,1), transform .7s cubic-bezier(.22,.8,.32,1)';
  io.observe(el);
});
