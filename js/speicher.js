// speicher.js: merkt sich Fahrten und Foto auf diesem Gerät.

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
