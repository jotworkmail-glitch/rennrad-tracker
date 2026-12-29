// helfer.js: kleine Werkzeuge, die alle anderen Dateien benutzen.

// Kurzschreibweise: $("km") holt das Element mit der id "km" aus index.html.
const $ = (id) => document.getElementById(id);

// Eingabe in eine Zahl verwandeln. Komma und Punkt sind beide erlaubt, leer ergibt null.
function eingabe(id) {
  const text = $(id).value.trim().replace(",", ".");
  return text === "" ? null : Number(text);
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
