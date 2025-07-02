# Projekt Strony Internetowej - Agencja Reklamowa

Prosta, ale nowoczesna strona internetowa dla fikcyjnej agencji reklamowej. Projekt został stworzony jako demonstracja umiejętności z zakresu front-endu i zmodernizowany z użyciem nowoczesnych technologii webowych, koncentrując się na czystym kodzie i interaktywności.


## ✨ Funkcjonalności

* **Nowoczesny i responsywny design** oparty na Bootstrap 5.
* **Galeria projektów generowana dynamicznie** z pliku JavaScript (`main.js`). Nowe prace dodaje się poprzez modyfikację tablicy w skrypcie, bez potrzeby zmiany pliku `index.html`.
* **Dynamiczna karuzela opinii**, której treść również ładowana jest z pliku JavaScript.
* **Kalkulator cen w czasie rzeczywistym**, który natychmiastowo przelicza koszt usług.
* **Działający formularz kontaktowy** zintegrowany z darmową usługą Formspree.
* **Efekt wizualny nawigacji** zmieniającej wygląd podczas przewijania strony.

## 🛠️ Technologie

* **HTML5**
* **CSS3** (z wykorzystaniem zmiennych CSS dla łatwego zarządzania motywem)
* **Bootstrap 5**
* **Vanilla JavaScript (ES6+)** (bez użycia jQuery)

## ⚙️ Uruchomienie

Nie jest wymagana żadna specjalna instalacja. Aby uruchomić projekt lokalnie:

1.  Sklonuj repozytorium na swój komputer.
2.  Otwórz plik `index.html` w dowolnej nowoczesnej przeglądarce internetowej.

## 🔧 Konfiguracja

Aby formularz kontaktowy działał poprawnie:

1.  Załóż darmowe konto na [Formspree.io](https://formspree.io/).
2.  Utwórz nowy formularz i skopiuj jego unikalny URL.
3.  W pliku `index.html` znajdź tag `<form>` i w atrybucie `action` podmień `https://formspree.io/f/TWOJ_UNIKALNY_KOD` na swój własny link.

## 👨‍💻 Autor

* **Rafał Zaborek** - [r-zab](https://github.com/r-zab)