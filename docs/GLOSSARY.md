# Glosariusz PL — obowiązujący w całym packu

Każde odstępstwo od glosariusza to błąd, nie styl. Jeśli angielski termin ma tu polski odpowiednik, używamy polskiego.

| EN | PL | Uwaga |
|---|---|---|
| agent | agent | Nie: asystent. Asystent to rola w czacie, nie byt. |
| skill | umiejętność | W UI zawsze „umiejętność”. W docsach technicznych dopuszczalne „skill”. |
| session | sesja | Nie: konwersacja, gdy chodzi o obiekt sesji. |
| thread | wątek | |
| prompt | polecenie | W UI: „polecenie”. W docsach dopuszczalne „prompt”. |
| provider | dostawca | Nie: provider. |
| gateway | brama | |
| tool | narzędzie | |
| cron / scheduled task | zaplanowane zadanie | |
| workspace | przestrzeń robocza | |
| memory | pamięć | |
| settings | ustawienia | Nie: konfiguracja. Konfiguracja to `config` / plik. |
| chat | czat | |
| send | wyślij / Wyślij | Zależnie od kontekstu: czasownik lub etykieta przycisku. |
| billing | płatności | Nie: rozliczenie. |
| webhook | webhook | Liczba mnoga: webhooki. |
| pets | pupile | Nie: zwierzaki (potoczne). |
| model | model | |
| temperature | temperatura | |

## Odmiana i gramatyka — najczęstsze pułapki

- Liczebniki: „1 wiadomość”, „2 wiadomości”, „5 wiadomości”. Nigdy „1 wiadomości”.
- Klucze z liczbą mnogą, których nie da się wyrazić jednym szablonem (np. `cron.count`), pomijamy celowo — klucz spadnie na angielski, zamiast wyświetlić błędną odmianę.
- Tryb rozkazujący, 2. os. l. poj.: Zapisz, Wybierz, Usuń, Wyślij. Nie: „Proszę zapisać”.
- Forma bezosobowa tam, gdzie UI opisuje stan: „Wyczyszczono”, „Zapisano”, „Wysłano”.
- Nie tłumaczymy: nazw własnych (Hermes, Nous, Telegram), nazw komend slash (`/new`, `/model`, `/help`), flag CLI, adresów URL, placeholderów `{name}` / `{0}`.
- Daty i godziny: format pl-PL, np. 21.11.2026, godz. 14:30.
