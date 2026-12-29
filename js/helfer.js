// helfer.js: kleine Werkzeuge, die alle anderen Dateien benutzen.

// Kurzschreibweise: $("km") holt das Element mit der id "km" aus index.html.
const $ = (id) => document.getElementById(id);

// Datum schreiben: "Heute", "Gestern" oder "Mo., 28. Dez."
function tagSchreiben(text, mitJahr = true) {
  const heute = new Date(), gestern = new Date();
  gestern.setDate(gestern.getDate() - 1);
  if (text === alsText(heute)) return "Heute";
  if (text === alsText(gestern)) return "Gestern";
  const [jahr, monat, tag] = text.split("-").map(Number);
  const jahrZeigen = mitJahr && jahr !== heute.getFullYear();
  return new Date(jahr, monat - 1, tag).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short", ...(jahrZeigen && { year: "numeric" }) });
}

// Baut ein Element, zum Beispiel <b>42 km</b>
function element(art, text = "", klasse = "") {
  const neu = document.createElement(art);
  neu.textContent = text;
  if (klasse) neu.className = klasse;
  return neu;
}

// Meldung am unteren Rand, auf Wunsch mit "Rückgängig"
let uhr;
function melden(text, zurueck) {
  $("meldung").firstElementChild.textContent = text;
  const knopf = $("meldung").lastElementChild;
  knopf.hidden = !zurueck;
  knopf.onclick = () => { $("meldung").hidden = true; zurueck(); };
  $("meldung").hidden = false;
  clearTimeout(uhr);
  uhr = setTimeout(() => { $("meldung").hidden = true; }, 7000);
}
