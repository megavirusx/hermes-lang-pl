# Zasady stylu — polszczyzna w UI

## 1. Ortografia
Pełne polskie znaki diakrytyczne: ą, ć, ę, ł, ń, ó, ś, ź, ż. Brak znaku to błąd, nie uproszczenie.
„Ó” piszemy tam, gdzie wymaga tego ortografia (np. „który”, „mój”), „u” tam, gdzie jest „u” (np. „usuń” — nie „usóń”).
„Rz” / „ż”: „prześlij”, „urządzenie”, „żądanie”. „Ch” / „h”: „chata” / „historia” — w razie wątpliwości sprawdzamy w słowniku, nie zgadujemy.

## 2. Interpunkcja
- Wielokropek w UI to jeden znak: „…” — nie trzy kropki „...”.
- Zdania w komunikatach kończymy kropką. Etykiety przycisków i tytuły — bez kropki.
- Cudzysłów polski: „tekst”. Nie: "tekst" ani 'tekst' w gotowym UI (w YAML cudzysłów techniczny zostaje).
- Dywiz / myślnik: w zdaniach używamy pauzy „—” ze spacjami, nie dywizu „-”.
- Brak spacji przed znakami: „?”, „!”, „.”, „,”. Spacja po nich — tak.

## 3. Wielkie litery
W UI piszemy zdaniowo: „Nowy czat”, „Zaplanowane zadania”, „Wybierz model”.
WYJĄTKI: nazwy własne (Hermes, Nous), skrótowce (API, URL, TUI).
NIE piszemy Każdego Słowa Wielką Literą jak w angielskim UI.

## 4. Gramatyka i składnia
- Unikamy kalek z angielskiego: nie „Zrób to”, gdy chodzi o „Wykonaj”; nie „Kliknij tutaj”, gdy wystarczy „Wybierz”.
- Strona bierna tylko tam, gdzie jest naturalna: „Zapisano ustawienia” — tak; „Ustawienia zostały zapisane przez system” — nie.
- Podmiot domyślny: „Nie znaleziono.” — tak; „Nie znaleźliśmy.” — nie w UI.
- Zgodność rodzaju i liczby: „Włączona umiejętność” / „Włączony agent” / „Włączone zadanie”.
- Unikamy anglicyzmów, gdy istnieje naturalny polski odpowiednik: „dostawca”, nie „provider”; „narzędzie”, nie „tool”.

## 5. Spójność
Ten sam angielski termin = zawsze to samo polskie tłumaczenie w całym packu (patrz GLOSSARY.md).
Ten sam typ komunikatu = ta sama konstrukcja: błąd: „Wystąpił błąd…”, potwierdzenie: „Czy na pewno chcesz…?”.

## 6. Czego nie tłumaczymy
Nazw własnych, komend slash, flag CLI, adresów URL, placeholderów, nazw kluczy, kodu.
