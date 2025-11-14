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
const themeToggleBtn = document.createElement('button');
themeToggleBtn.textContent = '🌙';
themeToggleBtn.className = 'theme-toggle';
themeToggleBtn.title = 'Toggle Light/Dark Theme';

document.querySelector('.header').appendChild(themeToggleBtn);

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
