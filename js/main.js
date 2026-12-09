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

// Formularz rezerwacji: walidacja Bootstrap + komunikat po wysłaniu
const form = document.getElementById('rezerwacja-form');

if (form) {
  const dateInput = document.getElementById('data');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    form.classList.remove('was-validated');
    form.reset();
    const ok = document.getElementById('rezerwacja-ok');
    ok.classList.remove('d-none');
    ok.focus?.();
  });
}
