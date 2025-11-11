// زر الوضع الليلي / النهاري
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// زر تبديل اللغة
const langToggle = document.getElementById('langToggle');
langToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const newLang = html.lang === 'ar' ? 'en' : 'ar';
  html.lang = newLang;
  html.dir = newLang === 'ar' ? 'rtl' : 'ltr';

  const name = document.querySelector('.name');
  const about = document.querySelector('.about');
  const footer = document.querySelector('footer');

  name.textContent = newLang === 'ar' ? name.dataset.ar : name.dataset.en;
  about.textContent = newLang === 'ar' ? about.dataset.ar : about.dataset.en;
  footer.textContent = newLang === 'ar'
    ? "إعداد : سياف البدارين"
    : "Created by: Sayaf Badarin";
});