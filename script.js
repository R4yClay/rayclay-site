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

function showProject(project) {
  current = project;
  const pet = project.id === 'petcare';
  $('#project-title').textContent = (pet ? 'Кейс · ' : 'Демо · ') + project.title;
  $('#petcare').hidden = !pet;
  frame.hidden = pet;
  if (pet) {
    frame.removeAttribute('src');
    showScreen(screens[0]);
  } else {
    frame.src = 'demos/' + project.id + '/index.html';
    $('#open').href = frame.src;
  }
  if (!viewer.open) viewer.showModal();
}
$('#projects').onclick = event => {
  const card = event.target.closest('.project');
  if (card) showProject(selection.find(project => project.id === card.dataset.id));
};
function step(delta) {
  const index = (selection.indexOf(current) + delta + selection.length) % selection.length;
  showProject(selection[index]);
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
$('#privacy-open').onclick = () => $('#privacy').showModal();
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
    days: Number(row.dataset.days)
  };
});
extras.forEach(input => {
  input.closest('label').querySelector('small').textContent = '+' + money(input.value);
  input.onchange = calculate;
});
function calculate() {
  const rate = rates[type.value];
  let { price, days } = rate;
  const options = [];
  for (const input of extras) {
    if (!input.checked) continue;
    price += Number(input.value);
    days += Number(input.dataset.days);
    options.push(input.nextElementSibling.textContent.toLowerCase());
  }
  $('#scope').textContent = rate.scope;
  $('#total').textContent = 'от ' + money(price);
  $('#days').textContent = 'Срок в рабочих днях — от ' + days;
  return [rate.title, ...options].join(' + ') + '. Бюджет от ' + money(price) + ', срок от ' + days + ' раб. дн.';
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
