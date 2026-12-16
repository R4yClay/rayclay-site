const route = $('#routeSelect');
function update() {
  const rate = active('#truckGroup').dataset.km;
  $('#distance').textContent = route.value + ' км × ' + rate + ' ₽';
  $('#freightOut').textContent = rubles(Math.max(6500, Math.round((route.value * rate) / 100) * 100));
}
choose('#truckGroup', update);
route.onchange = update;
update();
$('#trackBtn').onclick = () => {
  $('#trackToast').hidden = false;
  $('#trackToast').textContent =
    $('#trackInput').value.trim().toUpperCase() === 'BT-4092'
      ? 'BT-4092 · В пути · Машина прошла Тверь. Прибытие в Шушары ожидается к 19:30.'
      : 'Накладная не найдена. Для примера введите BT-4092.';
};
$('#trackInput').onkeydown = (event) => {
  if (event.key === 'Enter') $('#trackBtn').click();
};
$('#reserve').onclick = () =>
  receipt(
    'Параметры рейса',
    route.selectedOptions[0].textContent +
      '\n' +
      active('#truckGroup').textContent +
      '\n' +
      $('#freightOut').textContent
  );
