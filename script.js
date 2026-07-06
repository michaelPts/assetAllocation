// ============================================================
// Gemeinsame Logik fuer index.html und assets.html
// Wird auf beiden Seiten per <script src="script.js"> eingebunden.
// ============================================================

// Eigener, eindeutiger Schluessel fuer localStorage.
// Der Praefix "assets_" verhindert Kollisionen mit anderen Apps,
// falls diese Seite spaeter mal unter derselben Adresse liegt.
const SPEICHER_SCHLUESSEL = "assets_daten";

// Feste Farbpalette fuer die Tortenstuecke / Legenden-Punkte.
// Reicht ein Asset mehr Farben aus, wiederholt sich die Palette einfach.
const FARBEN = [
  "#4C6EF5", // Blau
  "#12B886", // Gruen
  "#F59F00", // Orange
  "#E64980", // Pink
  "#7048E8", // Violett
  "#15AABF", // Tuerkis
  "#FA5252", // Rot
  "#82C91E", // Hellgruen
];

// ------------------------------------------------------------
// Daten laden und speichern
// ------------------------------------------------------------

// Liest die Asset-Liste aus dem localStorage.
// Gibt bei fehlenden oder fehlerhaften Daten ein leeres Array zurueck,
// damit die Seite nie abstuerzt.
function ladeAssets() {
  const roh = localStorage.getItem(SPEICHER_SCHLUESSEL);
  if (!roh) {
    return [];
  }
  try {
    const liste = JSON.parse(roh);
    return Array.isArray(liste) ? liste : [];
  } catch (fehler) {
    return [];
  }
}

// Schreibt die Asset-Liste als JSON-Text in den localStorage.
function speichereAssets(liste) {
  localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(liste));
}

// ------------------------------------------------------------
// Formatierung
// ------------------------------------------------------------

// Formatiert eine Zahl als deutschen Euro-Betrag, z. B. 12000 -> "12.000,00 €"
function formatEuro(zahl) {
  const text = zahl.toLocaleString("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return text + " €";
}

// Formatiert eine Zahl als Prozentwert mit einer Nachkommastelle, z. B. 60 -> "60,0 %"
function formatProzent(zahl) {
  const text = zahl.toLocaleString("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return text + " %";
}

// ------------------------------------------------------------
// Hilfsfunktionen fuer die Asset-Liste
// ------------------------------------------------------------

// Summe aller Betraege der uebergebenen Asset-Liste.
function berechneGesamtsumme(liste) {
  return liste.reduce((summe, asset) => summe + asset.betrag, 0);
}

// Gibt eine nach Betrag absteigend sortierte Kopie der Liste zurueck
// (groesster Anteil zuerst). Die Original-Liste bleibt unveraendert.
function sortiereNachBetrag(liste) {
  return [...liste].sort((a, b) => b.betrag - a.betrag);
}
