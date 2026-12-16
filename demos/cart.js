'use strict';

const items = $$('.item');
const coffee = document.body.classList.contains('kofetochka');
const checkout = $('.order button');
let total = 0;
function refresh() {
  total = 0;
  let quantity = 0;
  for (const item of items) {
    const count = Number(item.querySelector('output').value);
    total += count * Number(item.dataset.price);
    quantity += count;
    item.querySelector('.minus').hidden = item.querySelector('output').hidden = !count;
    item.querySelector('.plus').disabled = count >= 99;
  }
  checkout.disabled = !quantity;
  $('.order span').textContent = rubles(total);
  if (!coffee) {
    $('#freeBar').value = Math.min(1000, total);
    $('#freeText').textContent =
      total >= 1000 ? 'Доставка за наш счёт' : 'До бесплатной доставки ' + rubles(1000 - total);
  }
}
items.forEach((item) => {
  const count = item.querySelector('output');
  item.querySelector('.minus').onclick = () => {
    count.value = Math.max(0, Number(count.value) - 1);
    refresh();
  };
  item.querySelector('.plus').onclick = () => {
    count.value = Number(count.value) + 1;
    refresh();
  };
});
choose('#categories', (button) => {
  items.forEach(
    (item) => (item.hidden = button.dataset.group !== 'all' && item.dataset.group !== button.dataset.group)
  );
});
refresh();
checkout.onclick = () => {
  const selected = items.filter((item) => Number(item.querySelector('output').value) > 0);
  const lines = selected.map(
    (item) => item.querySelector('strong').textContent + ' × ' + item.querySelector('output').value
  );
  if (coffee && selected.some((item) => item.dataset.group === 'coffee')) {
    $('#sixthCup').classList.remove('empty');
    $('#reward').textContent = '6 из 6 · Следующий кофе в подарок';
  }
  let note = 'Самовывоз через 6 минут';
  if (!coffee)
    note = total >= 1000 ? 'Бесплатная доставка · 32 минуты' : 'Стоимость доставки зависит от адреса';
  receipt(
    coffee ? 'Ваш предзаказ' : 'Ваш заказ',
    lines.join('\n') + '\n\nТовары — ' + rubles(total) + '\n' + note
  );
};
