// drehrad.js: das Drehrad wie beim Wecker auf dem iPhone.
// Jede Spalte ist eine lange Liste, die man schiebt und die auf einer Zeile einrastet.

const ZEILE = 38;  // Höhe einer Zeile in Pixeln, wie in css/style.css

// spalten: [{ name, werte: [{ wert, text }], start, einheit }]
// beiAenderung bekommt die gewählten Werte aller Spalten
function drehrad(spalten, beiAenderung) {
  const rolle = element("div", "", "rolle");
  const gewaehlt = spalten.map((s) => Math.max(0, s.werte.findIndex((w) => w.wert === s.start)));

  const listen = spalten.map((s, nummer) => {
    const liste = element("div", "", "spalte");
    liste.append(...s.werte.map((w) => element("div", w.text)));
    liste.tabIndex = 0;
    liste.setAttribute("role", "spinbutton");
    liste.setAttribute("aria-label", s.name);
    rolle.append(liste);
    if (s.einheit) rolle.append(element("span", s.einheit, "einheit"));

    const vorlesen = () => liste.setAttribute("aria-valuetext", `${s.werte[gewaehlt[nummer]].text} ${s.einheit ?? ""}`);
    vorlesen();

    // Beim Schieben: Welche Zeile steht gerade in der Mitte?
    liste.onscroll = () => {
      woelben(liste);
      const mitte = Math.min(s.werte.length - 1, Math.max(0, Math.round(liste.scrollTop / ZEILE)));
      if (mitte === gewaehlt[nummer]) return;
      gewaehlt[nummer] = mitte;
      vorlesen();
      beiAenderung(spalten.map((andere, i) => andere.werte[gewaehlt[i]].wert));
    };

    // Antippen einer Zeile und Pfeiltasten gehen auch
    const gehe = (ziel) => liste.scrollTo({ top: ziel * ZEILE, behavior: "smooth" });
    liste.onclick = (e) => { const i = [...liste.children].indexOf(e.target); if (i >= 0) gehe(i); };
    liste.onkeydown = (e) => {
      const schritt = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 }[e.key];
      if (schritt) { e.preventDefault(); liste.scrollTop = (gewaehlt[nummer] + schritt) * ZEILE; }
    };
    return liste;
  });

  // Erst wenn das Rad sichtbar ist, lässt es sich auf den Startwert stellen
  rolle.stellen = () => listen.forEach((liste, i) => { liste.scrollTop = gewaehlt[i] * ZEILE; woelben(liste); });
  return rolle;
}

// Lässt die Zeilen nach oben und unten wegkippen, damit es rund aussieht
function woelben(liste) {
  const mitte = liste.scrollTop / ZEILE;
  const von = Math.max(0, Math.floor(mitte) - 4), bis = Math.min(liste.children.length - 1, Math.ceil(mitte) + 4);
  for (let i = von; i <= bis; i++) {
    const abstand = i - mitte;
    liste.children[i].style.transform = `perspective(400px) rotateX(${-abstand * 20}deg) scale(${1 - Math.abs(abstand) * 0.05})`;
    liste.children[i].style.opacity = Math.max(0.12, 1 - Math.abs(abstand) * 0.36);
  }
}
