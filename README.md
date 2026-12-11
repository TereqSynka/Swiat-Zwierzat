# Świat Zwierząt - Encyklopedia i Blog

Strona internetowa o zwierzętach domowych, przepisana z czystego HTML/CSS/JavaScript
na **React**, z automatycznym budowaniem i wdrażaniem przez **GitHub Actions** na **GitHub Pages**.

## Opis projektu

Portal przedstawia popularne gatunki zwierząt (psy, koty, chomiki, żółwie, ptaki).
Każdy gatunek ma kartę z opisem cech, wagi i wzrostu. Strona zawiera sekcję powitalną
ze zmieniającym się tłem, slider zdjęć, ciekawostki oraz stopkę z kontaktem.

Funkcjonalności:

- filtrowanie gatunków po kategorii (`useState`),
- wyszukiwarka gatunków łączona z filtrem (`useState`) - nowa funkcjonalność,
- menu mobilne z rozwijaniem (`useState`),
- slider zdjęć z automatyczną zmianą i przyciskami (`useState`, `useEffect`),
- animacja pojawiania się sekcji (własny hook `useReveal`),
- responsywny układ dla komputerów i telefonów.

## Wykorzystane technologie

- React i JSX
- JavaScript
- HTML5 i CSS3
- Node.js i npm
- Vite
- Git i GitHub
- GitHub Actions
- GitHub Pages

## Uruchomienie lokalnie

Wymagany jest Node.js (wersja LTS) i npm.


git clone https://github.com/TereqSynka/Swiat-Zwierzat.git
cd Swiat-Zwierzat
npm install
npm run dev


Strona będzie dostępna pod adresem `http://localhost:5173/Swiat-Zwierzat/`
(adres zawiera nazwę repozytorium, bo w `vite.config.js` ustawiono `base`).

Budowanie wersji produkcyjnej:

npm run build

## Linki

- Repozytorium: https://github.com/TereqSynka/Swiat-Zwierzat
- Opublikowana strona: https://tereqsynka.github.io/Swiat-Zwierzat/
