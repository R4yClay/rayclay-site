const houses = $$('.house');
let slide = 1;
function showHouse(delta) {
  slide = (slide + delta + houses.length) % houses.length;
  const house = houses[slide];
  $('.nh-hero').style.backgroundImage = 'url("' + house.querySelector('img').src + '")';
  $('#house-name').textContent =
    house.querySelector('h3').textContent.replace(' ↗', '') + '  /  ' + house.dataset.area + ' м²';
}
$('#forward').onclick = () => showHouse(1);
$('#back').onclick = () => showHouse(-1);
choose('#filters', (button) => {
  const cat = button.dataset.cat;
  houses.forEach((house) => (house.hidden = cat !== 'all' && house.dataset.cat !== cat));
});
const area = $('#areaRange');
function update() {
  const base = area.value * active('#kitGroup').dataset.rate;
  const foundation = Number(active('#foundGroup').dataset.add);
  $('#areaVal').textContent = area.value;
  $('#smetaPrice').textContent = rubles(base + foundation);
  $('#smetaDays').textContent = 'Сборка на участке — около ' + Math.round(25 + area.value * 0.24) + ' дн.';
  return (
    area.value +
    ' м² · ' +
    active('#kitGroup').textContent +
    ' — ' +
    rubles(base) +
    '\n' +
    active('#foundGroup').textContent +
    ' — ' +
    rubles(foundation) +
    '\nИтого — ' +
    rubles(base + foundation)
  );
}
houses.forEach(
  (house) =>
    (house.onclick = () => {
      area.value = house.dataset.area;
      update();
    })
);
choose('#kitGroup', update);
choose('#foundGroup', update);
area.oninput = update;
update();
$('#getPdfBtn').onclick = () => receipt('Ваша смета', update());
