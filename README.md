# hermes-lang-pl — polski pakiet językowy dla Hermes Agent

Polskie tłumaczenie interfejsu **Hermes Agent** (Desktop, TUI i rdzeń CLI).
Pakiet jest *manifest-only*: same pliki YAML, bez kodu wykonywanego w czasie pracy i bez dostępu do sieci.

| | |
|---|---|
| Wersja pakietu | 1.0.3 |
| Zgodność | Hermes Agent **v1.0.3** (2026.9.24) |
| Język | `pl` (endonim: Polski), pismo LTR |
| Licencja | MIT |

## Zakres tłumaczeń

| Plik | Obszar | Liczba kluczy |
|------|--------|---------------|
| `locales/pl.desktop.yaml` | Hermes Desktop (aplikacja Electron) | 7480 / 7480 (100% katalogu) |
| `locales/pl.tui.yaml` | TUI (interfejs terminalowy) | 1277 |
| `locales/pl.yaml` | Rdzeń: zatwierdzenia, wyświetlanie, gateway, podpowiedzi | 669 |

- Klucze dodane w nowszych wersjach Hermesa spadają na angielski (fallback), a nie na błędne tłumaczenie.
- Wersja zgodna z Hermes v1.0.3. Przy nowszych wydaniach mogą pojawić się nieprzetłumaczone klucze.
- Zasady języka: `docs/GLOSSARY.md` (jeden termin = jedno tłumaczenie), `docs/STYLE.md` (ortografia, interpunkcja, wielkie litery), `docs/QA.md` (lista kontrolna przed wydaniem).

## Instalacja

Wtyczka jest zwykłą wtyczką z `provides_locales`, więc trafia do `~/.hermes/plugins/hermes-lang-pl/`.

### Z GitHuba (zalecane)

```bash
hermes plugins install https://github.com/megavirusx/hermes-lang-pl
hermes config set display.language pl
```

Następnie zrestartuj Hermes Desktop / gateway. Po restarcie w **Settings → General → Language** pojawi się „Polski”.

### Ręcznie

```powershell
git clone https://github.com/megavirusx/hermes-lang-pl "$env:USERPROFILE\.hermes\plugins\hermes-lang-pl"
hermes config set display.language pl
```

Na Linuksie i macOS: `git clone https://github.com/megavirusx/hermes-lang-pl ~/.hermes/plugins/hermes-lang-pl`.
Jeśli Twój Hermes trzyma dane gdzie indziej (np. `%LOCALAPPDATA%\hermes`), użyj tamtejszego katalogu `plugins`.

### Weryfikacja

```bash
hermes plugins list          # powinno pokazać hermes-lang-pl 1.0.3
hermes config get display.language   # powinno zwrócić: pl
```

### Aktualizacja

```bash
hermes plugins upgrade hermes-lang-pl
```

Szczegóły i rozwiązywanie problemów: [`INSTALL_PL.md`](INSTALL_PL.md).

### Instalacja przez agenta Hermes

Agent Hermes może pobrać i zainstalować pakiet samodzielnie. Wystarczy mu wskazać instrukcję: [`AGENT_INSTALL.md`](AGENT_INSTALL.md) (surowy adres: `https://raw.githubusercontent.com/megavirusx/hermes-lang-pl/main/AGENT_INSTALL.md`).

## Walidacja

```bash
pip install pyyaml
python tools/validate.py
python tools/coverage.py --en <en.desktop.yaml z repo Hermes> --pl locales/pl.desktop.yaml
hermes plugins validate ./hermes-lang-pl
```

## Kontrybucja

Zacznij od `docs/GLOSSARY.md` (obowiązkowy) i `docs/PLAN.md`. Zgłoszenia błędów tłumaczeń: zakładka Issues.

## Licencja

MIT, zobacz `LICENSE`.
