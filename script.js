'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const menuButton = $('#toggle');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  $('#menu').classList.toggle('visible', open);
}
menuButton.onclick = () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
menuButton.addEventListener('keydown', event => {
  if (event.key === 'Tab' && !event.shiftKey && $('#menu').classList.contains('visible')) {
    event.preventDefault();
    $('#menu a').focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#menu').classList.contains('visible')) {
    setMenu(false);
    menuButton.focus();
  }
});
$('header').addEventListener('focusout', event => {
  if (!$('header').contains(event.relatedTarget)) setMenu(false);
});

const projects = [
  { id: 'nordhaus', title: 'NordHaus', type: 'site', description: 'Каталог загородных домов с расчётом сметы' },
  { id: 'petcare', title: 'PetCare', type: 'app', description: 'Дневник здоровья и календарь ухода за питомцем' },
  { id: 'box47', title: 'Бокс 47', type: 'site', description: 'Расчёт стоимости обслуживания и запись в автосервис' },
  { id: 'skladpro', title: 'СкладПро', type: 'web', description: 'Система учёта заказов и остатков на складе' },
  { id: 'forma-kitchen', title: 'Форма', type: 'site', description: 'Конфигуратор кухонь с подбором фасадов' },
  { id: 'kofetochka', title: 'KofeТочка', type: 'app', description: 'Предзаказ напитков и бонусная карта кофейни' },
  { id: 'dent', title: 'Северная улыбка', type: 'site', description: 'Выбор стоматолога и времени приёма' },
  { id: 'kedr', title: 'Кедр & Пар', type: 'site', description: 'Бронирование домиков на Ладоге' },
  { id: 'barber-app', title: 'Barber Club', type: 'app', description: 'Запись к мастеру в барбершопе' },
  { id: 'baltcargo', title: 'БалтТрансКарго', type: 'web', description: 'Расчёт тарифа и отслеживание груза' },
  { id: 'vkusdomoy', title: 'ВкусДомой', type: 'app', description: 'Заказ еды с расчётом стоимости доставки' },
  { id: 'nevsky-law', title: 'Невский Стандарт', type: 'site', description: 'Сайт юридического бюро с подбором тарифа' }
];

const filters = $$('[data-filter]');
const viewer = $('#viewer');
const frame = $('#viewer iframe');
const more = $('#more');
let selection = projects;
let expanded = false;
let current;

function markActive(buttons, active) {
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
}

function renderProjects() {
  const visible = expanded ? selection : selection.slice(0, 6);
  $('#count').textContent = selection.length;
  more.hidden = selection.length <= 6;
  more.firstChild.textContent = expanded ? 'Свернуть' : 'Показать ещё ' + (selection.length - 6);
  more.classList.toggle('collapse', expanded);
  // Only static project metadata goes into the card template.
  $('#projects').innerHTML = visible.map(project => `
    <button class="project" data-id="${project.id}" aria-haspopup="dialog">
      <span class="cover">
        <img src="assets/work/${project.id}.webp" width="764" height="508" alt="" loading="lazy">
        <span class="badge">${project.id === 'petcare' ? 'Кейс' : 'Демо'}</span>
        <span class="round"><svg><use href="#diagonal"/></svg></span>
      </span>
      <strong>${project.title}</strong>
      <span>${project.description}</span>
    </button>`).join('');
}
filters.forEach(button => {
  button.onclick = () => {
    markActive(filters, button);
    const type = button.dataset.filter;
    selection = projects.filter(project => type === 'all' || project.type === type);
    expanded = false;
    renderProjects();
  };
});
more.onclick = () => {
  expanded = !expanded;
  renderProjects();
  if (expanded) $$('.project')[6].focus({ preventScroll: true });
  else $('#cases').scrollIntoView();
};
renderProjects();

const screens = $$('[data-screen]');
function showScreen(button) {
  markActive(screens, button);
  const image = $('#petcare img');
  image.src = 'assets/petcare/' + button.dataset.screen + '.png';
  image.alt = 'PetCare — ' + button.textContent;
  $('#open').href = image.src;
  $('#petcare').scrollTop = 0;
}
screens.forEach(button => button.onclick = () => showScreen(button));

let viewerList;
function showProject(project, list = selection) {
  viewerList = list;
  current = project;
  const pet = project.id === 'petcare';
  $('#project-title').textContent = (pet ? 'Кейс · ' : 'Демо · ') + project.title;
  $('#petcare').hidden = !pet;
  frame.hidden = pet;
  if (pet) {
    frame.removeAttribute('src');
    showScreen(screens[0]);
  } else {
    frame.src = 'demos/' + project.id + '/index.html?v=9';
    $('#open').href = frame.src;
  }
  if (!viewer.open) viewer.showModal();
}
$('#projects').onclick = event => {
  const card = event.target.closest('.project');
  if (card) showProject(selection.find(project => project.id === card.dataset.id));
};
function step(delta) {
  const index = (viewerList.indexOf(current) + delta + viewerList.length) % viewerList.length;
  showProject(viewerList[index], viewerList);
}
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
};
viewer.onclose = () => frame.removeAttribute('src');
$('#order').onclick = () => {
  viewer.close();
  addBrief('Хочу обсудить проект, похожий на «' + current.title + '».');
  location.hash = 'contact';
};
$$('[data-privacy]').forEach(button => button.onclick = () => $('#privacy').showModal());
$('#terms-open').onclick = () => $('#terms').showModal();
$$('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
});

// The visible price list is the source of base rates for the calculator and brief.
const type = $('#type');
const extras = $$('#calculator input');
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
const rates = $$('#prices a').map((row, index) => {
  const title = row.querySelector('h3').textContent;
  type.add(new Option(title, index));
  row.onclick = () => {
    type.value = index;
    calculate();
  };
  return {
    title,
    scope: row.querySelector('span').textContent,
    price: Number(row.querySelector('data').value),
    original: Number(row.querySelector('data').dataset.old),
    days: Number(row.dataset.days)
  };
});
extras.forEach(input => {
  const previous = document.createElement('s');
  previous.textContent = '+' + money(input.dataset.old);
  input.closest('label').querySelector('small').append(previous, '+' + money(input.value));
  input.onchange = calculate;
});
function calculate() {
  const rate = rates[type.value];
  let { price, original, days } = rate;
  const options = [];
  for (const input of extras) {
    if (!input.checked) continue;
    price += Number(input.value);
    original += Number(input.dataset.old);
    days += Number(input.dataset.days);
    options.push(input.nextElementSibling.textContent.toLowerCase());
  }
  $('#scope').textContent = rate.scope;
  $('#old-total').textContent = 'от ' + money(original);
  $('#saving').textContent = 'Экономия ' + money(original - price);
  $('#total').textContent = 'от ' + money(price);
  $('#days').textContent = 'Срок в рабочих днях — от ' + days;
  return [rate.title, ...options].join(' + ') + '. Бюджет со скидкой 60% от ' + money(price) + ', срок от ' + days + ' раб. дн.';
}
type.onchange = calculate;
let lastEstimate;
$('#apply').onclick = () => {
  const next = calculate();
  if (lastEstimate && task.value.includes(lastEstimate)) {
    task.value = task.value.replace(lastEstimate, next);
    feedback.textContent = '';
  } else {
    addBrief(next);
  }
  lastEstimate = next;
};
$('#calculator').hidden = false;
calculate();
window.addEventListener('pageshow', calculate);

const task = $('#task');
const feedback = $('#feedback');
$('#brief').hidden = false;
function addBrief(text) {
  if (!task.value.includes(text)) task.value = [task.value.trim(), text].filter(Boolean).join('\n');
  feedback.textContent = '';
}
task.oninput = () => feedback.textContent = '';
$('#copy').onclick = async () => {
  if (!task.value.trim()) {
    feedback.textContent = 'Добавьте описание задачи или выберите проект в калькуляторе.';
    task.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(task.value.trim());
    feedback.textContent = 'Бриф скопирован. Вставьте его в чат с @ray_clayb.';
  } catch {
    task.focus();
    task.select();
    feedback.textContent = 'Браузер запретил копирование. Скопируйте выделенный текст вручную.';
  }
};

// This acknowledgement is local to the brief. The site does not submit messages.
const messageConsent = $('#message-consent');
$('#brief-chat').onclick = event => {
  if (!messageConsent.checked) {
    event.preventDefault();
    feedback.textContent = 'Чтобы перейти к обсуждению брифа, подтвердите согласие на обработку данных.';
    messageConsent.focus();
  }
};
messageConsent.onchange = () => feedback.textContent = '';

const cookiePanel = $('#cookies');
const cookieOpen = $('#cookie-open');
const rememberEstimate = $('#remember-estimate');
const rememberFilter = $('#remember-filter');
const day = 86400;
const consentKey = 'rayclay_choices_v1';
const estimateKey = 'rayclay_estimate_v1';
const filterKey = 'rayclay_filter_v1';

function getChoice() {
  try {
    const value = document.cookie.split('; ').find(item => item.startsWith(consentKey + '='));
    const flags = value?.split('=')[1];
    return /^[01]{2}$/.test(flags) ? flags : null;
  } catch {
    return null;
  }
}

// Only store calculator options and a category, never text or contact details.
function storePreference(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + 30 * day * 1000 }));
  } catch {
    // All interactions still work when the browser blocks storage.
  }
}
function loadPreference(key, allowed) {
  try {
    const data = allowed && JSON.parse(localStorage.getItem(key));
    if (data && Number.isFinite(data.expires) && data.expires > Date.now()) return data.value;
  } catch {
    // Ignore unavailable or malformed browser data.
  }
  storePreference(key, null);
  return null;
}
function saveEstimate() {
  if (getChoice()?.[0] === '1') {
    storePreference(estimateKey, { type: type.value, extras: extras.map(input => input.checked) });
  }
}
function saveFilter() {
  if (getChoice()?.[1] === '1') {
    storePreference(filterKey, $('[data-filter][aria-pressed=true]').dataset.filter);
  }
}
function showCookiePanel(fromFooter = false) {
  const choice = getChoice();
  rememberEstimate.checked = choice?.[0] === '1';
  rememberFilter.checked = choice?.[1] === '1';
  cookiePanel.hidden = false;
  cookieOpen.setAttribute('aria-expanded', 'true');
  if (fromFooter) $('#cookie-close').focus({ preventScroll: true });
}
function hideCookiePanel() {
  cookiePanel.hidden = true;
  cookieOpen.setAttribute('aria-expanded', 'false');
  if (cookieOpen.getBoundingClientRect().top < innerHeight) cookieOpen.focus({ preventScroll: true });
}
function applyChoice(flags) {
  try {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = consentKey + '=' + flags + '; Path=/; Max-Age=' + 180 * day + '; SameSite=Lax' + secure;
  } catch {
    // Browsers can disallow cookies, even when local storage is available.
  }
  if (flags[0] === '0') storePreference(estimateKey, null);
  else saveEstimate();
  if (flags[1] === '0') storePreference(filterKey, null);
  else saveFilter();
  hideCookiePanel();
}

cookieOpen.onclick = () => showCookiePanel(true);
$('#cookie-close').onclick = hideCookiePanel;
$('#cookie-reject').onclick = () => applyChoice('00');
$('#cookie-save').onclick = () => applyChoice((rememberEstimate.checked ? '1' : '0') + (rememberFilter.checked ? '1' : '0'));
cookiePanel.onkeydown = event => {
  if (event.key === 'Escape') hideCookiePanel();
};

const savedChoice = getChoice();
const savedEstimate = loadPreference(estimateKey, savedChoice?.[0] === '1');
const savedFilter = loadPreference(filterKey, savedChoice?.[1] === '1');
if (savedEstimate && [...type.options].some(option => option.value === savedEstimate.type)
    && Array.isArray(savedEstimate.extras)) {
  type.value = savedEstimate.type;
  extras.forEach((input, i) => input.checked = savedEstimate.extras[i] === true);
  calculate();
}
filters.find(button => button.dataset.filter === savedFilter)?.click();
if (!savedChoice) showCookiePanel();
$('#calculator').addEventListener('change', saveEstimate);
$$('#prices a').forEach(row => row.addEventListener('click', saveEstimate));
filters.forEach(button => button.addEventListener('click', saveFilter));

// A preview may be opened while the visitor has a different portfolio filter selected.
const pairs = [
  ['nordhaus', 'kofetochka'],
  ['skladpro', 'barber-app'],
  ['kedr', 'vkusdomoy']
];
const devices = $('.devices');
const displays = $$('.devices a');
const playback = $('#pair-playback');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pairDelay = 5000;
let pairIndex = 0;
let paused = reducedMotion.matches;
let hovering = false;
let gesture = null;
let inView = false;
let pairTimer;

// Load both screens before changing the links or fading out the previous pair.
const previews = pairs.map((pair, position) => pair.map((id, index) => {
  const preview = displays[index].querySelector('img').cloneNode();
  if (!position) return preview;
  preview.fetchPriority = 'low';
  preview.src = 'assets/showcase/' + id + '.webp';
  return preview;
}));

function renderPair() {
  displays.forEach((link, index) => {
    const id = pairs[pairIndex][index];
    const project = projects.find(item => item.id === id);
    link.dataset.project = id;
    link.href = 'demos/' + id + '/';
    link.setAttribute('aria-label', 'Открыть демо ' + project.title);
    link.setAttribute('aria-haspopup', 'dialog');
    link.title = 'Открыть ' + project.title;

    const screen = link.querySelector('.preview-screen');
    const next = previews[pairIndex][index];
    const previous = screen.lastElementChild;
    if (previous.src === next.src) return;
    screen.querySelector('.outgoing')?.remove();
    screen.append(next.cloneNode());
    if (reducedMotion.matches) {
      previous.remove();
    } else {
      previous.classList.add('outgoing');
      const fade = previous.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 550, easing: 'ease-in-out', fill: 'forwards' });
      fade.onfinish = () => previous.remove();
    }
  });
  const position = String(pairIndex + 1).padStart(2, '0');
  const length = String(pairs.length).padStart(2, '0');
  $('#pair-count').innerHTML = position + ' <span>/ ' + length + '</span>';
}

function schedulePair() {
  clearTimeout(pairTimer);
  if (paused || !inView || document.hidden || hovering || gesture ||
      devices.querySelector(':focus-visible') || $('dialog[open]')) return;
  pairTimer = setTimeout(() => {
    if (!$('dialog[open]')) changePair(1);
  }, pairDelay);
}

async function changePair(direction) {
  const target = (pairIndex + direction + pairs.length) % pairs.length;
  pairIndex = target;
  schedulePair();
  try {
    if (!previews[target].every(image => image.complete && image.naturalWidth)) {
      await Promise.all(previews[target].map(image => image.decode()));
    }
  } catch {
    // Keep the previous pair usable if a preview cannot be loaded.
    return;
  }
  if (pairIndex === target) renderPair();
}

function setPlayback(stopped) {
  paused = stopped;
  playback.classList.toggle('paused', stopped);
  playback.title = stopped ? 'Запустить автопоказ' : 'Остановить автопоказ';
  playback.setAttribute('aria-label', playback.title);
  $('#pair-count').setAttribute('aria-live', stopped ? 'polite' : 'off');
  schedulePair();
}
playback.onclick = () => setPlayback(!paused);
reducedMotion.addEventListener('change', () => setPlayback(reducedMotion.matches));
document.addEventListener('visibilitychange', schedulePair);
$$('dialog').forEach(dialog => dialog.addEventListener('close', schedulePair));
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  schedulePair();
}).observe(devices);
devices.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') {
    hovering = true;
    schedulePair();
  }
});
devices.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') {
    hovering = false;
    schedulePair();
  }
});
devices.addEventListener('focusin', schedulePair);
devices.addEventListener('focusout', () => queueMicrotask(schedulePair));

// Keep native vertical scrolling and pinch zoom. Only a horizontal swipe changes the pair.
let swiped = false;
devices.addEventListener('pointerdown', event => {
  swiped = false;
  if (event.pointerType === 'mouse') return;
  gesture = event.isPrimary ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  schedulePair();
});
devices.addEventListener('pointercancel', () => {
  gesture = null;
  schedulePair();
});
devices.addEventListener('pointerup', event => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  gesture = null;
  swiped = Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.4;
  if (swiped) changePair(dx < 0 ? 1 : -1);
  else schedulePair();
});

displays.forEach(link => link.onclick = event => {
  if (swiped && event.detail) {
    event.preventDefault();
    return;
  }
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  clearTimeout(pairTimer);
  showProject(projects.find(project => project.id === link.dataset.project), projects);
});
$('#pair-prev').onclick = () => changePair(-1);
$('#pair-next').onclick = () => changePair(1);
$('.showcase-nav').hidden = false;
renderPair();
setPlayback(paused);
