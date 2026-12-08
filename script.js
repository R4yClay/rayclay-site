/**
 * БЫСТРАЯ НАСТРОЙКА САЙТА RAYCLAY STUDIO
 */
const SITE_CONFIG = {
  brandName: 'RayClay Studio',
  telegramUsername: 'Pb02_47', // ваш ник без @
  phoneDisplay: '+7 (911) 744-84-94',
  phoneHref: '+79117448494',
  legalNote: 'Санкт-Петербург и Ленинградская область • Работаем официально по договору и чеку',
  // Если подаёте сайт на строгую рекламную модерацию (Avito / Яндекс Директ), поставьте false,
  // чтобы скрыть прямую кнопку на вейп-бота (на сайте останется нейтральная демо-витрина).
  showLiveVapeBotButton: true,
  // Опционально: токен сервисного TG-бота и chat_id для тихой отправки заявок сразу в чат команды
  telegramBotToken: '',
  telegramChatId: ''
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Применяем конфиг контактов
  const brandEl = document.getElementById('js-brand-name');
  const footerBrandEl = document.getElementById('js-footer-brand');
  const footerLegalEl = document.getElementById('js-footer-legal');
  const tgDirectEl = document.getElementById('js-tg-direct');
  const tgHandleEl = document.getElementById('js-tg-handle');
  const phoneDirectEl = document.getElementById('js-phone-direct');
  const phoneDisplayEl = document.getElementById('js-phone-display');
  const liveBotLink = document.getElementById('liveBotLink');

  if (brandEl) brandEl.textContent = SITE_CONFIG.brandName;
  if (footerBrandEl) footerBrandEl.textContent = SITE_CONFIG.brandName;
  if (footerLegalEl) footerLegalEl.textContent = SITE_CONFIG.legalNote;
  if (tgDirectEl) tgDirectEl.href = `https://t.me/${SITE_CONFIG.telegramUsername}`;
  if (tgHandleEl) tgHandleEl.textContent = `@${SITE_CONFIG.telegramUsername}`;
  if (phoneDirectEl) phoneDirectEl.href = `tel:${SITE_CONFIG.phoneHref}`;
  if (phoneDisplayEl) phoneDisplayEl.textContent = SITE_CONFIG.phoneDisplay;
  if (liveBotLink && !SITE_CONFIG.showLiveVapeBotButton) {
    liveBotLink.hidden = true;
  }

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

  // 3. Табы витрины в Hero
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-hero-tab');
      heroTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      document.querySelectorAll('.showcase-pane').forEach((pane) => {
        pane.classList.toggle('active', pane.id === `hero-pane-${target}`);
      });
    });
  });

  // 4. Переключатель реальных скриншотов PetCare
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

  // 5. Интерактивный симулятор Telegram-магазина
  const SHOP_CATALOG = {
    hits: [
      { id: 'h1', name: 'Стартовый набор Urban Kit Pro', sub: 'В наличии • ТЦ у м. Девяткино', price: 2490 },
      { id: 'h2', name: 'Сменный комплект Mesh 0.6Ω (2 шт.)', sub: 'Часто берут повторно', price: 690 },
      { id: 'h3', name: 'Ягодный микс Северный Лес • 30 мл', sub: 'Оценка покупателей 4.9 ★', price: 590 }
    ],
    new: [
      { id: 'n1', name: 'Компакт-устройство AirMini Type-C', sub: 'Свежий привоз • Быстрая зарядка', price: 1990 },
      { id: 'n2', name: 'Цитрус-Манго • Лимитированная линейка', sub: 'Осталось 4 шт. на витрине', price: 650 },
      { id: 'n3', name: 'Чехол-ремешок Silicone Guard', sub: 'Аксессуар', price: 350 }
    ],
    sets: [
      { id: 's1', name: 'Набор «Всё сразу» (-15%)', sub: 'Устройство + 2 расходника', price: 2990 },
      { id: 's2', name: 'Подарочный сертификат магазина', sub: 'Электронный код в Telegram', price: 2000 }
    ]
  };

  let cartTotal = 0;
  let cartItems = 0;
  const simItemsList = document.getElementById('simItemsList');
  const simCartCount = document.getElementById('simCartCount');
  const simToast = document.getElementById('simToast');
  const simOrderBtn = document.getElementById('simOrderBtn');

  function renderSimCategory(catKey) {
    if (!simItemsList) return;
    const items = SHOP_CATALOG[catKey] || SHOP_CATALOG.hits;
    simItemsList.innerHTML = items
      .map(
        (item) => `
        <div class="sim-item">
          <div>
            <div class="sim-item-title">${item.name}</div>
            <div class="sim-item-sub">${item.sub}</div>
          </div>
          <button type="button" class="sim-add-btn" data-add-price="${item.price}">
            + ${item.price.toLocaleString('ru-RU')} ₽
          </button>
        </div>
      `
      )
      .join('');

    simItemsList.querySelectorAll('[data-add-price]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const price = Number(btn.getAttribute('data-add-price') || 0);
        cartTotal += price;
        cartItems += 1;
        if (simCartCount) {
          simCartCount.textContent = `Корзина: ${cartTotal.toLocaleString('ru-RU')} ₽ (${cartItems})`;
        }
        if (simToast) simToast.hidden = true;
      });
    });
  }

  document.querySelectorAll('[data-sim-cat]').forEach((catBtn) => {
    catBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-sim-cat]').forEach((b) => b.classList.toggle('active', b === catBtn));
      renderSimCategory(catBtn.getAttribute('data-sim-cat'));
    });
  });
  renderSimCategory('hits');

  if (simOrderBtn && simToast) {
    simOrderBtn.addEventListener('click', () => {
      const sum = cartTotal > 0 ? `${cartTotal.toLocaleString('ru-RU')} ₽ (${cartItems} поз.)` : '2 490 ₽ (пример заказа)';
      simToast.hidden = false;
      simToast.innerHTML = `✅ <strong>Готово!</strong> Покупатель откладывает товар на <strong>${sum}</strong>, а продавцу на кассу сразу падает карточка брони с телефоном клиента.`;
      cartTotal = 0;
      cartItems = 0;
      if (simCartCount) simCartCount.textContent = 'Корзина: 0 ₽';
    });
  }

  // 6. Интерактивное демо сервиса разбора договоров
  const DOC_CLAUSES = {
    rent: {
      badge: 'Высокий риск • Договор аренды, п. 5.3',
      quote: '«При досрочном расторжении Договора по инициативе Арендатора обеспечительный платёж в размере 100% удерживается Арендодателем в качестве штрафа вне зависимости от срока предупреждения».',
      explain: 'Даже если вы предупредите собственника за два месяца и сдадите помещение в идеале, залог вам не вернут.',
      missing: '⚠️ Чего не хватает в тексте: не прописан срок, в который собственник обязан вернуть залог после подписания акта возврата.',
      question: '«Предлагаем вернуть обеспечительный платёж в течение 5 рабочих дней при уведомлении о выезде за 30 календарных дней».'
    },
    contractor: {
      badge: 'Высокий риск • Договор подряда, п. 4.7',
      quote: '«Оплата выполненных Работ производится Заказчиком в течение 10 рабочих дней после подписания Итогового акта при условии получения финансирования от Генерального заказчика».',
      explain: 'Ваши деньги зависят от чужих расчётов: если генподрядчик тянет с оплатой, вам могут месяцами не платить на законных основаниях.',
      missing: '⚠️ Чего не хватает в тексте: нет условия о том, что работы считаются принятыми, если Заказчик не прислал замечания за 5 рабочих дней.',
      question: '«Просим убрать привязку к Генеральному заказчику и зафиксировать срок мотивированного отказа от приёмки — 5 рабочих дней».'
    },
    supply: {
      badge: 'Невыгодное условие • Договор поставки, п. 7.2',
      quote: '«За нарушение сроков поставки Поставщик уплачивает неустойку 0,5% от общей суммы Договора за каждый день просрочки без ограничения максимального размера».',
      explain: 'Пени считаются от суммы всего годового контракта, а не от задержанной партии, и не имеют верхнего потолка (182% годовых).',
      missing: '⚠️ Перекос условий: встречная ответственность Покупателя за задержку оплаты ограничена всего 0,01% в день.',
      question: '«Предлагаем начислять неустойку только на стоимость недопоставленной партии и ограничить её потолком 5%».'
    }
  };

  const aiSimOutput = document.getElementById('aiSimOutput');
  function renderDocClause(key) {
    if (!aiSimOutput) return;
    const item = DOC_CLAUSES[key] || DOC_CLAUSES.rent;
    aiSimOutput.innerHTML = `
      <div>
        <span class="risk-badge risk-high">${item.badge}</span>
        <p class="ai-quote">${item.quote}</p>
      </div>
      <div class="ai-explain"><strong>На человеческом языке:</strong> ${item.explain}</div>
      <div class="ai-missing-box">${item.missing}</div>
      <div class="ai-question">💬 <strong>Что написать второй стороне:</strong> ${item.question}</div>
    `;
  }

  document.querySelectorAll('[data-clause]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-clause]').forEach((b) => b.classList.toggle('active', b === btn));
      renderDocClause(btn.getAttribute('data-clause'));
    });
  });
  renderDocClause('rent');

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

  // Автозаполнение задачи при клике на кнопки в кейсах и тарифах
  document.querySelectorAll('[data-prefill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (clientTaskInput) {
        clientTaskInput.value = btn.getAttribute('data-prefill');
      }
    });
  });

  // 7.1. Масштабирование живых превью демо-сайтов на витрине + фильтр работ
  const viewports = document.querySelectorAll('.browser-viewport');
  function scaleVitrinePreviews() {
    viewports.forEach((vp) => {
      const iframe = vp.querySelector('iframe');
      if (iframe && vp.clientWidth > 0) {
        const scale = vp.clientWidth / 1200;
        iframe.style.transform = `scale(${scale})`;
      }
    });
  }
  scaleVitrinePreviews();
  window.addEventListener('resize', scaleVitrinePreviews);

  const caseFilterBtns = document.querySelectorAll('[data-case-filter]');
  const vitrineGrid = document.getElementById('vitrineGrid');
  const caseCards = document.querySelectorAll('.cases-stack .case-card');

  caseFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      caseFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const filter = btn.getAttribute('data-case-filter');

      if (vitrineGrid) {
        vitrineGrid.hidden = !(filter === 'all' || filter === 'sites');
      }
      caseCards.forEach((card) => {
        const group = card.getAttribute('data-case-group');
        card.hidden = !(filter === 'all' || filter === group);
      });
      scaleVitrinePreviews();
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
});
