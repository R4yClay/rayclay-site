const rows = $$('#ordersBody tr');
const statuses = ['Новый', 'В сборке', 'Отгружен'];
function refresh() {
  const search = $('#orderSearch').value.toLowerCase().trim();
  const state = $('#state').value;
  rows.forEach((row) => {
    const matches = [...row.cells]
      .slice(0, 2)
      .some((cell) => cell.textContent.toLowerCase().includes(search));
    row.hidden = !matches || (state !== 'all' && row.querySelector('button').dataset.st !== state);
  });
  $('#empty').hidden = rows.some((row) => !row.hidden);
  $('#packing').textContent = $$('[data-st="1"]').length;
}
$$('[data-st]').forEach(
  (button) =>
    (button.onclick = () => {
      const next = (Number(button.dataset.st) + 1) % statuses.length;
      button.textContent = statuses[next];
      button.dataset.st = next;
      refresh();
    })
);
$('#orderSearch').oninput = refresh;
$('#state').onchange = refresh;
refresh();
