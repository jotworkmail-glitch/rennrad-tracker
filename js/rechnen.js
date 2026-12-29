// rechnen.js: rechnet und prüft. Fasst die Seite nicht an, deshalb lässt es sich leicht testen.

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

// Kilometer der letzten acht Wochen zusammenzählen, die aktuelle Woche zuletzt
function letzteWochen(alle, heute) {
  const wochen = [];
  for (let zurueck = 7; zurueck >= 0; zurueck--) {
    const start = montag(alsText(heute));
    start.setDate(start.getDate() - 7 * zurueck);
    const dabei = alle.filter((f) => alsText(montag(f.datum)) === alsText(start));
    wochen.push({ start, dabei, km: dabei.reduce((summe, f) => summe + f.km, 0) });
  }
  return wochen;
}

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
