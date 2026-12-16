choose('#masterPick', () => {});
choose('#timePick', () => {});
const services = () => $$('.srv-item[aria-pressed=true]');
function update() {
  const price = services().reduce((sum, item) => sum + Number(item.dataset.price), 0);
  $('#barberPrice').textContent = rubles(price);
  $('#barberBook').disabled = !price;
}
$$('.srv-item').forEach(
  (button) =>
    (button.onclick = () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
      update();
    })
);
update();
$('#barberBook').onclick = () =>
  receipt(
    'Ваша запись',
    active('#masterPick').querySelector('b').textContent +
      ' · Сегодня в ' +
      active('#timePick').textContent +
      '\n' +
      services()
        .map((item) => item.querySelector('span').firstChild.textContent)
        .join('\n') +
      '\nИтого — ' +
      $('#barberPrice').textContent
  );
