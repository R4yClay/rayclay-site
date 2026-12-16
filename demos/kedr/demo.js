function update() {
  const cabin = active('#cabinPick');
  const nights = Number(active('#nightsPick').dataset.n);
  const lodging = cabin.dataset.rate * nights * (nights === 4 ? 0.9 : 1);
  $('#stay').textContent = cabin.querySelector('strong').textContent;
  $('#glampTotal').textContent = rubles(lodging + ($('#chanBox').checked ? 4500 : 0));
}
choose('#cabinPick', () => {
  update();
  $('#booking').scrollIntoView({ block: 'nearest' });
});
choose('#nightsPick', update);
$('#chanBox').onchange = update;
update();
$('#glampBookBtn').onclick = () =>
  receipt(
    'Ваша поездка',
    $('#stay').textContent +
      ' · ' +
      active('#nightsPick').textContent +
      ($('#chanBox').checked ? '\nБанный чан включён' : '') +
      '\nИтого — ' +
      $('#glampTotal').textContent
  );
