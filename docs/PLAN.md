# Plan dojścia do 100% — hermes-lang-pl

## Stan: v0.3.0 — pełne pokrycie Desktop (5665 kluczy) i TUI (1445/1445)
Poprawiono: znaki diakrytyczne we wszystkich plikach, błędy merytoryczne
(`/pomoc` → `/help`, `Cel wyczyszczony` → `Cel wyczyszczono`),
nieprecyzyjne terminy (`Zwierzaki` → `Pupile`, `Rozliczenie` → `Płatności`),
interpunkcję (… zamiast ...), wielkie litery zdaniowo, spójny glosariusz.

## Źródło prawdy (pin!)
Zawsze pinuj commit Hermes: `locales/en.yaml`, `ui-tui/src/i18n/en.ts`,
`apps/desktop/src/i18n/en.ts` + eksporty `locales/_keys.desktop.json` i `locales/_keys.tui.json`.

## Kolejność (od największego efektu)
1. Desktop (~5 500–5 600 kluczy wg packów tr/cs/uk/pt-br): common, sidebar,
   assistant/thread, settings, model, skills, cron, profiles, agents, billing,
   webhooks, timeline, pets, emoji picker.
2. Core (~3 500 kluczy): approval.*, gateway.*, cli.*, display.*, slash.*, tips.*
3. TUI (~1 400 kluczy).

## Pułapki (z packów cs/it/tr)
- Wartości MUSZĄ być tekstem; liczby, listy, bool, puste = błąd walidatora.
- Klucze on/off/yes/no — zakazane jako klucze YAML.
- Placeholders: core `{name}` dokładnie jak w EN; Desktop/TUI funkcje → `{0}`, `{1}`.
  Brakujący placeholder = fallback do EN dla tego klucza (cichy błąd).
- Klucze funkcyjne z rozgałęzieniem (liczby mnogie np. `cron.count`, etykiety warunkowe,
  wartości-tablice) — NIE da się wyrazić jednym szablonem: POMIŃ je celowo, niech padną na EN,
  zamiast błędnej odmiany („1 wiadomości”). Tak zrobił pack czeski.
- Hard-parsowane tokeny: nawiasy menu, `[Y/n]`, flagi CLI — verbatim.
- Nigdy nie zmieniaj `display.language` w packu — opt-in użytkownika.
- `__init__.py` no-op: tylko dla Desktop „Install from Git”.

## Workflow
1. Ekstrakt EN → `locales/en*.yaml` (referencja).
2. Tłumaczenie partiami po sekcjach, z glosariuszem. Tłumaczenie maszynowe = tylko draft.
3. `python tools/validate.py` + `python tools/coverage.py` po każdej partii.
4. `hermes plugins validate ./hermes-lang-pl` (oficjalny walidator — wyrocznia).
5. Checklista z `docs/QA.md` — przed każdym wydaniem.
6. Test manualny: install → `hermes config set display.language pl` → restart gateway/Desktop.
7. Wersjonowanie: MINOR = nowe sekcje, PATCH = poprawki; wersja powiązana z pinem Hermes.
8. Zgłoszenie do katalogu/plugin-catalog + Marketplace po ~90% Desktop.

## Czego pack NIE tłumaczy (świadomie)
Odpowiedzi agenta, outputu narzędzi, logów, nazw komend slash.
To tłumaczy się promptem / SOUL.md, nie packiem.

## Bezpieczeństwo
Manifest-only: brak kodu, brak sieci, brak uprawnień, brak env. Brak zbierania danych.
