// sicherung.js: Daten als Datei sichern und wiederherstellen.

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
