// app.js ist das VERHALTEN der Seite: speichern, rechnen, anzeigen.
// Alles nach zwei Schrägstrichen ist ein Kommentar für Menschen.

// Kurzschreibweise: $("km") holt das Element mit der id "km" aus index.html.
const $ = (id) => document.getElementById(id);

// ---------- 1. Speichern ----------
// localStorage ist ein kleiner Speicher im Browser. Er bleibt nach dem Schließen erhalten.

function lesen(name, ersatz) {
  try { return JSON.parse(localStorage.getItem(name)) ?? ersatz; } catch { return ersatz; }
}

function merken(name, wert) {
  try { localStorage.setItem(name, JSON.stringify(wert)); return true; }
  catch { melden("Speichern hat nicht geklappt. Der Speicher ist voll oder gesperrt."); return false; }
}

let fahrten = lesen("fahrten", []);  // alle Fahrten als Liste
let bearbeitet = null;               // die Fahrt, die gerade geändert wird

// ---------- 2. Rechnen ----------

// Zahl schön schreiben: 42.5 wird zu "42,5"
const zahl = (wert, stellen = 1) => wert.toLocaleString("de-DE", { maximumFractionDigits: stellen });

// Datum als Text im Format 2027-01-31, nach der Uhr dieses Geräts
const alsText = (tag) => [tag.getFullYear(), String(tag.getMonth() + 1).padStart(2, "0"), String(tag.getDate()).padStart(2, "0")].join("-");

// Der Montag der Woche, in der ein Datum liegt
function montag(text) {
  const [jahr, monat, tag] = text.split("-").map(Number);
  const datum = new Date(jahr, monat - 1, tag);
  datum.setDate(datum.getDate() - (datum.getDay() + 6) % 7);
  return datum;
}

// Durchschnittstempo: Kilometer geteilt durch Stunden
const tempo = (km, minuten) => km / (minuten / 60);

// 90 Minuten werden zu "1:30 Std."
const dauer = (minuten) => `${Math.floor(minuten / 60)}:${String(minuten % 60).padStart(2, "0")} Std.`;

// Eingabe in eine Zahl verwandeln. Komma und Punkt sind beide erlaubt, leer ergibt null.
function eingabe(id) {
  const text = $(id).value.trim().replace(",", ".");
  return text === "" ? null : Number(text);
}

// ---------- 3. Anzeigen ----------

// Baut ein Element, zum Beispiel <b>42 km</b>
function element(art, text = "", klasse = "") {
  const neu = document.createElement(art);
  neu.textContent = text;
  if (klasse) neu.className = klasse;
  return neu;
}

function zeigen() {
  // Kilometer der letzten acht Wochen zusammenzählen, die aktuelle zuletzt
  const wochen = [];
  for (let zurueck = 7; zurueck >= 0; zurueck--) {
    const start = montag(alsText(new Date()));
    start.setDate(start.getDate() - 7 * zurueck);
    const dabei = fahrten.filter((f) => alsText(montag(f.datum)) === alsText(start));
    wochen.push({ start, dabei, km: dabei.reduce((summe, f) => summe + f.km, 0) });
  }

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

// ---------- 4. Fahrten eintragen, ändern, löschen ----------

function formularLeeren() {
  bearbeitet = null;
  $("formular").reset();
  $("datum").value = alsText(new Date());  // heute ist schon ausgefüllt
  $("formTitel").textContent = "Neue Fahrt";
  $("speichern").textContent = "Fahrt speichern";
  $("abbrechen").hidden = $("fehler").hidden = true;
  $("tempo").textContent = "";
}

// Rechnet beim Tippen das Tempo mit
$("formular").oninput = () => {
  const km = eingabe("km"), minuten = (eingabe("stunden") ?? 0) * 60 + (eingabe("minuten") ?? 0);
  $("tempo").textContent = km > 0 && minuten > 0 ? `Durchschnitt: ${zahl(tempo(km, minuten))} km/h` : "";
};

$("formular").onsubmit = (ereignis) => {
  ereignis.preventDefault();  // die Seite soll dabei nicht neu laden
  const fahrt = {
    id: bearbeitet?.id ?? Date.now(),
    datum: $("datum").value,
    km: eingabe("km"),
    minuten: (eingabe("stunden") ?? 0) * 60 + (eingabe("minuten") ?? 0),
    hoehe: eingabe("hoehe"),
    puls: eingabe("puls"),
  };

  // Eingaben prüfen und verständlich sagen, was fehlt
  const problem = pruefen(fahrt);
  $("fehler").textContent = problem ?? "";
  $("fehler").hidden = !problem;
  if (problem) return;

  const neu = [...fahrten.filter((f) => f.id !== fahrt.id), fahrt];
  if (!merken("fahrten", neu)) return;
  melden(bearbeitet ? "Fahrt geändert." : "Fahrt gespeichert.");
  fahrten = neu;
  formularLeeren();
  zeigen();
};

// Gibt eine Fehlermeldung zurück, oder null, wenn alles stimmt
function pruefen(f) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.datum)) return "Bitte ein Datum wählen.";
  if (f.datum > alsText(new Date())) return "Das Datum liegt in der Zukunft.";
  if (!(f.km > 0 && f.km <= 1500)) return "Bitte die Kilometer als Zahl eingeben, zum Beispiel 42,5.";
  if (!(Number.isInteger(f.minuten) && f.minuten > 0 && f.minuten <= 6000)) return "Bitte die Dauer in ganzen Stunden und Minuten eingeben.";
  if (f.hoehe !== null && !(Number.isInteger(f.hoehe) && f.hoehe >= 0 && f.hoehe <= 20000)) return "Bitte die Höhenmeter als ganze Zahl eingeben.";
  if (f.puls !== null && !(Number.isInteger(f.puls) && f.puls >= 30 && f.puls <= 240)) return "Bitte die Herzfrequenz zwischen 30 und 240 eingeben.";
  return null;
}

function bearbeiten(f) {
  formularLeeren();
  bearbeitet = f;
  $("datum").value = f.datum;
  $("km").value = String(f.km).replace(".", ",");
  $("stunden").value = Math.floor(f.minuten / 60);
  $("minuten").value = f.minuten % 60;
  $("hoehe").value = f.hoehe ?? "";
  $("puls").value = f.puls ?? "";
  $("formTitel").textContent = "Fahrt ändern";
  $("speichern").textContent = "Änderung speichern";
  $("abbrechen").hidden = false;
  $("formular").oninput();
  $("formTitel").scrollIntoView();
}

$("abbrechen").onclick = formularLeeren;

function entfernen(f) {
  const vorher = fahrten;
  const ohne = fahrten.filter((andere) => andere.id !== f.id);
  if (!merken("fahrten", ohne)) return;
  fahrten = ohne;
  if (bearbeitet?.id === f.id) formularLeeren();
  zeigen();
  melden("Fahrt gelöscht.", () => { if (merken("fahrten", vorher)) { fahrten = vorher; zeigen(); } });
}

// ---------- 5. Foto vom Rad ----------

function fotoZeigen(bild) {
  $("foto").hidden = !bild;
  $("zeichnung").toggleAttribute("hidden", !!bild);
  $("fotoText").textContent = bild ? "Foto ändern" : "Foto wählen";
  if (bild) $("foto").src = bild;
}

$("fotoWahl").onchange = async () => {
  const datei = $("fotoWahl").files[0];
  $("fotoWahl").value = "";
  if (!datei) return;
  try {
    // Foto verkleinern, damit es in den Speicher passt. Der Aufnahmeort geht dabei verloren, das ist gewollt.
    const bild = new Image();
    bild.src = URL.createObjectURL(datei);
    await bild.decode();
    const faktor = Math.min(1, 1400 / Math.max(bild.naturalWidth, bild.naturalHeight));
    const flaeche = document.createElement("canvas");
    flaeche.width = Math.round(bild.naturalWidth * faktor);
    flaeche.height = Math.round(bild.naturalHeight * faktor);
    flaeche.getContext("2d").drawImage(bild, 0, 0, flaeche.width, flaeche.height);
    URL.revokeObjectURL(bild.src);
    const klein = flaeche.toDataURL("image/jpeg", 0.82);
    if (merken("foto", klein)) fotoZeigen(klein);
  } catch { melden("Dieses Bild lässt sich nicht öffnen."); }
};

// ---------- 6. Sichern und wiederherstellen ----------

$("sichern").onclick = async () => {
  const inhalt = JSON.stringify({ fahrten, foto: lesen("foto", null) });
  const datei = new File([inhalt], `rennrad-tracker-${alsText(new Date())}.json`, { type: "application/json" });
  try {
    // Auf dem iPhone öffnet sich das Teilen-Menü, sonst lädt der Browser die Datei herunter
    if (navigator.canShare?.({ files: [datei] })) return await navigator.share({ files: [datei] });
  } catch (fehler) { if (fehler.name === "AbortError") return; }
  const link = element("a");
  link.href = URL.createObjectURL(datei);
  link.download = datei.name;
  link.click();
};

$("laden").onchange = async () => {
  const datei = $("laden").files[0];
  $("laden").value = "";
  if (!datei) return;
  try {
    const { fahrten: gesichert, foto } = JSON.parse(await datei.text());
    if (!Array.isArray(gesichert) || gesichert.some((f) => !Number.isFinite(f.id) || pruefen(f))) throw new Error("unbekanntes Format");
    // Vorhandene Fahrten bleiben, fehlende kommen dazu
    const zusammen = [...fahrten, ...gesichert.filter((g) => !fahrten.some((f) => f.id === g.id))];
    if (!merken("fahrten", zusammen)) return;
    const dazu = zusammen.length - fahrten.length;
    fahrten = zusammen;
    if (typeof foto === "string" && foto.startsWith("data:image/jpeg") && !lesen("foto", null) && merken("foto", foto)) fotoZeigen(foto);
    zeigen();
    melden(dazu === 1 ? "1 Fahrt wiederhergestellt." : `${dazu} Fahrten wiederhergestellt.`);
  } catch { melden("Das ist keine Sicherung dieses Trackers."); }
};

// ---------- 7. Start ----------
fotoZeigen(lesen("foto", null));
formularLeeren();
zeigen();
