$('#a11yBtn').onclick = (event) => {
  const mode = document.body.classList.toggle('contrast');
  event.currentTarget.setAttribute('aria-pressed', String(mode));
};
choose('#treatment', (tab) =>
  $$('dl').forEach((list, i) => (list.hidden = $$('#treatment button')[i] !== tab))
);
$$('.doc-slot').forEach(
  (slot) =>
    (slot.onclick = () => {
      const doctor = slot.closest('article');
      receipt(
        'Время приёма',
        doctor.querySelector('h3').textContent +
          '\n' +
          doctor.querySelector('.caption').textContent +
          ', ' +
          slot.textContent
      );
    })
);
