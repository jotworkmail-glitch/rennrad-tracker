// Prüft die Rechenregeln. Start mit: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInThisContext } = require("node:vm");

// rechnen.js laden und die Funktionen herausholen
const code = readFileSync(join(__dirname, "../js/rechnen.js"), "utf8");
const { tempo, dauer, montag, alsText, letzteWochen, pruefen } = runInThisContext(`(() => { ${code}
  return { tempo, dauer, montag, alsText, letzteWochen, pruefen }; })()`);

const fahrt = (aenderung) => ({ id: 1, datum: "2026-12-29", km: 42.5, minuten: 90, hoehe: null, puls: null, ...aenderung });

test("45 km in 1:30 Std. sind 30 km/h", () => {
  assert.equal(tempo(45, 90), 30);
  assert.equal(dauer(90), "1:30 Std.");
});

test("die Woche beginnt am Montag, auch über den Jahreswechsel", () => {
  assert.equal(alsText(montag("2027-01-03")), "2026-12-28"); // Sonntag
  assert.equal(alsText(montag("2027-01-04")), "2027-01-04"); // Montag
});

test("Kilometer landen in der richtigen Woche", () => {
  const wochen = letzteWochen([fahrt({ km: 40 }), fahrt({ datum: "2027-01-01", km: 60 }), fahrt({ datum: "2026-12-27", km: 25 })], new Date(2027, 0, 2));
  assert.equal(wochen.length, 8);
  assert.equal(wochen[7].km, 100);
  assert.equal(wochen[6].km, 25);
});

test("eine richtige Fahrt wird angenommen, freiwillige Angaben dürfen fehlen", () => {
  assert.equal(pruefen(fahrt({})), null);
  assert.equal(pruefen(fahrt({ hoehe: 410, puls: 142 })), null);
});

test("falsche Angaben werden abgelehnt", () => {
  for (const falsch of [{ km: NaN }, { km: 0 }, { minuten: 0 }, { puls: 300 }, { datum: "2999-01-01" }])
    assert.notEqual(pruefen(fahrt(falsch)), null);
});
