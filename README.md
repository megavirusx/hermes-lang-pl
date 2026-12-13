# hermes-lang-pl — polski language pack dla Hermes Agent (Desktop-first)

Manifest-only language pack: tylko YAML, zero kodu, zero sieci.

## 🚀 Szybka instalacja

```bash
# Z GitHub (zalecane)
hermes plugins install https://github.com/TWOJ-LOGIN/hermes-lang-pl

# Lub lokalnie (skopiowanie folderu do ~/.hermes/plugins/hermes-lang-pl)
hermes config set display.language pl
# → KONIECZNIE restart Desktop / Gateway
```

📖 **Pełna instrukcja z troubleshootingiem:** [`INSTALL_PL.md`](INSTALL_PL.md)

## ⚠️ Ważne: Gdzie kłaść wtyczkę?

| Prawidłowo | Źle |
|------------|-----|
| `~/.hermes/plugins/hermes-lang-pl/` | `~/.hermes/desktop-plugins/hermes-lang-pl/` |

Pakiety językowe to **wtyczki Python** (manifest `plugin.yaml` + `provides_locales`), więc trafiają do `plugins/`.  
Katalog `desktop-plugins/` to **tylko** dla wtyczek UI w JavaScript (pliki `plugin.js`).

## Zakres v1.0.3
Pełne pokrycie interfejsu Desktop i TUI. Brakujące klucze (nowe w Hermes) spadają na angielski (fallback).
- `locales/pl.desktop.yaml` — 7480/7480 kluczy, cały katalog Desktop (100%), zgodny z Hermes Desktop v1.0.3
- `locales/pl.tui.yaml` — 1445/1445 kluczy katalogu TUI (100%), placeholdery pozycyjne `{0}`/`{1}`
- `locales/pl.yaml` — core (approval, display, gateway, tips)

## Jakość języka
Obowiązują: `docs/GLOSSARY.md` (jeden termin = jedno tłumaczenie),
`docs/STYLE.md` (ortografia, interpunkcja, wielkie litery, gramatyka),
`docs/QA.md` (checklista przed wydaniem).

## Walidacja
```bash
# Wymaga PyYAML: pip install pyyaml
python tools/validate.py
python tools/coverage.py --en <en.desktop.yaml z repo Hermes> --pl locales/pl.desktop.yaml
hermes plugins validate ./hermes-lang-pl
```

## Kontrybucja
Patrz `docs/GLOSSARY.md` (obowiązkowy) i `docs/PLAN.md` (kolejność sekcji, pułapki).
Licencja: MIT.
