// formular.js: Fahrten eintragen, ändern und löschen.

let bearbeitet = null;  // die Fahrt, die gerade geändert wird, sonst null
let entwurf = {};       // was im Blatt gerade eingestellt ist
let offen = null;       // welche Zeile aufgeklappt ist

// Liste von Zahlen für ein Drehrad. Ein alter Wert, der nicht hineinpasst, kommt dazu.
function reihe(von, bis, schritt, dazu, schreiben = String) {
  const werte = [];
  for (let n = von; n <= bis; n += schritt) werte.push(n);
  if (dazu != null && !werte.includes(dazu)) { werte.push(dazu); werte.sort((a, b) => a - b); }
  return werte.map((wert) => ({ wert, text: schreiben(wert) }));
}
const KEINE = { wert: null, text: "Keine Angabe" };

// Die Tage für das Datumsrad: heute, gestern und so weiter, zwei Jahre zurück
function tage(dazu) {
  const liste = [];
  for (let zurueck = 0; zurueck < 730; zurueck++) {
    const tag = new Date();
    tag.setDate(tag.getDate() - zurueck);
    liste.unshift({ wert: alsText(tag), text: tagSchreiben(alsText(tag)) });
  }
  if (!liste.some((t) => t.wert === dazu)) liste.unshift({ wert: dazu, text: tagSchreiben(dazu) });
  return liste;
}

// Vorschlag, bei dem ein Rad startet: die letzte Fahrt, sonst 40 Kilometer in 1:30 Stunden
const vorschlag = () => fahrten.reduce((a, b) => (a && a.id > b.id ? a : b), null) ?? { km: 40, minuten: 90 };

// Die fünf Zeilen: was sie zeigen, welches Rad aufgeht und was eine Drehung bewirkt
const ZEILEN = {
  datum: {
    ort: "pflicht", name: "Datum", zeigt: () => tagSchreiben(entwurf.datum),
    rad: () => [{ name: "Tag", werte: tage(entwurf.datum), start: entwurf.datum }],
    setzt: ([datum]) => { entwurf.datum = datum; },
  },
  strecke: {
    ort: "pflicht", name: "Strecke", zeigt: () => entwurf.km === null ? "Wählen" : `${zahl(entwurf.km)} km`,
    rad: () => {
      entwurf.km ??= vorschlag().km;
      const zehntel = Math.round(entwurf.km * 10), ganze = Math.floor(zehntel / 10);
      return [{ name: "Kilometer", werte: reihe(0, 400, 1, ganze), start: ganze }, { name: "Zehntel", werte: reihe(0, 9, 1, null, (n) => `,${n}`), start: zehntel % 10, einheit: "km" }];
    },
    setzt: ([ganze, zehntel]) => { entwurf.km = (ganze * 10 + zehntel) / 10; },
  },
  dauer: {
    ort: "pflicht", name: "Dauer", zeigt: () => entwurf.minuten === null ? "Wählen" : dauer(entwurf.minuten),
    rad: () => {
      entwurf.minuten ??= vorschlag().minuten;
      const stunden = Math.floor(entwurf.minuten / 60);
      return [{ name: "Stunden", werte: reihe(0, 23, 1, stunden), start: stunden, einheit: "Std." }, { name: "Minuten", werte: reihe(0, 59, 1), start: entwurf.minuten % 60, einheit: "Min." }];
    },
    setzt: ([stunden, minuten]) => { entwurf.minuten = stunden * 60 + minuten; },
  },
  hoehe: {
    ort: "freiwillig", name: "Höhenmeter", zeigt: () => entwurf.hoehe === null ? KEINE.text : `${zahl(entwurf.hoehe, 0)} m`,
    rad: () => [{ name: "Höhenmeter", werte: [KEINE, ...reihe(10, 5000, 10, entwurf.hoehe, (n) => zahl(n, 0))], start: entwurf.hoehe }],
    setzt: ([hoehe]) => { entwurf.hoehe = hoehe; },
  },
  puls: {
    ort: "freiwillig", name: "Ø Puls", zeigt: () => entwurf.puls === null ? KEINE.text : String(entwurf.puls),
    rad: () => [{ name: "Durchschnittlicher Puls", werte: [KEINE, ...reihe(80, 200, 1, entwurf.puls)], start: entwurf.puls }],
    setzt: ([puls]) => { entwurf.puls = puls; },
  },
};

// Zeichnet die Zeilen. Unter der offenen Zeile steht ihr Drehrad.
function zeilenZeigen() {
  for (const ort of ["pflicht", "freiwillig"]) {
    const teile = [];
    for (const [schluessel, z] of Object.entries(ZEILEN).filter(([, z]) => z.ort === ort)) {
      const knopf = element("button", z.name, "zeile");
      const rad = offen === schluessel ? drehrad(z.rad(), (werte) => { z.setzt(werte); wert.textContent = z.zeigt(); nachrechnen(); }) : null;
      const wert = element("span", z.zeigt(), "wert");
      knopf.type = "button";
      knopf.id = `zeile-${schluessel}`;
      knopf.setAttribute("aria-expanded", !!rad);
      knopf.onclick = () => { offen = rad ? null : schluessel; zeilenZeigen(); $(knopf.id).focus({ preventScroll: true }); };
      knopf.append(wert);
      teile.push(knopf);
      if (rad) teile.push(rad);
    }
    if (ort === "pflicht") {
      const tempoZeile = element("div", "Ø Tempo", "zeile");
      tempoZeile.style.cursor = "default";
      const wert = element("span", "", "wert");
      wert.id = "tempo";
      tempoZeile.append(wert);
      teile.push(tempoZeile);
    }
    $(ort).replaceChildren(...teile);
  }
  document.querySelectorAll(".rolle").forEach((rolle) => rolle.stellen());
  nachrechnen();
}

// Tempo mitrechnen und den Knopf erst freigeben, wenn Strecke und Dauer stehen
function nachrechnen() {
  const fertig = entwurf.km > 0 && entwurf.minuten > 0;
  $("tempo").textContent = fertig ? `${zahl(tempo(entwurf.km, entwurf.minuten))} km/h` : "–";
  $("speichern").disabled = !fertig;
  $("fehler").hidden = true;
}

function blattOeffnen(f = null) {
  bearbeitet = f;
  entwurf = f ? { ...f } : { id: Date.now(), datum: alsText(new Date()), km: null, minuten: null, hoehe: null, puls: null };
  offen = f ? null : "strecke";
  $("blattTitel").textContent = f ? "Fahrt ändern" : "Neue Fahrt";
  $("loeschen").parentElement.hidden = !f;
  $("blatt").showModal();
  $("blatt").scrollTop = 0;
  zeilenZeigen();
}

$("plus").onclick = () => blattOeffnen();
$("abbrechen").onclick = () => $("blatt").close();
$("blatt").onclick = (e) => { if (e.target === $("blatt") && e.clientY < $("blatt").getBoundingClientRect().top) $("blatt").close(); };

$("speichern").onclick = () => {
  const problem = pruefen(entwurf);
  $("fehler").textContent = problem ?? "";
  $("fehler").hidden = !problem;
  if (problem) return $("fehler").scrollIntoView({ block: "nearest" });

  const neu = [...fahrten.filter((f) => f.id !== entwurf.id), entwurf];
  $("blatt").close();
  if (!merken("fahrten", neu)) return;
  fahrten = neu;
  melden(bearbeitet ? "Fahrt geändert." : "Fahrt gesichert.");
  zeigen();
};

$("loeschen").onclick = () => {
  const vorher = fahrten, ohne = fahrten.filter((f) => f.id !== bearbeitet.id);
  $("blatt").close();
  if (!merken("fahrten", ohne)) return;
  fahrten = ohne;
  zeigen();
  melden("Fahrt gelöscht.", () => { if (merken("fahrten", vorher)) { fahrten = vorher; zeigen(); } });
};
