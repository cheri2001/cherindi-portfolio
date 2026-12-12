const root = document.documentElement;
const nav = document.querySelector('#nav-links');
const menuToggle = document.querySelector('#menu-toggle');
const themeToggle = document.querySelector('#theme-toggle');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.textContent = '☰';
}
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.innerHTML = theme === 'dark' ? '☼ <span>Light</span>' : '☾ <span>Dark</span>';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}
try {
  const stored = localStorage.getItem('ct-portfolio-theme');
  if (stored === 'dark' || stored === 'light') setTheme(stored);
} catch (_) { /* file:// can restrict storage; theme still works. */ }
themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('ct-portfolio-theme', next); } catch (_) {}
});

// Optional photo: site works with elegant initials until assets/profile-photo.jpg is added.
document.querySelectorAll('img.user-photo').forEach(img => {
  const reveal = () => {
    img.hidden = false;
    const fallback = img.parentElement.querySelector('.initials-fallback, .about-photo-fallback');
    if (fallback) fallback.style.display = 'none';
    const heroArt = img.closest('.hero-art');
    if (heroArt) heroArt.setAttribute('aria-label', 'Portrait of Cherindi Thennakoon');
  };
  if (img.complete && img.naturalWidth) reveal();
  else img.addEventListener('load', reveal, { once: true });
});

const links = document.querySelectorAll('.nav-link');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, {rootMargin:'-27% 0px -62% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

document.querySelector('#year').textContent = new Date().getFullYear();
