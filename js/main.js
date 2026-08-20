/* ==========================================================================
   HAYAT TRAVEL AGENCY — MAIN CORE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initHeader();
  initTheme();
  initLanguage();
  initCurrency();
  initCounters();
  initCountdown();
  initFAQ();
  initWhatsApp();
  initToastContainer();
});

/* 1. LOADING SCREEN */
function initLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 600);
  }
}

/* 2. HEADER & STICKY NAVBAR */
function initHeader() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Mobile Dropdown Click Handler
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const parent = toggle.closest('.nav-item-dropdown');
          if (parent) {
            parent.classList.toggle('mobile-open');
          }
        }
      });
    });

    // Close menu when non-dropdown links are clicked
    document.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-menu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
      });
    });
  }
}

/* 3. DARK MODE TOGGLE */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const currentTheme = localStorage.getItem('hta_theme') || 'light';

  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('hta_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'info');
    });
  }
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  }
}

/* 4. LANGUAGE SWITCHER (EN / UR WITH RTL) */
function initLanguage() {
  const langSelect = document.getElementById('lang-select');
  const currentLang = localStorage.getItem('hta_lang') || 'en';

  setLanguage(currentLang);

  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener('change', (e) => {
      const selected = e.target.value;
      localStorage.setItem('hta_lang', selected);
      setLanguage(selected);
      showToast(selected === 'ur' ? 'زبان اردو میں تبدیل ہو گئی ہے' : 'Language switched to English', 'success');
    });
  }
}

function setLanguage(lang) {
  document.documentElement.setAttribute('lang', lang);
  if (lang === 'ur') {
    document.documentElement.setAttribute('dir', 'rtl');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
  }

  const dict = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
}

/* 5. CURRENCY SWITCHER */
function initCurrency() {
  const currencySelect = document.getElementById('currency-select');
  const currentCurr = localStorage.getItem('hta_currency') || 'PKR';

  if (currencySelect) {
    currencySelect.value = currentCurr;
    currencySelect.addEventListener('change', (e) => {
      const selected = e.target.value;
      localStorage.setItem('hta_currency', selected);
      updateDisplayedPrices(selected);
      showToast(`Currency changed to ${selected}`, 'info');
    });
  }
  updateDisplayedPrices(currentCurr);
}

function updateDisplayedPrices(currencyCode) {
  const currObj = currencyRates[currencyCode] || currencyRates.PKR;
  document.querySelectorAll('[data-price-pkr]').forEach(el => {
    const basePkr = parseFloat(el.getAttribute('data-price-pkr'));
    if (!isNaN(basePkr)) {
      const converted = Math.round(basePkr * currObj.rate);
      el.textContent = `${currObj.symbol}${converted.toLocaleString()}`;
    }
  });
}

/* 6. ANIMATED COUNTERS FOR ABOUT SECTION */
function initCounters() {
  const counterEls = document.querySelectorAll('.stat-number[data-target]');
  if (counterEls.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        const suffix = entry.target.getAttribute('data-suffix') || '';
        let count = 0;
        const speed = target / 50;

        const updateCount = () => {
          count += speed;
          if (count < target) {
            entry.target.textContent = Math.ceil(count).toLocaleString() + suffix;
            setTimeout(updateCount, 30);
          } else {
            entry.target.textContent = target.toLocaleString() + suffix;
          }
        };
        updateCount();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => observer.observe(el));
}

/* 7. SPECIAL OFFER COUNTDOWN TIMER */
function initCountdown() {
  const daysEl = document.getElementById('count-days');
  const hoursEl = document.getElementById('count-hours');
  const minsEl = document.getElementById('count-mins');
  const secsEl = document.getElementById('count-secs');

  if (!daysEl) return;

  // Set target 14 days from now
  let targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 14);

  function updateTimer() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minsEl.textContent = mins.toString().padStart(2, '0');
    secsEl.textContent = secs.toString().padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* 8. FAQ ACCORDION */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

/* 9. FLOATING WHATSAPP BUTTON */
function initWhatsApp() {
  const waBtn = document.getElementById('whatsapp-btn');
  if (waBtn) {
    waBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = '923001234567';
      const msg = encodeURIComponent("Assalam o Alaikum, I want information about Hayat Travel Agency travel packages.");
      window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
    });
  }
}

/* 10. TOAST NOTIFICATION ENGINE */
function initToastContainer() {
  if (!document.getElementById('toast-container')) {
    const container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'error') icon = '<i class="fa-solid fa-circle-xmark"></i>';
  if (type === 'info') icon = '<i class="fa-solid fa-circle-info"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
