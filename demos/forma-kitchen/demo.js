const update = () => {
  const swatch = active('#swatchGroup');
  $('figure').style.setProperty('--facade', swatch.dataset.color);
  $('#color').textContent = swatch.title;
  $('#kPrice').textContent = rubles(Number(active('#kLayout').dataset.price));
};
$$('#swatchGroup button').forEach((button) => (button.style.background = button.dataset.color));
choose('#swatchGroup', update);
choose('#kLayout', update);
update();
$('#kSendBtn').onclick = () =>
  receipt(
    'Заявка на замер',
    active('#kLayout').textContent +
      '\nФасады — ' +
      $('#color').textContent +
      '\nПредварительно ' +
      $('#kPrice').textContent
  );
