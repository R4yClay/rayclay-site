/**
 * КОНФИГУРАЦИЯ САЙТА RAYCLAY STUDIO
 */
const SITE_CONFIG = {
  brandName: 'RayClay Studio',
  telegramUsername: 'ray_clayb',
  phoneDisplay: '+7 (911) 744-84-94',
  phoneHref: '+79117448494',
  legalNote: 'Санкт-Петербург и Ленобласть • Официальная работа по договору и чеку',
  telegramBotToken: '',
  telegramChatId: ''
};

/**
 * ВСЕ 12 ПРОЕКТОВ ВИТРИНЫ
 * Лёгкие авторские карточки без 11 одновременных iframe -> 60 FPS на любом смартфоне,
 * а по клику открывается полноэкранный живой просмотрщик со стрелками ← / →.
 */
const PROJECTS = [
  {
    id: 'nordhaus',
    group: 'sites',
    niche: 'Загородное строительство • ЛО',
    title: 'NordHaus — каркасные дома и бани',
    desc: 'Каталог проектов с фильтром по этажности и онлайн-калькулятор сметы по площади, комплектации и фундаменту.',
    domain: 'nordhaus-lo.ru',
    badge: 'Сайт + смета',
    url: 'demos/nordhaus/index.html',
    bg: 'linear-gradient(135deg, #1b3529 0%, #2d5341 100%)',
    darkMock: false,
    mockKicker: 'Всеволожский и Выборгский р-н',
    mockTitle: 'Проект «Выборг-118» • расчёт сметы за 1 мин',
    pills: ['96–180 м²', 'Смета онлайн', 'Ипотека']
  },
  {
    id: 'box47',
    group: 'sites',
    niche: 'Автосервис и детейлинг • СПб',
    title: 'БОКС 47 — ремонт авто и детейлинг',
    desc: 'Запись на свободный слот времени без ожидания на линии и автоматический пересчёт прайса под тип кузова.',
    domain: 'box47-service.ru',
    badge: 'Сайт + запись',
    url: 'demos/box47/index.html',
    bg: 'linear-gradient(135deg, #121318 0%, #3a1c10 100%)',
    darkMock: true,
    mockKicker: 'Бокс №2 свободен в 16:00',
    mockTitle: 'Пересчёт ТО и полировки по кузову авто',
    pills: ['Седан', 'Кроссовер', 'Внедорожник']
  },
  {
    id: 'dent',
    group: 'sites',
    niche: 'Частная медицина • СПб',
    title: 'Северная Улыбка — стоматология',
    desc: 'Карточки врачей с расписанием свободных окошек, прозрачный прайс и готовая версия для слабовидящих по ГОСТ.',
    domain: 'sever-smile.spb.ru',
    badge: 'Медсайт ГОСТ',
    url: 'demos/dent/index.html',
    bg: 'linear-gradient(135deg, #0369a1 0%, #0d9488 100%)',
    darkMock: false,
    mockKicker: 'Лицензия Л041 • м. Пр. Просвещения',
    mockTitle: 'Выбор врача и свободного окна приёма',
    pills: ['Слоты врачей', 'Прайс-лист', 'Режим ГОСТ']
  },
  {
    id: 'skladpro',
    group: 'apps',
    niche: 'Внутренняя система • Опт и селлеры',
    title: 'СкладПро — CRM заказов и остатков',
    desc: 'Рабочее место руководителя и кладовщика: живой поиск по накладным, смена статусов сборки и контроль дефицита.',
    domain: 'app.skladpro.ru',
    badge: 'Веб-сервис / CRM',
    url: 'demos/skladpro/index.html',
    bg: 'linear-gradient(135deg, #0f172a 0%, #312e81 100%)',
    darkMock: true,
    mockKicker: 'Склад Парнас • 14 заказов в сборке',
    mockTitle: 'Выручка дня 284 600 ₽ • контроль остатков',
    pills: ['Накладные', 'Статусы в 1 клик', 'WB / Ozon']
  },
  {
    id: 'forma',
    group: 'sites',
    niche: 'Мебельное производство • СПб',
    title: 'ФОРМА — кухни на заказ от фабрики',
    desc: 'Интерактивная примерка цвета матовых фасадов прямо на эскизе гарнитура и расчёт стоимости по планировке.',
    domain: 'forma-mebel.spb.ru',
    badge: 'Конфигуратор',
    url: 'demos/forma-kitchen/index.html',
    bg: 'linear-gradient(135deg, #3c4b3f 0%, #6b6257 100%)',
    darkMock: false,
    mockKicker: 'Цех на Парнасе • 21 день',
    mockTitle: 'Визуальный подбор оттенка фасадов кухни',
    pills: ['Шалфей', 'Кашемир', 'Графит']
  },
  {
    id: 'kofetochka',
    group: 'apps',
    niche: 'Кофейни и пекарни • HoReCa',
    title: 'KofeТочка — предзаказ и штампы гостя',
    desc: 'Мобильное приложение и Mini App: заказ напитка по дороге от метро и цифровая карта «6-й кофе в подарок».',
    domain: 'm.kofetochka.app',
    badge: 'Мобильное App',
    url: 'demos/kofetochka/index.html',
    bg: 'linear-gradient(135deg, #271a12 0%, #9a4e08 100%)',
    darkMock: false,
    mockKicker: 'Готовность к приходу ~6 мин',
    mockTitle: 'Карта лояльности: 5 из 6 штампов собрано',
    pills: ['Предзаказ', 'Бонусная карта', 'Mini App']
  },
  {
    id: 'kedr',
    group: 'sites',
    niche: 'Загородный отдых и туризм • Карелия / ЛО',
    title: 'Кедр & Пар — глэмпинг на Ладоге',
    desc: 'Атмосферный сайт базы отдыха с расчётом проживания по типу домика, числу ночей и бронированием банного чана.',
    domain: 'kedr-par.ru',
    badge: 'Сайт + бронь',
    url: 'demos/kedr/index.html',
    bg: 'linear-gradient(135deg, #132019 0%, #5a4326 100%)',
    darkMock: true,
    mockKicker: 'Приозерский р-н • первая линия озера',
    mockTitle: 'A-Frame шале и сибирский чан на дровах',
    pills: ['Выбор шале', 'Расчёт суток', 'Бронь онлайн']
  },
  {
    id: 'barber',
    group: 'apps',
    niche: 'Барбершопы и бьюти-студии',
    title: 'BARBER CLUB — своя запись 24/7',
    desc: 'Брендированное мобильное приложение записи к мастерам без ежемесячной абонентской платы внешним агрегаторам.',
    domain: 'app.barberclub.ru',
    badge: 'Мобильное App',
    url: 'demos/barber-app/index.html',
    bg: 'linear-gradient(135deg, #111214 0%, #2f3e15 100%)',
    darkMock: true,
    mockKicker: 'Без комиссий агрегаторов',
    mockTitle: 'Выбор барбера, набора услуг и времени',
    pills: ['Рейтинг мастеров', 'Слоты 24/7', 'Напоминания']
  },
  {
    id: 'nevsky',
    group: 'sites',
    niche: 'Юристы и бухгалтерия • B2B',
    title: 'Невский Стандарт — учёт и арбитраж',
    desc: 'Деловой сайт юридического бюро с калькулятором бухгалтерского тарифа по штату и практикой выигранных дел.',
    domain: 'nevsky-standart.ru',
    badge: 'B2B-сайт',
    url: 'demos/nevsky-law/index.html',
    bg: 'linear-gradient(135deg, #0e1b2e 0%, #2c3e58 100%)',
    darkMock: false,
    mockKicker: 'Арбитраж СПб • страховка 15 млн ₽',
    mockTitle: 'Расчёт стоимости учёта ИП и ООО с НДС',
    pills: ['Калькулятор РКО', 'Кейсы суда', 'Аудит 1С']
  },
  {
    id: 'vkusdomoy',
    group: 'apps',
    niche: 'Рестораны и доставка еды',
    title: 'ВкусДомой — доставка без 30% комиссии',
    desc: 'Собственное мобильное приложение заказа пиццы и роллов с оплатой по СБП и шкалой до бесплатной доставки.',
    domain: 'app.vkusdomoy.ru',
    badge: 'Мобильное App',
    url: 'demos/vkusdomoy/index.html',
    bg: 'linear-gradient(135deg, #2b1310 0%, #991b1b 100%)',
    darkMock: false,
    mockKicker: 'Своя доставка за 32 мин',
    mockTitle: 'Корзина с прогрессом бесплатной доставки',
    pills: ['Оплата СБП', 'Рост чека +22%', 'Статус кухни']
  },
  {
    id: 'baltcargo',
    group: 'sites',
    niche: 'Грузоперевозки и спецтехника • РФ',
    title: 'БалтТрансКарго — логистика и фуры',
    desc: 'Корпоративный сайт перевозчика с экспресс-расчётом ставки рейса по тоннажу и проверкой статуса накладной.',
    domain: 'balttrans-cargo.ru',
    badge: 'Сайт + трекинг',
    url: 'demos/baltcargo/index.html',
    bg: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
    darkMock: false,
    mockKicker: 'Автопарк 38 машин • ЭДО и НДС',
    mockTitle: 'Калькулятор рейса и поиск груза BT-4092',
    pills: ['1.5т – 20т', 'Трекинг рейса', 'Спецтехника']
  },
  {
    id: 'petcare',
    group: 'apps',
    niche: 'Клиники, ветцентры и сервисы',
    title: 'PetCare — кабинет и Android / iOS App',
    desc: 'Полноценный веб-кабинет и мобильное приложение с календарём процедур, push-уведомлениями и 62 автотестами.',
    domain: 'petcare.app',
    badge: 'Web + APK + iOS',
    url: null, // прокрутка к подробному разбору ниже на этой же вкладке
    bg: 'linear-gradient(135deg, #0c3b2e 0%, #10b981 100%)',
    darkMock: false,
    mockKicker: 'FastAPI • React • Android APK • APNs',
    mockTitle: 'Карты клиентов, расписание и push 24/7',
    pills: ['Личный кабинет', 'Push без SMS', '62 автотеста']
  }
];

const SPOTLIGHT_ITEMS = [
  {
    title: 'PetCare — Веб-кабинет и приложение',
    meta: 'Веб-сервис + Android APK + iOS • от 55 000 ₽',
    desc: 'Единый кабинет клиента, календарь процедур, Android APK / iOS и фоновые push-напоминания.',
    img: 'assets/petcare/home-desktop.png',
    projectId: 'petcare'
  },
  {
    title: 'NordHaus — Загородные дома и бани ЛО',
    meta: 'Сайт застройщика + калькулятор • 6–8 дней • от 28 000 ₽',
    desc: 'Каталог проектов с фильтрами и живой калькулятор сметы строительства по площади и фундаменту.',
    project: PROJECTS[0],
    projectId: 'nordhaus'
  },
  {
    title: 'БОКС 47 — Автосервис и детейлинг',
    meta: 'Сайт автоцентра + запись в бокс • 5–7 дней • от 25 000 ₽',
    desc: 'Онлайн-запись на свободное время в бокс и автоматический пересчёт прайса по типу кузова автомобиля.',
    project: PROJECTS[1],
    projectId: 'box47'
  },
  {
    title: 'СкладПро — Внутренняя CRM и склад',
    meta: 'Веб-система заказов и остатков • 2–3 недели • от 55 000 ₽',
    desc: 'Панель управления заказами, смена статусов сборки в один клик и контроль остатков по складам.',
    project: PROJECTS[3],
    projectId: 'skladpro'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // 1. Подстановка контактов студии
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt('js-brand-name', SITE_CONFIG.brandName);
  setTxt('js-footer-brand', SITE_CONFIG.brandName);
  setTxt('js-footer-legal', SITE_CONFIG.legalNote);
  setTxt('js-tg-handle', `@${SITE_CONFIG.telegramUsername}`);
  setTxt('js-phone-display', SITE_CONFIG.phoneDisplay);

  const tgDirect = document.getElementById('js-tg-direct');
  const phoneDirect = document.getElementById('js-phone-direct');
  if (tgDirect) tgDirect.href = `https://t.me/${SITE_CONFIG.telegramUsername}`;
  if (phoneDirect) phoneDirect.href = `tel:${SITE_CONFIG.phoneHref}`;

  // =========================================================
  // 2. ГОРИЗОНТАЛЬНЫЙ ДВИЖОК ВКЛАДОК (ВЛЕВО / ВПРАВО + СВАЙП)
  // =========================================================
  const deckViewport = document.getElementById('deckViewport');
  const deckTrack = document.getElementById('deckTrack');
  const slides = Array.from(document.querySelectorAll('.deck-slide'));
  const totalTabs = slides.length;
  const TAB_NAMES = ['Студия', 'Работы', 'Цены', 'Смета', 'Связь'];
  const HASH_TO_TAB = {
    '#top': 0,
    '#studio': 0,
    '#cases': 1,
    '#services': 2,
    '#process': 2,
    '#faq': 2,
    '#calculator': 3,
    '#contact': 4
  };

  let activeTab = 0;

  function syncViewportHeight() {
    const currentSlide = slides[activeTab];
    if (deckViewport && currentSlide) {
      deckViewport.style.height = `${currentSlide.offsetHeight}px`;
    }
  }

  // Следим за изменением высоты активной вкладки (открытие FAQ, фильтрация карточек, ресайз)
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => syncViewportHeight());
    slides.forEach((sl) => ro.observe(sl));
  }
  window.addEventListener('resize', syncViewportHeight);
  window.addEventListener('load', syncViewportHeight);

  function goToTab(index, options = {}) {
    const target = ((index % totalTabs) + totalTabs) % totalTabs;
    activeTab = target;

    if (deckTrack) {
      deckTrack.style.transform = `translate3d(-${target * 20}%, 0, 0)`;
    }

    slides.forEach((sl, idx) => {
      sl.classList.toggle('is-active', idx === target);
    });

    // Верхние и нижние кнопки вкладок
    document.querySelectorAll('.tab-pill').forEach((btn) => {
      const isAct = Number(btn.dataset.goTab) === target;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    document.querySelectorAll('.mtab').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.goTab) === target);
    });

    // Индикатор прогресса и счётчик 01 / 05
    const bar = document.getElementById('tabProgressBar');
    if (bar) bar.style.transform = `translateX(${target * 100}%)`;
    setTxt('tabFraction', `0${target + 1} / 0${totalTabs}`);

    // Подписи на боковых ушах десктопа
    const prevIdx = (target - 1 + totalTabs) % totalTabs;
    const nextIdx = (target + 1) % totalTabs;
    setTxt('edgePrevLabel', TAB_NAMES[prevIdx]);
    setTxt('edgeNextLabel', TAB_NAMES[nextIdx]);

    syncViewportHeight();

    if (options.updateHash !== false) {
      const hash = slides[target]?.dataset.tabHash || 'top';
      history.replaceState(null, '', hash === 'top' ? window.location.pathname : `#${hash}`);
    }

    if (options.scrollTop !== false && window.scrollY > 90) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Навигация по кликам на любые элементы [data-go-tab]
  document.querySelectorAll('[data-go-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToTab(Number(btn.dataset.goTab));
    });
  });

  document.getElementById('prevTabTop')?.addEventListener('click', () => goToTab(activeTab - 1));
  document.getElementById('nextTabTop')?.addEventListener('click', () => goToTab(activeTab + 1));
  document.getElementById('edgePrevBtn')?.addEventListener('click', () => goToTab(activeTab - 1));
  document.getElementById('edgeNextBtn')?.addEventListener('click', () => goToTab(activeTab + 1));

  // Переключение стрелками клавиатуры ← и →
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const viewer = document.getElementById('demoViewer');
    if (viewer && !viewer.hidden) {
      if (e.key === 'Escape') closeDemoViewer();
      if (e.key === 'ArrowLeft') stepViewer(-1);
      if (e.key === 'ArrowRight') stepViewer(1);
      return;
    }

    if (e.key === 'ArrowLeft') goToTab(activeTab - 1);
    if (e.key === 'ArrowRight') goToTab(activeTab + 1);
  });

  // Свайп влево / вправо пальцем на мобильных экранах
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnored = false;

  if (deckViewport) {
    deckViewport.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        // Не перехватываем свайп внутри горизонтальной ленты карточек или ползунков
        const interactiveRail = e.target.closest('.projects-rail:not(.is-grid), .filter-bar, input[type="range"]');
        touchIgnored = Boolean(interactiveRail);
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    deckViewport.addEventListener(
      'touchend',
      (e) => {
        if (touchIgnored || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;

        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && activeTab < totalTabs - 1) {
            goToTab(activeTab + 1);
          } else if (dx > 0 && activeTab > 0) {
            goToTab(activeTab - 1);
          }
        }
      },
      { passive: true }
    );
  }

  // Открытие нужной вкладки по прямому хэшу (например ../../index.html#cases или #contact из демо)
  if (window.location.hash && HASH_TO_TAB[window.location.hash] !== undefined) {
    goToTab(HASH_TO_TAB[window.location.hash], { scrollTop: false, updateHash: false });
  } else {
    goToTab(0, { scrollTop: false, updateHash: false });
  }

  window.addEventListener('hashchange', () => {
    if (HASH_TO_TAB[window.location.hash] !== undefined) {
      goToTab(HASH_TO_TAB[window.location.hash]);
    }
  });

  // =========================================================
  // 3. МИНИ-СЛАЙДЕР НА ПЕРВОМ ЭКРАНЕ (← / →)
  // =========================================================
  let spotIdx = 0;
  const spotStage = document.getElementById('spotStage');
  const spotOpenBtn = document.getElementById('spotOpenBtn');

  function renderCoverMarkup(p) {
    return `
      <div class="pcard-cover" style="background:${p.bg};height:100%;border-bottom:0;">
        <div class="cover-top">
          <span class="cover-domain">${p.domain}</span>
          <span class="cover-type">${p.badge}</span>
        </div>
        <div class="cover-mockup ${p.darkMock ? 'cover-mockup-dark' : ''}">
          <span class="cm-kicker">${p.mockKicker}</span>
          <div class="cm-headline">${p.mockTitle}</div>
          <div class="cm-pills">${p.pills.map((x) => `<span>${x}</span>`).join('')}</div>
        </div>
      </div>
    `;
  }

  function renderSpotlight() {
    const item = SPOTLIGHT_ITEMS[spotIdx];
    setTxt('spotIndex', `ИЗБРАННЫЙ КЕЙС 0${spotIdx + 1} / 0${SPOTLIGHT_ITEMS.length}`);
    setTxt('spotTitle', item.title);
    setTxt('spotMeta', item.meta || '');
    setTxt('spotDesc', item.desc);
    document.querySelectorAll('[data-spot-idx]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.spotIdx) === spotIdx);
    });
    if (!spotStage) return;

    if (item.img) {
      spotStage.innerHTML = `<img src="${item.img}" alt="${item.title}" />`;
    } else if (item.project) {
      spotStage.innerHTML = renderCoverMarkup(item.project);
    }
  }

  document.querySelectorAll('[data-spot-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      spotIdx = Number(btn.dataset.spotIdx) || 0;
      renderSpotlight();
    });
  });

  document.querySelectorAll('[data-open-home-demo]').forEach((el) => {
    el.addEventListener('click', () => {
      openDemoViewer(el.getAttribute('data-open-home-demo'));
    });
  });

  document.getElementById('spotPrev')?.addEventListener('click', () => {
    spotIdx = (spotIdx - 1 + SPOTLIGHT_ITEMS.length) % SPOTLIGHT_ITEMS.length;
    renderSpotlight();
  });
  document.getElementById('spotNext')?.addEventListener('click', () => {
    spotIdx = (spotIdx + 1) % SPOTLIGHT_ITEMS.length;
    renderSpotlight();
  });
  spotOpenBtn?.addEventListener('click', () => {
    const item = SPOTLIGHT_ITEMS[spotIdx];
    if (item.projectId === 'petcare') {
      goToTab(1);
      setTimeout(() => {
        document.querySelector('.flagship-box')?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    } else {
      openDemoViewer(item.projectId);
    }
  });
  spotStage?.addEventListener('click', () => spotOpenBtn?.click());
  renderSpotlight();

  // =========================================================
  // 4. ВИТРИНА ИЗ 12 ПРОЕКТОВ + ВСТРОЕННЫЙ ПРОСМОТРЩИК ДЕМО
  // =========================================================
  const projectsContainer = document.getElementById('projectsContainer');
  let currentFilter = 'all';

  function renderProjects() {
    if (!projectsContainer) return;
    const list = PROJECTS.filter((p) => currentFilter === 'all' || p.group === currentFilter);
    projectsContainer.innerHTML = list
      .map(
        (p) => `
        <article class="pcard" data-pid="${p.id}">
          <div class="pcard-cover" style="background:${p.bg}" data-open-demo="${p.id}">
            <div class="cover-top">
              <span class="cover-domain">${p.domain}</span>
              <span class="cover-type">${p.badge}</span>
            </div>
            <div class="cover-mockup ${p.darkMock ? 'cover-mockup-dark' : ''}">
              <span class="cm-kicker">${p.mockKicker}</span>
              <div class="cm-headline">${p.mockTitle}</div>
              <div class="cm-pills">${p.pills.map((x) => `<span>${x}</span>`).join('')}</div>
            </div>
          </div>
          <div class="pcard-body">
            <span class="pcard-niche">${p.niche}</span>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div class="pcard-actions">
              <button type="button" class="btn-outline btn-sm" data-open-demo="${p.id}">
                ${p.url ? 'Открыть демо' : 'К разбору'}
              </button>
              <button type="button" class="btn-ink btn-sm" data-order-project="${p.title}">
                Хотим такой
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    projectsContainer.querySelectorAll('[data-open-demo]').forEach((el) => {
      el.addEventListener('click', () => {
        const pid = el.getAttribute('data-open-demo');
        if (pid === 'petcare') {
          document.querySelector('.flagship-box')?.scrollIntoView({ behavior: 'smooth' });
        } else {
          openDemoViewer(pid);
        }
      });
    });

    projectsContainer.querySelectorAll('[data-order-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillAndGoContact(`Понравился проект на витрине: «${btn.getAttribute('data-order-project')}» — хотим обсудить похожий под свою компанию.`);
      });
    });

    requestAnimationFrame(syncViewportHeight);
  }

  renderProjects();

  // Фильтр категорий
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      currentFilter = btn.getAttribute('data-filter');
      renderProjects();
    });
  });

  // Переключение Лента ← → / Сетка
  const railArrows = document.getElementById('railArrows');
  document.querySelectorAll('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-view-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      const isGrid = btn.getAttribute('data-view-mode') === 'grid';
      projectsContainer?.classList.toggle('is-grid', isGrid);
      if (railArrows) railArrows.hidden = isGrid;
      requestAnimationFrame(syncViewportHeight);
    });
  });

  document.getElementById('railPrev')?.addEventListener('click', () => {
    projectsContainer?.scrollBy({ left: -390, behavior: 'smooth' });
  });
  document.getElementById('railNext')?.addEventListener('click', () => {
    projectsContainer?.scrollBy({ left: 390, behavior: 'smooth' });
  });

  // Полноэкранный просмотрщик живых демо со стрелками ← / →
  const demoProjects = PROJECTS.filter((p) => Boolean(p.url));
  let viewerIdx = 0;
  const demoViewer = document.getElementById('demoViewer');
  const viewerIframe = document.getElementById('viewerIframe');
  const viewerExtLink = document.getElementById('viewerExtLink');

  function updateViewerFrame() {
    const proj = demoProjects[viewerIdx];
    if (!proj) return;
    setTxt('viewerTitle', proj.title);
    if (viewerIframe) viewerIframe.src = proj.url;
    if (viewerExtLink) viewerExtLink.href = proj.url;
  }

  function openDemoViewer(projectId) {
    const idx = demoProjects.findIndex((p) => p.id === projectId);
    viewerIdx = idx >= 0 ? idx : 0;
    updateViewerFrame();
    if (demoViewer) {
      demoViewer.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDemoViewer() {
    if (demoViewer) demoViewer.hidden = true;
    if (viewerIframe) viewerIframe.src = 'about:blank';
    document.body.style.overflow = '';
  }

  function stepViewer(delta) {
    viewerIdx = (viewerIdx + delta + demoProjects.length) % demoProjects.length;
    updateViewerFrame();
  }

  document.getElementById('closeViewerBtn')?.addEventListener('click', closeDemoViewer);
  document.getElementById('viewerPrevBtn')?.addEventListener('click', () => stepViewer(-1));
  document.getElementById('viewerNextBtn')?.addEventListener('click', () => stepViewer(1));
  document.getElementById('viewerOrderBtn')?.addEventListener('click', () => {
    const proj = demoProjects[viewerIdx];
    closeDemoViewer();
    prefillAndGoContact(`Посмотрели живое демо «${proj?.title}» — хотим заказать похожий проект.`);
  });

  // Переключатель экранов PetCare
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
      if (petImg) petImg.src = btn.getAttribute('data-pet-img');
    });
  });

  // =========================================================
  // 5. КАЛЬКУЛЯТОР СМЕТЫ И ПЕРЕХОД К БРИФУ
  // =========================================================
  const calcTypeBtns = document.querySelectorAll('#calcTypeGroup .est-type');
  const calcAddonChecks = document.querySelectorAll('#calcAddonsGroup input[type="checkbox"]');
  const clientTaskInput = document.getElementById('clientTask');

  function prefillAndGoContact(text) {
    if (clientTaskInput) clientTaskInput.value = text;
    goToTab(4);
    setTimeout(() => document.getElementById('clientName')?.focus(), 420);
  }

  document.querySelectorAll('[data-prefill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillAndGoContact(btn.getAttribute('data-prefill'));
    });
  });

  function getCalcState() {
    const activeType = document.querySelector('#calcTypeGroup .est-type.active');
    let price = Number(activeType?.getAttribute('data-price') || 25000);
    let days = Number(activeType?.getAttribute('data-days') || 5);
    const typeName = activeType?.getAttribute('data-name') || 'Сайт компании';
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
    setTxt('calcTotalPrice', `${price.toLocaleString('ru-RU')} ₽`);
    setTxt('calcTotalDays', `~${days} раб. дн.`);
    setTxt('calcAgencyPrice', `~${agency.toLocaleString('ru-RU')} ₽`);
  }

  calcTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      calcTypeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      updateCalculatorUI();
    });
  });
  calcAddonChecks.forEach((chk) => chk.addEventListener('change', updateCalculatorUI));
  updateCalculatorUI();

  document.getElementById('calcApplyBtn')?.addEventListener('click', () => {
    const { price, days, typeName, addons } = getCalcState();
    const addonsText = addons.length ? ` + модули: ${addons.join(', ')}` : '';
    prefillAndGoContact(
      `Расчёт из калькулятора: ${typeName}${addonsText}. Ориентир: ~${price.toLocaleString('ru-RU')} ₽ (~${days} дн.). Хотим обсудить набросок.`
    );
  });

  // =========================================================
  // 6. ОТПРАВКА БРИФА И ПОЛИТИКА 152-ФЗ
  // =========================================================
  const leadForm = document.getElementById('leadForm');
  const formStatus = document.getElementById('formStatus');

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value.trim();
      const contact = document.getElementById('clientContact')?.value.trim();
      const task = document.getElementById('clientTask')?.value.trim() || 'Обсудить разработку и бесплатный макет';

      const messageText = [
        'Заявка с сайта RayClay Studio:',
        `Имя: ${name}`,
        `Контакт: ${contact}`,
        `Задача: ${task}`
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
            formStatus.innerHTML = '<strong>Заявка передана команде.</strong> Менеджер свяжется с вами в течение 15 минут.';
            syncViewportHeight();
          }
          leadForm.reset();
          return;
        } catch (_) {}
      }

      const encoded = encodeURIComponent(`Здравствуйте! Меня зовут ${name} (${contact}). ${task}`);
      const tgUrl = `https://t.me/${SITE_CONFIG.telegramUsername}?text=${encoded}`;

      try {
        await navigator.clipboard.writeText(messageText);
      } catch (_) {}

      if (formStatus) {
        formStatus.hidden = false;
        formStatus.innerHTML = `<strong>Бриф скопирован!</strong> Открываем диалог в Telegram — либо нажмите <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">перейти в чат с менеджером ↗</a>.`;
        syncViewportHeight();
      }
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
    });
  }

  const cookieBanner = document.getElementById('cookieBanner');
  if (cookieBanner && !localStorage.getItem('cookie_accepted_152fz')) {
    cookieBanner.hidden = false;
  }
  document.getElementById('acceptCookieBtn')?.addEventListener('click', () => {
    localStorage.setItem('cookie_accepted_152fz', '1');
    if (cookieBanner) cookieBanner.hidden = true;
  });

  const privacyModal = document.getElementById('privacyModal');
  [document.getElementById('openPrivacyBtn'), document.getElementById('openPrivacyFooterBtn')].forEach((btn) => {
    btn?.addEventListener('click', () => {
      if (privacyModal) privacyModal.hidden = false;
    });
  });
  document.getElementById('closePrivacyBtn')?.addEventListener('click', () => {
    if (privacyModal) privacyModal.hidden = true;
  });
  privacyModal?.addEventListener('click', (e) => {
    if (e.target === privacyModal) privacyModal.hidden = true;
  });
});
