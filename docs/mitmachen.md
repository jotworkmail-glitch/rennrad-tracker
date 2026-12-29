# Etwas ändern, Schritt für Schritt

```mermaid
gitGraph
  commit id: "Stand auf main"
  branch meine-aenderung
  commit id: "ändern"
  commit id: "nachbessern"
  checkout main
  merge meine-aenderung id: "Merge"
```

1. **Issue** anlegen: Was soll sich ändern und warum?
2. **Branch** anlegen: eine eigene Arbeitskopie
3. Ändern lassen, ansehen, **Commit** und **Push**
4. **Pull Request** öffnen
5. Der andere sieht es sich an und gibt frei
6. **Merge:** Kurz darauf ist die Änderung auf der Seite
