// foto.js: das Foto vom eigenen Rad.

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
