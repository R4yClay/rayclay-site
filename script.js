/**
 * КОНФИГУРАЦИЯ САЙТА RAYCLAY STUDIO
 */
const SITE_CONFIG = {
  brandName: 'RayClay Studio',
  telegramUsername: 'ray_clayb',
  phoneDisplay: '+7 (911) 744-84-94',
  phoneHref: '+79117448494',
  legalNote: 'Санкт-Петербург и Ленинградская область • Работаем официально по договору и чеку',
  telegramBotToken: '',
  telegramChatId: ''
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Контакты
  const brandEl = document.getElementById('js-brand-name');
  const footerBrandEl = document.getElementById('js-footer-brand');
  const footerLegalEl = document.getElementById('js-footer-legal');
  const tgDirectEl = document.getElementById('js-tg-direct');
  const tgHandleEl = document.getElementById('js-tg-handle');
  const phoneDirectEl = document.getElementById('js-phone-direct');
  const phoneDisplayEl = document.getElementById('js-phone-display');

  if (brandEl) brandEl.textContent = SITE_CONFIG.brandName;
  if (footerBrandEl) footerBrandEl.textContent = SITE_CONFIG.brandName;
  if (footerLegalEl) footerLegalEl.textContent = SITE_CONFIG.legalNote;
  if (tgDirectEl) tgDirectEl.href = `https://t.me/${SITE_CONFIG.telegramUsername}`;
  if (tgHandleEl) tgHandleEl.textContent = `@${SITE_CONFIG.telegramUsername}`;
  if (phoneDirectEl) phoneDirectEl.href = `tel:${SITE_CONFIG.phoneHref}`;
  if (phoneDisplayEl) phoneDisplayEl.textContent = SITE_CONFIG.phoneDisplay;

  // 2. Мобильное меню
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.hasAttribute('hidden');
      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        burgerBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Масштабирование и ленивая подгрузка живых превью проектов
  function scaleAllPreviews() {
    document.querySelectorAll('.browser-viewport').forEach((vp) => {
      const iframe = vp.querySelector('iframe');
      if (iframe && vp.clientWidth > 0) {
        const scale = vp.clientWidth / 1200;
        iframe.style.height = `${Math.max(788, Math.ceil(vp.clientHeight / scale))}px`;
        iframe.style.transform = `scale(${scale})`;
      }
    });
  }

  function hydrateIframe(iframe) {
    if (iframe && !iframe.getAttribute('src') && iframe.dataset.src) {
      iframe.setAttribute('src', iframe.dataset.src);
    }
  }

  // Ленивая подгрузка карточек витрины при прокрутке
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const iframe = entry.target.querySelector('iframe[data-src]');
            hydrateIframe(iframe);
            scaleAllPreviews();
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '350px 0px' }
    );
    document.querySelectorAll('#vitrineGrid .vitrine-card').forEach((card) => io.observe(card));
  } else {
    document.querySelectorAll('iframe[data-src]').forEach(hydrateIframe);
  }

  scaleAllPreviews();
  window.addEventListener('resize', scaleAllPreviews);

  // 4. Табы витрины в Hero (PetCare + Стройка + Авто + Клиника)
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-hero-tab');
      heroTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      document.querySelectorAll('.showcase-pane').forEach((pane) => {
        const active = pane.id === `hero-pane-${target}`;
        pane.classList.toggle('active', active);
        if (active) {
          hydrateIframe(pane.querySelector('iframe[data-src]'));
        }
      });
      scaleAllPreviews();
    });
  });

  // Фоновая предзагрузка 3 вкладок первого экрана, чтобы переключение было мгновенным без мигания
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.querySelectorAll('.hero-showcase iframe[data-src]').forEach(hydrateIframe);
      scaleAllPreviews();
    }, 500);
  });

  // 5. Переключатель экранов PetCare
  const petBtns = document.querySelectorAll('[data-pet-img]');
  const petImg = document.getElementById('petcareImg');
  const petStage = document.getElementById('petcareStage');
  petBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      petBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const mode = btn.getAttribute('data-pet-mode');
      if (petStage) {
        petStage.classList.toggle('is-phone', mode === 'phone');
        petStage.scrollTop = 0;
      }
      if (petImg) {
        petImg.src = btn.getAttribute('data-pet-img');
      }
    });
  });

  // 6. Фильтр 12 проектов на витрине
  const caseFilterBtns = document.querySelectorAll('[data-case-filter]');
  const caseItems = document.querySelectorAll('[data-case-item]');

  caseFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      caseFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const filter = btn.getAttribute('data-case-filter');
      caseItems.forEach((item) => {
        const group = item.getAttribute('data-case-item');
        const show = filter === 'all' || filter === group;
        item.hidden = !show;
        if (show) {
          hydrateIframe(item.querySelector('iframe[data-src]'));
        }
      });
      requestAnimationFrame(scaleAllPreviews);
    });
  });

  // 7. Калькулятор стоимости и сроков
  const calcTypeBtns = document.querySelectorAll('#calcTypeGroup .calc-opt');
  const calcAddonChecks = document.querySelectorAll('#calcAddonsGroup input[type="checkbox"]');
  const calcTotalPrice = document.getElementById('calcTotalPrice');
  const calcTotalDays = document.getElementById('calcTotalDays');
  const calcAgencyPrice = document.getElementById('calcAgencyPrice');
  const calcApplyBtn = document.getElementById('calcApplyBtn');
  const clientTaskInput = document.getElementById('clientTask');

  function getCalcState() {
    const activeType = document.querySelector('#calcTypeGroup .calc-opt.active');
    let price = Number(activeType?.getAttribute('data-price') || 25000);
    let days = Number(activeType?.getAttribute('data-days') || 5);
    const typeName = activeType?.getAttribute('data-name') || 'Сайт';
    const addons = [];

    calcAddonChecks.forEach((chk) => {
      if (chk.checked) {
        price += Number(chk.value || 0);
        days += Number(chk.getAttribute('data-days') || 0);
        addons.push(chk.getAttribute('data-name'));
      }
    });

    return { price, days, typeName, addons };
  }

  function updateCalculatorUI() {
    const { price, days } = getCalcState();
    const agency = Math.round((price * 1.75) / 1000) * 1000;
    if (calcTotalPrice) calcTotalPrice.textContent = `${price.toLocaleString('ru-RU')} ₽`;
    if (calcTotalDays) calcTotalDays.textContent = `~${days} дн.`;
    if (calcAgencyPrice) calcAgencyPrice.textContent = `~${agency.toLocaleString('ru-RU')} ₽`;
  }

  calcTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      calcTypeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      updateCalculatorUI();
    });
  });
  calcAddonChecks.forEach((chk) => chk.addEventListener('change', updateCalculatorUI));
  updateCalculatorUI();

  if (calcApplyBtn) {
    calcApplyBtn.addEventListener('click', () => {
      const { price, days, typeName, addons } = getCalcState();
      const addonsText = addons.length ? ` + опции: ${addons.join(', ')}` : '';
      if (clientTaskInput) {
        clientTaskInput.value = `Прикинули в калькуляторе: ${typeName}${addonsText}. Ориентир: ~${price.toLocaleString('ru-RU')} ₽ (${days} дн.). Хотим посмотреть набросок!`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('clientName')?.focus();
    });
  }

  // Автозаполнение задачи при клике на карточки проектов и тарифов
  document.querySelectorAll('[data-prefill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (clientTaskInput) {
        clientTaskInput.value = btn.getAttribute('data-prefill');
      }
    });
  });

  // 8. Форма заявки
  const leadForm = document.getElementById('leadForm');
  const formStatus = document.getElementById('formStatus');

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value.trim();
      const contact = document.getElementById('clientContact')?.value.trim();
      const task = document.getElementById('clientTask')?.value.trim() || 'Обсудить проект и посмотреть набросок';

      const messageText = [
        '🚀 Новая заявка с сайта RayClay Studio:',
        `👤 Имя: ${name}`,
        `📱 Контакт: ${contact}`,
        `📋 Задача: ${task}`
      ].join('\n');

      if (SITE_CONFIG.telegramBotToken && SITE_CONFIG.telegramChatId) {
        try {
          await fetch(`https://api.telegram.org/bot${SITE_CONFIG.telegramBotToken}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: SITE_CONFIG.telegramChatId,
              text: messageText
            })
          });
          if (formStatus) {
            formStatus.hidden = false;
            formStatus.innerHTML = '✅ <strong>Заявка ушла команде!</strong> Менеджер свяжется с вами в ближайшие 15 минут.';
          }
          leadForm.reset();
          return;
        } catch (err) {
          // Фолбэк на открытие Telegram
        }
      }

      const encoded = encodeURIComponent(`Здравствуйте! Меня зовут ${name} (${contact}). ${task}`);
      const tgUrl = `https://t.me/${SITE_CONFIG.telegramUsername}?text=${encoded}`;

      try {
        await navigator.clipboard.writeText(messageText);
      } catch (_) {}

      if (formStatus) {
        formStatus.hidden = false;
        formStatus.innerHTML = `✅ <strong>Текст обращения скопирован!</strong> Сейчас откроется Telegram — или нажмите <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#34d399;">перейти в чат с менеджером ↗</a>.`;
      }
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 9. Cookie-баннер и модальное окно Политики 152-ФЗ
  const cookieBanner = document.getElementById('cookieBanner');
  const acceptCookieBtn = document.getElementById('acceptCookieBtn');
  if (cookieBanner && !localStorage.getItem('cookie_accepted_152fz')) {
    cookieBanner.hidden = false;
  }
  if (acceptCookieBtn && cookieBanner) {
    acceptCookieBtn.addEventListener('click', () => {
      localStorage.setItem('cookie_accepted_152fz', '1');
      cookieBanner.hidden = true;
    });
  }

  const privacyModal = document.getElementById('privacyModal');
  const openPrivacyBtns = [
    document.getElementById('openPrivacyBtn'),
    document.getElementById('openPrivacyFooterBtn')
  ];
  const closePrivacyBtn = document.getElementById('closePrivacyBtn');

  openPrivacyBtns.forEach((btn) => {
    btn?.addEventListener('click', () => {
      if (privacyModal) privacyModal.hidden = false;
    });
  });
  closePrivacyBtn?.addEventListener('click', () => {
    if (privacyModal) privacyModal.hidden = true;
  });
  privacyModal?.addEventListener('click', (e) => {
    if (e.target === privacyModal) privacyModal.hidden = true;
  });

  // 10. Подсветка активного раздела (Scroll-Spy) и кнопка «Наверх»
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navSections = ['top', 'cases', 'services', 'calculator', 'process', 'faq', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const desktopNavLinks = document.querySelectorAll('.main-nav a');
  const dockLinks = document.querySelectorAll('.mobile-dock .dock-link');

  function setActiveNav(activeId) {
    desktopNavLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
    dockLinks.forEach((a) => {
      const target = a.getAttribute('data-dock-target');
      a.classList.toggle('active', target === activeId);
    });
  }

  function onScrollUpdate() {
    if (scrollTopBtn) {
      scrollTopBtn.hidden = window.scrollY < 450;
    }
    const scrollPos = window.scrollY + 140;
    let currentId = 'top';
    for (const sec of navSections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
      currentId = 'contact';
    }
    setActiveNav(currentId);
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
