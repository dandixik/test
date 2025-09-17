# Had (Snake) – jednoduchá webová hra

Jednoduchá implementace klasické hry Had v HTML, CSS a JavaScriptu.

## Spuštění

- Otevřete soubor `index.html` v prohlížeči (Chromium/Chrome, Firefox, Edge).
- Není potřeba žádný build systém ani server.

Tip: Pokud chcete spustit malý lokální server, můžete v adresáři projektu použít Python:

```bash
python3 -m http.server 8000
```

A pak v prohlížeči otevřít `http://localhost:8000`.

## Ovládání

- Šipky nebo WASD: změna směru
- P: pauza/pokračovat
- R: restart hry
- Posuvník „Rychlost“: mění počet herních kroků za sekundu

## Pravidla

- Had se pohybuje po mřížce. Snězte jídlo, abyste vyrostli a získali body.
- Náraz do zdi nebo do vlastního těla znamená konec hry.
- Rekord se ukládá do `localStorage` prohlížeče.

## Struktura projektu

- `index.html` – stránka s plátnem a ovládacími prvky
- `style.css` – vzhled a rozvržení
- `main.js` – herní logika, vykreslování a vstupy

## Licence

MIT