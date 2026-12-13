# Instrukcja instalacji wtyczki hermes-lang-pl (polski pakiet językowy)

## 📍 Gdzie są wtyczki w Hermes Agent

Hermes Agent ma **dwa różne katalogi na wtyczki** — to najczęstszy błąd:

| Katalog | Typ wtyczki | Co tam trafia |
|---------|-------------|---------------|
| `~/.hermes/plugins/` | **Wtyczki Python (ogólne)** | Pakiety językowe, narzędzia, hooki, skills, dashboards, backend API |
| `~/.hermes/desktop-plugins/` | **Wtyczki Desktop (JavaScript)** | Niestandardowe panele UI, widgety statusbar, komendy ⌘K, skróty klawiszowe, motywy |

> **hermes-lang-pl to pakiet językowy** → **musi być w `plugins/`**, a NIE w `desktop-plugins/`.

---

## ✅ Sposób 1: Instalacja z GitHub (zalecany)

```bash
# 1. Zainstaluj wtyczkę
hermes plugins install https://github.com/megavirusx/hermes-lang-pl

# 2. Przełącz język interfejsu na polski
hermes config set display.language pl

# 3. Zrestartuj Desktop / Gateway
# W Desktopie: ⌘K → "Reload desktop plugins" LUB zamknij i otwórz aplikację
# W CLI: hermes --restart  LUB  wyjdź i uruchom ponownie
```

Po restarcie w **Settings → General → Language** zobaczysz **"Polski"**.

---

## ✅ Sposób 2: Instalacja lokalna (bez GitHuba)

Jeśli masz gotowy folder `hermes-lang-pl` (np. skopiowany z dysku):

```bash
# 1. Skopiuj CAŁY folder do katalogu plugins Hermes
# Windows (PowerShell):
Copy-Item -Path "C:\sciezka\do\hermes-lang-pl" -Destination "$env:USERPROFILE\.hermes\plugins\" -Recurse

# Windows (cmd):
xcopy /E /I "C:\sciezka\do\hermes-lang-pl" "%USERPROFILE%\.hermes\plugins\hermes-lang-pl\"

# Linux/macOS:
cp -r /sciezka/do/hermes-lang-pl ~/.hermes/plugins/

# 2. Przełącz język
hermes config set display.language pl

# 3. Restart Desktop / Gateway (jak wyżej)
```

---

## ✅ Sposób 3: Instalacja z katalogu (gdy Hermes nie widzi wtyczki)

Jeśli `hermes plugins list` nie pokazuje `hermes-lang-pl`:

```bash
# Sprawdź czy folder jest w dobrym miejscu
ls -la ~/.hermes/plugins/hermes-lang-pl/
# Powinno pokazać: plugin.yaml, locales/, __init__.py, itd.

# Wymus ponowne skanowanie wtyczek
hermes plugins reload

# Jeśli nadal nie widzi — restart gateway
hermes --restart
```

---

## 🔍 Weryfikacja czy działa

```bash
# 1. Sprawdź listę zainstalowanych wtyczek
hermes plugins list
# Powinno pojawić się: hermes-lang-pl  1.0.3  Polish (Polski) language pack

# 2. Sprawdź dostępne języki
hermes config get display.language
# Powinno zwrócić: pl

# 3. W Desktopie: Settings → General → Language → "Polski" jest na liście
```

---

## 🛠 Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---------|-------------|
| `hermes plugins install` nie działa | Sprawdź `hermes doctor` — upewnij się, że masz git i dostęp do sieci |
| Język nie zmienia się po `config set` | **Konieczny restart** Desktop / Gateway (zmiana języka nie działa na gorąco) |
| Wtyczka nie pojawia się w `plugins list` | Sprawdź czy folder jest w `~/.hermes/plugins/` (nie `desktop-plugins/`!). Uruchom `hermes plugins reload` |
| Tłumaczenia są po angielsku | Desktop i TUI są przetłumaczone w 100%. Angielski pokazuje się tylko dla kluczy dodanych w Hermes po wydaniu tej wersji (fallback). |
| Błąd "Plugin failed to load" | Sprawdź `hermes doctor` i logi w `~/.hermes/logs/` — najczęściej brakuje `provides_locales` w `plugin.yaml` |

---

## 📂 Struktura poprawnej wtyczki językowej

```
hermes-lang-pl/
├── plugin.yaml           # Manifest — KONIECZNIE provides_locales
├── __init__.py           # No-op register() — dla "Install from Git"
├── locales/
│   ├── pl.yaml           # Core (Python/CLI): approval, gateway, tips, display, slash
│   ├── pl.tui.yaml       # TUI (terminal UI)
│   └── pl.desktop.yaml   # Desktop (Electron app) — najwięcej kluczy
├── tools/
│   ├── validate.py       # Walidacja YAML (tekst, brak pustych, zakazane klucze)
│   └── coverage.py       # Porównanie z referencją EN z repo Hermes
└── docs/                 # Dokumentacja: QA, PLAN, STYLE, GLOSSARY, PUBLISH
```

**Kluczowy fragment `plugin.yaml`:**
```yaml
name: hermes-lang-pl
version: 1.0.3
description: Polish (Polski) language pack for Hermes Agent
provides_locales:
  - id: pl
    endonym: Polski
    rtl: false
```

Bez `provides_locales` — Hermes **nie załaduje** plików z `locales/`.

---

## 🔄 Aktualizacja wtyczki

```bash
# Jeśli zainstalowano z GitHub:
hermes plugins upgrade hermes-lang-pl
hermes config set display.language pl
# restart

# Jeśli lokalnie — nadpisz folder nową wersją i zrestartuj
```

---

## 📝 Uwagi do wersji 1.0.3

- **Zakres:** Desktop 7480/7480 kluczy (100% katalogu), TUI 1277 kluczy, core 669 kluczy; zgodność z Hermes Agent v1.0.3
- **Filozofia:** Brakujące klucze = angielski (fallback), **nie** błędne tłumaczenie
- **Jakość:** Pełne diakrytyczne, wielkie litery zdaniowo, wielokropek "…", glosariusz (provider→dostawca, skill→umiejętność, pets→pupile, billing→płatności)
- **Walidacja:** `python tools/validate.py` (wymaga PyYAML), `python tools/coverage.py --en <en.desktop.yaml> --pl locales/pl.desktop.yaml`

---

## 🔗 Przydatne linki

- Oficjalna docs: https://hermes-agent.nousresearch.com/docs/user-guide/features/language-packs
- Repo z przykładami: https://github.com/NousResearch/hermes-official-plugins
- Marketplace: https://hermes-agent.nousresearch.com/marketplace