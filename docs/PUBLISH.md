# Publikacja na GitHub — krok po kroku (ok. 2 minuty)

## Wariant A — przez stronę GitHub (bez terminala, polecany)
1. Wejdź na github.com → New repository.
2. Nazwa: `hermes-lang-pl`, opis: Polish language pack for Hermes Agent.
3. Public, zaznacz: Add README — NIE (README już mamy w paczce).
4. Create repository.
5. Na stronie repo: Add file → Upload files → wgraj CAŁĄ zawartość paczki
   (plugin.yaml, __init__.py, locales/, docs/, tools/, README.md, LICENSE, .gitignore).
6. Commit → gotowe. Adres będzie: https://github.com/TWOJ-LOGIN/hermes-lang-pl

## Wariant B — przez terminal (jeśli masz git i gh)
```bash
cd hermes-lang-pl
git init
git add .
git commit -m "feat: hermes-lang-pl v0.3.0 - Polish language pack (Desktop + TUI)"
gh repo create hermes-lang-pl --public --source=. --remote=origin --push
```

## Wariant C — instalacja u kogoś z Twojego repo
```bash
hermes plugins install https://github.com/TWOJ-LOGIN/hermes-lang-pl
hermes config set display.language pl
# restart Desktop / gateway
```

## Potem: katalog Hermes / Marketplace
Gdy pokrycie Desktop przekroczy ~90%, zgłoś pack do `plugin-catalog`
w repo NousResearch/hermes-agent — dopiero wtedy zadziała instalacja
po samej nazwie `hermes-lang-pl`, bez pełnego URL.

## Czego NIGDY nie rób
- Nie wklejaj tokena GitHub (ghp_...) do czatu, do Meta AI ani do żadnego pliku w repo.
- Nie commituj plików z kluczami API (.env, auth.json, config.yaml z sekretami).
  Ta paczka ich nie zawiera — i tak ma zostać.
