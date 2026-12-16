'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const rubles = (amount) => amount.toLocaleString('ru-RU') + ' ₽';
const active = (group) => $(group + ' [aria-pressed=true]');
function choose(group, change) {
  const options = $$(group + ' button');
  if (!options.some((option) => option.getAttribute('aria-pressed') === 'true')) {
    options.find((option) => !option.disabled)?.setAttribute('aria-pressed', 'true');
  }
  options.forEach((button) => {
    button.setAttribute('aria-pressed', String(button === active(group)));
    button.addEventListener('click', () => {
      options.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      change(button);
    });
  });
}
function receipt(title, details) {
  $('#result-title').textContent = title;
  $('#result-details').textContent = details;
  $('#result').showModal();
}
$('#result button').onclick = () => $('#result').close();
$('#result').addEventListener('click', (event) => {
  if (event.target !== $('#result')) return;
  const r = event.target.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
    event.target.close();
});
