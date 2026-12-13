# Instrukcja dla agenta Hermes: samodzielna instalacja pakietu hermes-lang-pl

Cel: pobrać ten pakiet językowy z GitHuba, zainstalować go w Hermes (Desktop) i ustawić język polski.

- Repozytorium: https://github.com/megavirusx/hermes-lang-pl
- Wersja pakietu: 1.0.3, zgodna z Hermes Agent v1.0.3
- Typ: pakiet językowy (`provides_locales` w `plugin.yaml`), czyste YAML, bez kodu i bez sieci

## Zasady bezpieczeństwa

- Instaluj tylko z adresu powyżej. Nie uruchamiaj żadnych innych skryptów z repozytorium.
- Nie proś użytkownika o tokeny i nie zapisuj żadnych sekretów.
- Przed nadpisaniem istniejącego katalogu `hermes-lang-pl` zrób jego kopię zapasową.

## Krok 1. Sprawdź środowisko

```bash
hermes --version          # oczekiwane: Hermes Agent v1.0.3 lub nowszy
hermes plugins list       # czy hermes-lang-pl jest już zainstalowany
```

Jeśli pakiet jest już zainstalowany, przejdź do aktualizacji (krok 2b).

## Krok 2a. Instalacja

```bash
hermes plugins install https://github.com/megavirusx/hermes-lang-pl
```

Jeśli polecenie zawiedzie (brak gita, brak sieci), zainstaluj ręcznie. Katalog `plugins` leży w katalogu domowym Hermesa (`~/.hermes/plugins/`, a na Windowsie bywa to `%LOCALAPPDATA%\hermes\plugins`):

```bash
git clone https://github.com/megavirusx/hermes-lang-pl <katalog-plugins>/hermes-lang-pl
```

Pakiet musi trafić do `plugins/`, nie do `desktop-plugins/`. Ten drugi katalog służy wtyczkom z plikiem `plugin.js`, a pakiet językowy go nie ma.

## Krok 2b. Aktualizacja

```bash
hermes plugins upgrade hermes-lang-pl
```

## Krok 3. Włącz język polski

```bash
hermes config set display.language pl
```

## Krok 4. Zrestartuj

Zmiana języka nie działa na gorąco. Poproś użytkownika o zamknięcie i ponowne uruchomienie Hermes Desktop (oraz gateway, jeśli działa).

## Krok 5. Zweryfikuj

```bash
hermes plugins list                    # powinno pokazać hermes-lang-pl 1.0.3
hermes config get display.language     # powinno zwrócić: pl
hermes plugins validate <katalog-plugins>/hermes-lang-pl
```

W Desktopie: Settings → General → Language → „Polski”.

## Rozwiązywanie problemów

| Objaw | Działanie |
|-------|-----------|
| Pakiet nie jest widoczny w `plugins list` | Sprawdź, czy katalog leży w `plugins/` i zawiera `plugin.yaml`. Uruchom `hermes plugins reload` |
| Język się nie zmienił | Zrestartuj Desktop / gateway |
| Część tekstów po angielsku | To klucze nowsze niż v1.0.3, spadają na angielski (fallback) |
| Błąd ładowania | `hermes doctor` i logi w `~/.hermes/logs/` |

Po zakończeniu zgłoś użytkownikowi, co wykonano i wynik weryfikacji z kroku 5.
