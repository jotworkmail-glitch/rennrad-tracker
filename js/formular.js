// formular.js: Fahrten eintragen, ändern und löschen.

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
