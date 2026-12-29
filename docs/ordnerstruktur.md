# Was in welchem Ordner liegt

```text
rennrad-tracker/
├── index.html                  Inhalt: Boxen, Seiten, Knöpfe
├── manifest.json               Name und Farben für den Home-Bildschirm
├── README.md                   Startseite des Projekts auf GitHub
├── CLAUDE.md                   Regeln für Claude Code
├── .gitignore                  Dateien, die nie auf GitHub landen
│
├── css/                        AUSSEHEN
│   └── style.css               Farben, Ränder, Abstände, Drehrad
│
├── js/                         VERHALTEN, je Datei eine Aufgabe
│   ├── helfer.js               kleine Werkzeuge für alle anderen
│   ├── speicher.js             merkt sich Fahrten und Foto
│   ├── rechnen.js              Tempo, Wochen, Prüfung der Angaben
│   ├── anzeige.js              füllt die Seiten mit Zahlen
│   ├── drehrad.js              das Drehrad wie beim Wecker
│   ├── formular.js             Fahrt eintragen, ändern, löschen
│   ├── foto.js                 Foto vom eigenen Rad
│   ├── sicherung.js            Sicherung erstellen und einspielen
│   └── start.js                bringt alles in Gang
│
├── bilder/
│   ├── icon.png                Symbol auf dem Home-Bildschirm
│   └── titelbild.png           Bild oben auf der GitHub-Seite
│
├── tests/
│   └── rechnen.test.js         prüft, ob richtig gerechnet wird
│
├── docs/                       ERKLÄRUNGEN
│   ├── ordnerstruktur.md       diese Seite
│   ├── aufbau.md               was beim Speichern einer Fahrt passiert
│   └── mitmachen.md            wie man zu zweit etwas ändert
│
└── .github/                    EINSTELLUNGEN FÜR GITHUB
    ├── workflows/pruefen.yml   startet die Tests bei jeder Änderung
    ├── ISSUE_TEMPLATE/idee.md  Vorlage für neue Aufgaben
    └── pull_request_template.md  Vorlage für Änderungsvorschläge
```

## Wo ändere ich was?

| Ich möchte ... | Datei |
| --- | --- |
| eine Farbe oder den Rand ändern | `css/style.css`, ganz oben |
| einen Text ändern | `index.html` |
| ändern, was man pro Fahrt einträgt | `js/formular.js` |
| ändern, wie gerechnet wird | `js/rechnen.js` und dazu `tests/` |
| Claude eine neue Regel geben | `CLAUDE.md` |

## Versteckte Dateien

Namen mit einem Punkt am Anfang blendet der Mac aus. Im Finder zeigt **Cmd + Umschalt + Punkt** sie an.
