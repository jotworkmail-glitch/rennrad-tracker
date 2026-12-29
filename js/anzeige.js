// anzeige.js: bringt die Fahrten auf den Bildschirm und wechselt die Seiten.

const SEITEN = ["uebersicht", "fahrtenSeite", "mehr"];

function seiteZeigen(name) {
  for (const seite of SEITEN) $(seite).hidden = seite !== name;
  for (const knopf of document.querySelectorAll("[data-seite]")) {
    if (knopf.dataset.seite === name) knopf.setAttribute("aria-current", "page");
    else knopf.removeAttribute("aria-current");
  }
  scrollTo(0, 0);
}
for (const knopf of document.querySelectorAll("[data-seite]")) knopf.onclick = () => seiteZeigen(knopf.dataset.seite);

function zeigen() {
  const wochen = letzteWochen(fahrten, new Date());

  // Die Boxen dieser Woche
  const { dabei, km } = wochen[7];
  const summe = (feld) => dabei.reduce((zwischen, f) => zwischen + (f[feld] ?? 0), 0);
  $("wocheKm").textContent = zahl(km, km < 100 ? 1 : 0);
  $("wocheFahrten").textContent = dabei.length;
  $("wocheZeit").textContent = dauer(summe("minuten")).replace(" Std.", "");
  $("wocheHoehe").textContent = zahl(summe("hoehe"), 0);

  // Die Säulen: Die stärkste Woche ist 100 Prozent hoch, alle anderen im Verhältnis dazu
  const hoechste = Math.max(...wochen.map((w) => w.km), 1);
  $("balken").hidden = fahrten.length === 0;
  $("ohneFahrten").hidden = fahrten.length > 0;
  $("balken").replaceChildren(...wochen.map((w, nummer) => {
    const spalte = element("div", "", nummer === 7 ? "woche jetzt" : "woche");
    const saeule = element("div", "", "saeule");
    saeule.style.height = `${w.km / hoechste * 100}%`;
    spalte.append(element("span", w.km ? zahl(w.km, 0) : ""), saeule, element("span", `${w.start.getDate()}.${w.start.getMonth() + 1}.`));
    return spalte;
  }));

  // Die Fahrten: neueste zuerst, je Monat eine Box
  const sortiert = [...fahrten].sort((a, b) => b.datum.localeCompare(a.datum) || b.id - a.id);
  const monate = Map.groupBy ? Map.groupBy(sortiert, (f) => f.datum.slice(0, 7)) : gruppieren(sortiert);
  $("leer").hidden = sortiert.length > 0;
  $("liste").replaceChildren(...[...monate].map(([monat, liste]) => monatsBox(monat, liste)));
}

// Für ältere Geräte, die Map.groupBy noch nicht kennen
function gruppieren(liste) {
  const monate = new Map();
  for (const f of liste) monate.set(f.datum.slice(0, 7), [...(monate.get(f.datum.slice(0, 7)) ?? []), f]);
  return monate;
}

function monatsBox(monat, liste) {
  const [jahr, nummer] = monat.split("-").map(Number);
  const kopf = element("div", "", "monat");
  kopf.append(element("b", new Date(jahr, nummer - 1, 1).toLocaleDateString("de-DE", { month: "long", year: "numeric" })), element("span", `${zahl(liste.reduce((summe, f) => summe + f.km, 0), 0)} km`));
  const box = element("div", "", "gruppe");
  box.append(...liste.map(eintrag));
  const abschnitt = element("section");
  abschnitt.append(kopf, box);
  return abschnitt;
}

// Eine Fahrt in der Liste. Antippen öffnet sie zum Ändern oder Löschen.
function eintrag(f) {
  const angaben = [dauer(f.minuten), `${zahl(tempo(f.km, f.minuten))} km/h`];
  if (f.hoehe !== null) angaben.push(`${zahl(f.hoehe, 0)} Hm`);
  if (f.puls !== null) angaben.push(`Puls ${f.puls}`);

  const links = element("div");
  links.append(element("b", `${zahl(f.km)} km`), element("span", angaben.join(" · ")));
  const knopf = element("button", "", "zeile fahrt");
  knopf.type = "button";
  knopf.append(links, element("span", tagSchreiben(f.datum, false)));
  knopf.onclick = () => blattOeffnen(f);
  return knopf;
}
