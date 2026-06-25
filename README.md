# CyberCity Timeline DAW

Edytor osi czasu w jednym pliku HTML. Dziala po dwukliku w `timeline_daw_editor.html` i nie wymaga serwera.

## Uzycie

- Otworz `timeline_daw_editor.html` w przegladarce.
- Kliknij `zapisz`, zeby utrwalic aktualny stan w localStorage.
- Kliknij `zrzut PNG`, zeby pobrac cala os czasu jako obraz 2x.
- Pole `0 p.p.` ustawia rok gregorianski odpowiadajacy punktowi `0 p.p.`.
- Publiczna wersja startuje ze stanu zapisanego w najnowszym pliku `timeline-daw-RRRR-MM-DD.json`.
- Lista `JSON z repo` pozwala jednym kliknięciem otworzyć dowolny zapis dołączony do repozytorium.
- Po dodaniu nowego JSON-a uruchom dwuklikiem `ODSWIEZ_DANE_STRONY.bat`.

## Pliki

- `timeline_daw_editor.html` - glowna aplikacja.
- `procesy_i_epoki.md` - zrodlowy markdown z procesami i epokami.
- `timeline-daw-2026-06-25.json` - aktualny domyslny zapis osi czasu.
- `timeline-data-library.js` - generowana biblioteka zapisów dostępna także po dwukliku HTML-a.
- `ODSWIEZ_DANE_STRONY.bat` - odświeża stronę z najnowszego JSON-a i uruchamia testy.
- `timeline_regression_test.js` - szybkie testy statyczne dla najwazniejszych funkcji.
