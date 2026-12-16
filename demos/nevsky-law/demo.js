function update() {
  $('#empVal').textContent = $('#empRange').value;
  $('#buhSum').textContent = rubles(Number(active('#taxBtns').dataset.base) + $('#empRange').value * 700);
}
choose('#taxBtns', update);
$('#empRange').oninput = update;
update();
$('#audit').onclick = () =>
  receipt(
    'Запрос на аудит',
    active('#taxBtns').textContent +
      ' · Сотрудников: ' +
      $('#empVal').textContent +
      '\nТариф — ' +
      $('#buhSum').textContent +
      ' в месяц'
  );
