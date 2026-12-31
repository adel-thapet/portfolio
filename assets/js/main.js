/* ================= 1. MOBILE NAVIGATION MENU ================= */
const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.header nav');

// Toggle mobile menu open/close
menuButton.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when clicking any navigation link
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Close mobile menu when clicking outside the navbar
document.addEventListener('click', (e) => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuButton) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

/* ================= 2. LANGUAGE SWITCHER (EN / AR) ================= */
const languageButton = document.getElementById('language');
let language = 'en';

languageButton.addEventListener('click', () => {
  // Toggle between 'en' and 'ar'
  language = language === 'en' ? 'ar' : 'en';
  
  // Update HTML lang attribute and RTL layout class
  document.documentElement.lang = language;
  document.body.classList.toggle('rtl', language === 'ar');
  
  // Update button label
  languageButton.textContent = language === 'en' ? 'عربي' : 'English';
  
  // Translate all elements with data-en and data-ar attributes
  document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
    el.textContent = el.dataset[language];
  });
});

/* ================= 3. THEME SWITCHER (DARK / LIGHT) ================= */
const themeButton = document.getElementById('theme');

themeButton.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  themeButton.textContent = isLight ? '☾' : '☼';
});
