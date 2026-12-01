/* Minimal progressive enhancement. The site functions without JavaScript. */
document.documentElement.classList.add('js');
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');
const navigation = document.getElementById('main-navigation');
const updateHeader = () => header && header.classList.toggle('is-scrolled', window.scrollY > 15);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
if (toggle && navigation) {
  toggle.addEventListener('click', () => {
    const opened = navigation.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      navigation.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.focus();
    }
  });
}
// Scroll reveal; respects reduced motion, ensures content remains visible if observer unavailable.
const revealItems = document.querySelectorAll('[data-reveal]');
if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealItems.forEach(el => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
  }, { threshold: .07, rootMargin: '0px 0px 30px 0px' });
  revealItems.forEach(el => observer.observe(el));
}
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
// Trailer only connects to YouTube after a visitor explicitly clicks play.
const trailer = document.getElementById('trailer');
if (trailer) {
  const trigger = trailer.querySelector('button.video-play');
  if (trigger) trigger.addEventListener('click', () => {
    const src = trailer.getAttribute('data-video-url');
    if (!src || !src.startsWith('https://www.youtube-nocookie.com/embed/')) return;
    const iframe = document.createElement('iframe');
    iframe.src = src + '&autoplay=1';
    iframe.title = 'Almost Home — announcement trailer';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    trailer.replaceChildren(iframe);
  });
}
