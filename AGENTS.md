# AGENTS.md

Tento soubor definuje pravidla pro AI agenty pracující v tomto repozitáři.

## 1) Pracovní režim
- Před editací vždy vytvoř krátký **PLAN** (max 5 odrážek).
- Odpovědi drž stručné: primárně **diffy / příkazy / výsledky**.
- Při běhu v auto režimu zakonči odpověď krátkou informací, jaký model byl použit.
- Vždy odpovídej v češtině.

## 2) Struktura projektu a soubory
- Zdrojové soubory patří pouze do: `apps/web`, `services/api`, `packages/shared`.
- Nevytvářej nové top-level složky.
- Před vytvořením neexistujícího souboru si vyžádej potvrzení (pokud uživatel výslovně nepožádá o vytvoření).

## 3) Příkazy a kompatibilita
- V shell příkazech se vyhýbej `&&`; používej oddělené příkazy nebo npm skripty.
- Preferuj cross-platform npm skripty pro `build`, `lint`, `test`.

## 4) Závislosti a verze
- Respektuj lockfile.
- Nové závislosti navrhuj s přesnou verzí (exact semver) a krátkým zdůvodněním.

## 5) Databáze a data
- Nikdy neprováděj drop/reset databáze bez explicitního schválení.
- Migrace generuj s náhledem (preview), ne auto-apply.

## 6) ENV a secrets
- Nečti ani nekopíruj `.env` soubory bez potřeby.
- Chybějící klíče si vyžádej od uživatele.

## 7) Layout, auth, refaktoring
- Respektuj existující layout/auth vzory.
- Nedělej nevyžádané refaktory.

## 8) Lint a opravy
- Nekomentuj ani nemaž funkční kód jen kvůli lintu.
- Lint chyby opravuj minimálně a cíleně; config změny pouze pokud jsou vhodnější.

## 9) Build-break triage
- V jednom patchi oprav všechny související problémy v dotčeném souboru.
- Podobné opravy napříč soubory seskup do jednoho commitu.

## 10) Testy, dočasné soubory, úklid
- Nevytvářej scaffold testů, pokud to uživatel výslovně nechce.
- Před dokončením smaž temp/debug soubory.
- Odstraň nepoužité importy a dead code, který jsi přidal.
- Nepřidávej „komentovanou historii“ v kódu; používej VCS.
