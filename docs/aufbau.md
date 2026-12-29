# So ist der Tracker aufgebaut

Die Seite trennt drei Dinge: **Inhalt** (`index.html`), **Aussehen** (`css/`) und **Verhalten** (`js/`).

## Was beim Speichern einer Fahrt passiert

```mermaid
flowchart LR
  A[Eingabe am Drehrad] --> B{Angaben richtig?}
  B -- nein --> C[Hinweis anzeigen]
  C --> A
  B -- ja --> D[(Speicher im Browser)]
  D --> E[Wochen zusammenzählen]
  E --> F[Große Zahl, Säulen und Liste]
```

| Schritt | Datei |
| --- | --- |
| Eingabe | `js/formular.js` und `js/drehrad.js` |
| Prüfen und Rechnen | `js/rechnen.js` |
| Speichern | `js/speicher.js` |
| Anzeigen | `js/anzeige.js` |

## Warum so viele kleine Dateien?

Jede Datei hat eine Aufgabe. Stimmt das Tempo nicht, liegt der Fehler in `rechnen.js`. Sieht etwas falsch aus, liegt er in `css/style.css`. Außerdem können zwei Personen gleichzeitig arbeiten, ohne dieselbe Datei zu ändern.
