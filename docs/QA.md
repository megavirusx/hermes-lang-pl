# Checklista QA — przed każdym wydaniem

## Automatycznie
- [ ] `python tools/validate.py` — YAML parsuje się, wszystkie wartości są tekstem, brak pustych wartości.
- [ ] `python tools/coverage.py --en <en.*.yaml> --pl locales/pl.*.yaml` — znane pokrycie, brak nieoczekiwanych kluczy extra.
- [ ] `hermes plugins validate ./hermes-lang-pl` — oficjalny walidator Hermes (wyrocznia).

## Ręcznie — język
- [ ] Wszystkie pliki mają pełne znaki diakrytyczne (ą, ć, ę, ł, ń, ó, ś, ź, ż).
- [ ] Brak trzech kropek „...” — tylko „…”.
- [ ] Etykiety bez kropki, komunikaty z kropką.
- [ ] Wielkie litery zdaniowo, nie jak w EN (Każde Słowo).
- [ ] Każdy termin zgodny z GLOSSARY.md (wyszukaj: provider, tool, asystent, zwierzaki, rozliczenie).
- [ ] Brak przetłumaczonych komend slash (`/help`, `/new`, `/model` — bez zmian).
- [ ] Placeholders `{name}` / `{0}` / `{1}` identyczne jak w EN dla każdego klucza.
- [ ] Brak kluczy z liczbą mnogą wymuszających błędną odmianę — pominięte celowo.
- [ ] Pytania potwierdzające: „Czy na pewno chcesz…?” + znak zapytania.

## Ręcznie — w aplikacji
- [ ] `hermes plugins install` → `hermes config set display.language pl` → restart Desktop.
- [ ] Zrzuty ekranów: sidebar, wątek czatu, Ustawienia, Model, Umiejętności, Zaplanowane zadania.
- [ ] Brak uciętych etykiet (dłuższe polskie słowa) i brak kluczy surowych w UI.
