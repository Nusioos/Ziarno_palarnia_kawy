// Menu mobilne: otwieranie / zamykanie nawigacji
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  });
}

// Formularze Bootstrap (rezerwacja, kontakt): walidacja + komunikat po wysłaniu
document.querySelectorAll('form.needs-validation').forEach((form) => {
  const dateInput = form.querySelector('input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.querySelector(':invalid')?.focus();
      return;
    }
    form.classList.remove('was-validated');
    form.reset();
    const ok = document.getElementById(form.dataset.success);
    if (ok) ok.classList.remove('d-none');
  });
});

// Menu: filtrowanie kart wg kategorii
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card-kawa[data-kategoria]');
const counter = document.getElementById('licznik');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filtr;
    let shown = 0;

    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      const visible = filter === 'wszystkie' || card.dataset.kategoria === filter;
      card.hidden = !visible;
      if (visible) shown++;
    });

    if (counter) counter.textContent = `Wyświetlono kaw: ${shown}`;
  });
});

// Menu: wypełnianie modala Bootstrap danymi klikniętej kawy
const kawaModal = document.getElementById('kawaModal');

if (kawaModal) {
  kawaModal.addEventListener('show.bs.modal', (event) => {
    const d = event.relatedTarget.dataset;
    kawaModal.querySelector('#kawaModalLabel').textContent = d.nazwa;
    kawaModal.querySelector('#modal-region').textContent = d.region;
    kawaModal.querySelector('#modal-wysokosc').textContent = d.wysokosc;
    kawaModal.querySelector('#modal-obrobka').textContent = d.obrobka;
    kawaModal.querySelector('#modal-nuty').textContent = d.nuty;
    kawaModal.querySelector('#modal-cena').textContent = d.cena;
    const img = kawaModal.querySelector('#modal-img');
    img.src = d.img;
    img.alt = d.alt;
  });
}
