# Rennrad-Tracker

Eine kleine Webseite, auf der man Rennradfahrten einträgt und sieht, wie viel man pro Woche gefahren ist.

**Stand:** Die App ist fertig zum Ausprobieren. Als Nächstes kommt sie auf GitHub.

## Was die Seite kann

- [x] Fahrt eintragen: Datum, Kilometer, Dauer, freiwillig Höhenmeter und durchschnittliche Herzfrequenz
- [x] Durchschnittstempo automatisch ausrechnen
- [x] Kilometer dieser Woche und der letzten acht Wochen zeigen
- [x] Fahrten als Liste zeigen, ändern und löschen
- [x] Foto vom eigenen Rad ganz oben
- [x] Daten sichern und wiederherstellen

## Was in welcher Datei steht

| Datei | Wofür sie da ist |
| --- | --- |
| `index.html` | **Inhalt:** Überschriften, Texte, Formular |
| `style.css` | **Aussehen:** Farben, Schrift, Abstände |
| `app.js` | **Verhalten:** speichern, rechnen, anzeigen |
| `icon.png` | Symbol auf dem Home-Bildschirm |
| `manifest.json` | Name und Farben für den Home-Bildschirm |
| `README.md` | Gebrauchsanweisung für Menschen, also diese Seite |
| `CLAUDE.md` | Regeln für Claude Code |
| `.gitignore` | Dateien, die nie auf GitHub landen |

## Auf dem iPhone benutzen

1. Die Seite in Safari öffnen.
2. Teilen, dann „Zum Home-Bildschirm“.
3. Ab jetzt immer über das Symbol öffnen und dort eintragen. Safari und das Symbol führen getrennte Listen.

## Wo die Daten liegen

Fahrten und Foto liegen nur im Browser auf dem eigenen Gerät, nicht auf GitHub und nicht auf einem Server. Wer die Browserdaten löscht, löscht auch seine Fahrten. Deshalb gibt es „Sichern“.

## Starten

Die Datei `index.html` doppelklicken. Installiert werden muss nichts.
