# CyberCity Timeline DAW

Edytor osi czasu w jednym pliku HTML. Dziala po dwukliku w `timeline_daw_editor.html` i nie wymaga serwera.

## Uzycie

- Otworz `timeline_daw_editor.html` w przegladarce.
- Kliknij `zapisz`, zeby utrwalic aktualny stan w localStorage.
- Kliknij `zrzut PNG`, zeby pobrac cala os czasu jako obraz 2x.
- Pole `0 p.p.` ustawia rok gregorianski odpowiadajacy punktowi `0 p.p.`.
- Publiczna wersja startuje ze stanu zapisanego w `timeline-daw-2026-06-15.json`.

## Pliki

- `timeline_daw_editor.html` - glowna aplikacja.
- `procesy_i_epoki.md` - zrodlowy markdown z procesami i epokami.
- `timeline-daw-2026-06-15.json` - domyslny zapis osi czasu wbudowany w strone.
- `timeline_regression_test.js` - szybkie testy statyczne dla najwazniejszych funkcji.
