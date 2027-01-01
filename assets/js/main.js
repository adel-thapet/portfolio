/* =========================================================
   1. التحكم في قائمة الموبايل (Mobile Menu Toggle)
========================================================= */
const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.header nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

// إغلاق القائمة تلقائياً عند الضغط على أي رابط
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

/* =========================================================
   2. التبديل بين اللغة العربية والإنجليزية والاتجاهات
========================================================= */
const languageButton = document.getElementById('language');
let language = 'en';

languageButton.addEventListener('click', () => {
  language = language === 'en' ? 'ar' : 'en';
  
  // تحديث خصائص الصفحة والاتجاه (RTL / LTR)
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', language === 'ar');
  
  // تغيير نص زر اللغة
  languageButton.textContent = language === 'en' ? 'عربي' : 'English';
  
  // ترجمة جميع العناصر التي تحتوي على data-en و data-ar
  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    el.textContent = el.dataset[language];
  });
});

/* =========================================================
   3. التبديل بين الوضع الليلي والنهاري (Theme Toggle)
========================================================= */
const themeButton = document.getElementById('theme');

themeButton.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  themeButton.textContent = isLight ? '☾' : '☼';
});
