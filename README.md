# Ziarno – strona palarni kawy

Projekt indywidualny na zajęcia **Techniki WWW**.
Strona wizytówka palarni kawy specialty „Ziarno” (Wrocław).

> **Status:** strona gotowa – 4 podstrony (HTML / CSS / Bootstrap / JS) oraz mock-upy (desktop + mobile).

---

## Podstrony

| Podstrona | Plik | Zawartość |
|---|---|---|
| Strona główna | `index.html` | hero z przyciskami CTA, polecane ziarna (3 karty), „Nasza historia”, formularz rezerwacji stolika |
| Menu | `menu.html` | filtry kategorii (Wszystkie / Espresso / Filtr / Uniwersalne), siatka 6 kart kaw, modal ze szczegółami |
| O nas | `o-nas.html` | opis palarni, statystyki (12 krajów, 6 lat, 800 kg), oś czasu „Nasza droga” |
| Kontakt | `kontakt.html` | formularz kontaktowy, dane i godziny otwarcia, mapa dojazdu |

Wspólne elementy na każdej podstronie: nawigacja (logo + 4 linki, na mobile hamburger), nagłówek podstrony, stopka (opis, godziny, kontakt).

---

## Jak uruchomić

Projekt jest statyczny – wystarczy otworzyć `index.html` w przeglądarce (lub użyć rozszerzenia **Live Server** w VS Code).
Bootstrap 5.3.3 i czcionki Google (Playfair Display, Inter) ładują się z CDN, więc potrzebny jest internet.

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
- **Typografia:** nagłówki szeryfowe (Playfair Display), tekst bezszeryfowy (Inter).

### Paleta kolorów

| Kolor | Hex | Zastosowanie |
|---|---|---|
| Brąz | `#4a2c1a` | nawigacja, stopka, nagłówki |
| Krem | `#f6efe3` | tło strony |
| Krem ciemny | `#ebdfca` | tła sekcji naprzemiennych |
| Zieleń | `#4f6b45` | przyciski, akcenty, ceny |
| Złoto | `#d9b77e` | aktywny link, fokus, kropki osi czasu |

Kolory zdefiniowane jako zmienne CSS (`:root` w `css/style.css`).

---

## Wymagania z zajęć – checklista

### Budowanie strony
- [x] Spójność, pragmatyczność i intuicyjność (4 podstrony, wspólna nawigacja, stopka, przyciski i karty)
- [x] Responsywność (desktop / mobile, hamburger w nawigacji na małych ekranach, siatka 3 → 2 → 1 kolumna)
- [x] Flexbox lub Grid w CSS (Flexbox: nawigacja, stopka, historia, filtry; Grid: karty, hero, statystyki, oś czasu, układ Kontaktu)
- [x] Dostępność (kontrast kolorów, `alt` w obrazkach, etykiety formularzy, obsługa klawiaturą, `aria-*` w modalu i menu)

### HTML
- [x] Hierarchiczna struktura nagłówków (`h1`, `h2`, `h3`…)
- [x] Semantyczny HTML (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`, `dl`, `ol`)

### CSS
- [x] Dziedziczenie + różne połączenia selektorów (potomkowe, dzieci `>`, atrybutowe, `:nth-child`, `:focus-within`, klasy łączone)
- [x] Zdjęcia i grafiki we właściwych miejscach (+ atrybut `alt`)
- [x] Spójna paleta kolorów (zmienne CSS)
- [x] Pseudoklasy (`:hover`) i `transition` (nawigacja, przyciski, karty, filtry)
- [x] Zróżnicowana stylizacja tekstu (czcionki, waga, rozmiar)

### Bootstrap
- [x] Formularz (rezerwacja stolika, kontakt) – siatka `row`/`col`, `form-control`, `form-select`, walidacja
- [x] Pop-up / modal (szczegóły kawy)

### Dodatkowo
- [x] Pseudoelementy `::before` (linia pod nagłówkami) i `::after` (kropki na osi czasu)

---

## Dostępność

- język strony (`lang="pl"`), link „Przejdź do treści”, widoczny fokus klawiatury
- atrybuty `alt` przy wszystkich obrazach, etykiety `label` powiązane z polami formularzy
- `aria-current` w nawigacji, `aria-expanded` w menu mobilnym, `aria-pressed` i `aria-live` przy filtrach w Menu
- modal Bootstrap z `aria-labelledby`, mapa z atrybutem `title`
- kontrast tekstu min. 4,5:1 (np. tekst/krem 14,3:1, biały/zieleń 6,0:1)
- `prefers-reduced-motion` wyłącza animacje

---

## Struktura repozytorium

```
ziarno/
├── index.html
├── menu.html
├── o-nas.html
├── kontakt.html
├── css/
│   └── style.css
├── js/
│   └── main.js          # menu mobilne, filtry w Menu, modal, walidacja formularzy
├── img/                 # zdjęcia kaw, palarni, favicon
├── mockups/             # mock-upy
├── docs/
└── README.md
```

---

## Uwagi

- Formularze (rezerwacja, kontakt) walidują dane po stronie przeglądarki; nie wysyłają ich na serwer.
- Dane kontaktowe i adres są przykładowe.
- Zdjęcia: *(uzupełnij autora i źródło, np. Unsplash / Pexels)*

## Autor

Projekt indywidualny – Techniki WWW, 2026.
