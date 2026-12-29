# CLAUDE.md

Diese Datei liest Claude Code zu Beginn jeder Sitzung.

## Projekt

Kleine Webseite zum Eintragen von Rennradfahrten. Was sie können soll und was in welcher Datei steht: `README.md`.

## Technik

- Nur HTML, CSS und JavaScript, ohne Frameworks und ohne Installation
- Speichern im Browser mit `localStorage`
- Veröffentlicht wird über GitHub Pages

## Regeln

- Inhalt nach `index.html`, Aussehen nach `css/`, Verhalten nach `js/`. Nicht mischen.
- `js/rechnen.js` rechnet nur und fasst die Seite nicht an. Jede neue Rechenregel bekommt einen Test in `tests/`.
- Vor jedem Commit `node --test` ausführen.
- Pro Änderung ein Branch und ein Pull Request, nie direkt auf `main`.
- Nur bauen, was in der `README.md` steht. Neue Ideen erst vorschlagen.
- Texte auf der Seite auf Deutsch.
- Wir programmieren nicht selbst: jede Änderung in einfachen Worten erklären, im Code kurz kommentieren.
- Apple-Stil: Inhalte stehen in Boxen auf schwarzem Grund, Werte stellt man am Drehrad ein.
- Farben: sattes Schwarz, weiße Schrift, dunkelbraune Ränder. Nur das Foto vom Rad ist farbig. Farben nur über die Variablen oben in `css/style.css` ändern.
- Keine Schriften oder Skripte von fremden Servern laden.
- Ändert sich, was die Seite kann, auch die `README.md` anpassen.

## Datenschutz

Dieses Repository ist öffentlich. Echte Fahrten, Gesundheitswerte, Fotos, Adressen, Startpunkte und Passwörter gehören nie in eine Datei oder einen Commit. Beispiele sind erfunden.
