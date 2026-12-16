function update() {
  const ratio = active('#bodyPicker').dataset.mult;
  $$('#service button').forEach(
    (button) =>
      (button.querySelector('b').textContent = rubles(100 * Math.round((button.dataset.base * ratio) / 100)))
  );
  $('#selected').textContent = active('#service').querySelector('strong').textContent;
  $('#cost').textContent = active('#service').querySelector('b').textContent;
}
choose('#bodyPicker', update);
choose('#service', () => {
  update();
  $('#booking').scrollIntoView({ block: 'nearest' });
});
choose('#dayTabs', () => {});
choose('#timeTabs', () => {});
update();
$('#bookSlotBtn').onclick = () =>
  receipt(
    'Запись в бокс',
    [
      $('#model').value,
      active('#bodyPicker').textContent,
      $('#selected').textContent + ' · ' + $('#cost').textContent,
      active('#dayTabs').textContent + ', ' + active('#timeTabs').textContent
    ]
      .filter(Boolean)
      .join('\n')
  );
