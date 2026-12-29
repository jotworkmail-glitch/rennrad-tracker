// anzeige.js: bringt die Fahrten auf den Bildschirm.

function zeigen() {
  const wochen = letzteWochen(fahrten, new Date());

  // Die große Zahl oben
  const jetzt = wochen[7];
  const minuten = jetzt.dabei.reduce((summe, f) => summe + f.minuten, 0);
  $("wocheKm").textContent = zahl(jetzt.km, jetzt.km < 100 ? 1 : 0);
  $("wocheText").textContent = jetzt.dabei.length
    ? `Diese Woche: ${jetzt.dabei.length} ${jetzt.dabei.length === 1 ? "Fahrt" : "Fahrten"}, ${dauer(minuten)}`
    : "Diese Woche noch keine Fahrt";

  // Die Säulen: Die stärkste Woche ist 100 Prozent hoch, alle anderen im Verhältnis dazu
  const hoechste = Math.max(...wochen.map((w) => w.km), 1);
  $("balken").hidden = fahrten.length === 0;
  $("balken").replaceChildren(...wochen.map((w, nummer) => {
    const spalte = element("div", "", nummer === 7 ? "woche jetzt" : "woche");
    const saeule = element("div", "", "saeule");
    saeule.style.height = `${w.km / hoechste * 100}%`;
    spalte.append(element("span", w.km ? zahl(w.km, 0) : ""), saeule, element("span", `${w.start.getDate()}.${w.start.getMonth() + 1}.`));
    return spalte;
  }));

  // Die Liste, neueste Fahrt zuerst
  const sortiert = [...fahrten].sort((a, b) => b.datum.localeCompare(a.datum) || b.id - a.id);
  $("leer").hidden = sortiert.length > 0;
  $("liste").replaceChildren(...sortiert.map(eintrag));
}

// Ein Eintrag in der Liste
function eintrag(f) {
  const [jahr, monat, tag] = f.datum.split("-").map(Number);
  const wann = new Date(jahr, monat - 1, tag).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  const zeile = element("div", "", "fahrt");
  zeile.append(element("b", `${zahl(f.km)} km`), element("span", wann, "leise"));

  // Freiwillige Angaben erscheinen nur, wenn sie eingetragen sind
  const angaben = [dauer(f.minuten), `${zahl(tempo(f.km, f.minuten))} km/h`];
  if (f.hoehe !== null) angaben.push(`${zahl(f.hoehe, 0)} Hm`);
  if (f.puls !== null) angaben.push(`Puls ${f.puls}`);

  const aendern = element("button", "Ändern");
  aendern.onclick = () => bearbeiten(f);
  const loeschen = element("button", "Löschen");
  loeschen.onclick = () => entfernen(f);
  const aktionen = element("div", "", "aktionen");
  aktionen.append(aendern, loeschen);

  const punkt = element("li");
  punkt.append(zeile, element("p", angaben.join(" · "), "leise"), aktionen);
  return punkt;
}
