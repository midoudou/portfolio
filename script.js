// Smooth scroll for nav links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 60,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Theme toggle
const themeToggleBtn = document.querySelector('.theme-toggle');
const root = document.documentElement;
let darkMode = false;
themeToggleBtn.onclick = function() {
    darkMode = !darkMode;
    if (darkMode) {
        root.style.setProperty('--white', '#171717');
        root.style.setProperty('--black', '#fff');
        root.style.setProperty('--primary-teal', '#263738');
        root.style.setProperty('--soft-cream', '#323232');
        themeToggleBtn.textContent = '☀️';
    } else {
        root.style.setProperty('--white', '#fff');
        root.style.setProperty('--black', '#171717');
        root.style.setProperty('--primary-teal', '#729e9d');
        root.style.setProperty('--soft-cream', '#e2c6bb');
        themeToggleBtn.textContent = '🌙';
    }
};

// Responsive mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const opened = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', opened);
    menuToggle.classList.toggle('open', opened);
    if (opened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });
  // Close menu when a link is clicked (on mobile)
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });
  // Close nav if you tap outside it
  window.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    }
  });
}