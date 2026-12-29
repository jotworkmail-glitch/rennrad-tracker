![Der Rennrad-Tracker auf dem Handy, mit erfundenen Beispielfahrten](bilder/titelbild.png)

[![Prüfung](https://github.com/jotworkmail-glitch/rennrad-tracker/actions/workflows/pruefen.yml/badge.svg)](https://github.com/jotworkmail-glitch/rennrad-tracker/actions/workflows/pruefen.yml)

# Rennrad-Tracker

**[Seite öffnen](https://jotworkmail-glitch.github.io/rennrad-tracker/)** und losfahren. Ohne Konto, ohne Installation, ohne Werbung.

## Was er kann

- **Die Woche auf einen Blick:** Kilometer groß, dazu Säulen für die letzten acht Wochen
- **Drehen statt tippen:** Tag, Strecke und Dauer stellt man am Drehrad ein, wie beim Wecker
- **Rechnet mit:** Das Durchschnittstempo steht sofort da
- **Freiwillig mehr:** Höhenmeter und durchschnittliche Herzfrequenz
- **Das eigene Rad ganz oben:** Foto wählen, fertig
- **Sichern und wiederherstellen:** alle Daten als eine Datei

## Auf das iPhone holen

1. Die Seite in Safari öffnen.
2. Teilen, dann „Zum Home-Bildschirm“.
3. Ab jetzt immer über das Symbol öffnen. Safari und das Symbol führen getrennte Listen.

## Wo die Daten bleiben

Fahrten und Foto liegen nur im Browser auf dem eigenen Gerät, nicht auf GitHub und nicht auf einem Server. Wer die Browserdaten löscht, löscht auch seine Fahrten. Deshalb kann man unter „Daten“ eine Sicherung erstellen.

## Was wo liegt

```text
rennrad-tracker/
├── index.html       Inhalt: Texte und Formular
├── css/             Aussehen: Farben, Schrift, Abstände
├── js/              Verhalten: speichern, rechnen, anzeigen
├── bilder/          Symbol und Titelbild
├── tests/           prüft, ob richtig gerechnet wird
├── docs/            Erklärungen zum Projekt
├── .github/         Vorlagen und automatische Prüfung
├── CLAUDE.md        Regeln für Claude Code
├── manifest.json    Name und Farben für den Home-Bildschirm
└── README.md        diese Seite
```

Mehr dazu: [Jede Datei erklärt](docs/ordnerstruktur.md) · [So ist der Tracker aufgebaut](docs/aufbau.md) · [Etwas ändern, Schritt für Schritt](docs/mitmachen.md)

## Auf dem eigenen Rechner

`index.html` doppelklicken. Installiert werden muss nichts.
