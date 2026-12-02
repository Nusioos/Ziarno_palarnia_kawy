# Ziarno – strona palarni kawy

Projekt indywidualny na zajęcia **Techniki WWW**.
Strona wizytówka palarni kawy specialty „Ziarno” (Wrocław).

> **Status:** etap 1 – w repozytorium znajdują się wyłącznie **mock-upy** (desktop + mobile).
> Kod strony (HTML / CSS / Bootstrap) zostanie dodany w kolejnym etapie.

---

## Podstrony

| Podstrona | Plik (docelowo) | Zawartość |
|---|---|---|
| Strona główna | `index.html` | hero z przyciskami CTA, polecane ziarna, „Nasza historia”, formularz rezerwacji stolika |
| Menu | `menu.html` | filtry kategorii (Wszystkie / Espresso / Filtr / Blendy), siatka kart kaw, modal ze szczegółami |
| O nas | `o-nas.html` | opis palarni, statystyki (12 krajów, 6 lat, 800 kg), oś czasu „Nasza droga” |
| Kontakt | `kontakt.html` | formularz kontaktowy, mapa dojazdu, dane i godziny otwarcia |

Wspólne elementy na każdej podstronie: nawigacja (logo + 4 linki, na mobile hamburger), nagłówek podstrony, stopka (opis, godziny, kontakt).

---

## Mock-upy

Wszystkie pliki w folderze [`mockups/`](mockups/).

### Strona główna
| Desktop | Mobile |
|---|---|
| ![Strona główna – desktop](mockups/index-desktop.png) | ![Strona główna – mobile](mockups/index-mobile.png) |

### Menu
| Desktop | Mobile |
|---|---|
| ![Menu – desktop](mockups/menu-desktop.png) | ![Menu – mobile](mockups/menu-mobile.png) |

### Menu – modal ze szczegółami kawy
| Desktop | Mobile |
|---|---|
| ![Modal – desktop](mockups/menu-modal-desktop.png) | ![Modal – mobile](mockups/menu-modal-mobile.png) |

### O nas
| Desktop | Mobile |
|---|---|
| ![O nas – desktop](mockups/o-nas-desktop.png) | ![O nas – mobile](mockups/o-nas-mobile.png) |

### Kontakt
| Desktop | Mobile |
|---|---|
| ![Kontakt – desktop](mockups/kontakt-desktop.png) | ![Kontakt – mobile](mockups/kontakt-mobile.png) |

---

## Założenia projektu

Pierwotny opis pomysłu: [`docs/zalozenia-projektu.png`](docs/zalozenia-projektu.png)

- **Layout:** Grid na karty produktów, Flexbox w nawigacji i stopce.
- **Bootstrap:** formularz rezerwacji stolika, modal ze szczegółami kawy.
- **CSS:** ciepła paleta (brąz, krem, zieleń), `::before` jako dekoracyjna linia pod nagłówkami, `transition` na kartach po najechaniu.
- **Typografia:** nagłówki szeryfowe, tekst bezszeryfowy.

---

## Wymagania z zajęć – checklista

### Budowanie strony
- [ ] Spójność, pragmatyczność i intuicyjność (min. 2 podstrony – planowane 4)
- [ ] Responsywność (desktop / mobile, hamburger w nawigacji na małych ekranach)
- [ ] Flexbox lub Grid w CSS
- [ ] Dostępność (kontrast kolorów, `alt` w obrazkach, etykiety formularzy, obsługa klawiaturą, `aria-*` w modalu i menu)

### HTML
- [ ] Hierarchiczna struktura nagłówków (`h1`, `h2`, `h3`…)
- [ ] Semantyczny HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)

### CSS
- [ ] Dziedziczenie + różne połączenia selektorów
- [ ] Zdjęcia i grafiki we właściwych miejscach (+ atrybut `alt`)
- [ ] Spójna paleta kolorów (zmienne CSS)
- [ ] Pseudoklasy (`:hover`) i `transition`
- [ ] Zróżnicowana stylizacja tekstu (czcionki, waga, rozmiar)

### Bootstrap
- [ ] Formularz (rezerwacja stolika, kontakt)
- [ ] Pop-up / modal (szczegóły kawy)

### Dodatkowo
- [ ] Pseudoelementy `::before` / `::after` (linia pod nagłówkami)

---

## Planowana struktura repozytorium (po dodaniu kodu)

```
ziarno/
├── index.html
├── menu.html
├── o-nas.html
├── kontakt.html
├── css/
│   └── style.css
├── js/
│   └── main.js          # filtry w menu (opcjonalnie)
├── img/                 # zdjęcia kaw, palarni, baristy
├── mockups/             # mock-upy (etap 1)
├── docs/
└── README.md
```

## Autor

Projekt indywidualny – Techniki WWW, 2026.
