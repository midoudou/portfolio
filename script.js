// Theme: dark by default, remembers the visitor's choice
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-toggle');

function applyTheme(theme) {
    if (theme === 'light') {
        root.setAttribute('data-theme', 'light');
        themeBtn.textContent = '🌙';
    } else {
        root.removeAttribute('data-theme');
        themeBtn.textContent = '☀️';
    }
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
applyTheme(saved || (prefersLight ? 'light' : 'dark'));

themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
});

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

function closeMenu() {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
    const opened = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('open', opened);
    menuToggle.setAttribute('aria-expanded', String(opened));
});

navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});

// Highlight the current section in the nav
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-menu a');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(a => {
                    a.style.color = a.getAttribute('href') === '#' + entry.target.id ? 'var(--accent)' : '';
                });
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => observer.observe(s));
}
