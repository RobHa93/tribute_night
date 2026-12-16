// Kinematischer Hero (Prototyp): alle Stellschrauben an einem Ort.
// false = bisheriger Hero mit dem statischen Foto.
export const ENABLE_CINEMATIC_HERO = true;

export const CINEMATIC = {
  // Scroll-Übergang; der Fortschritt läuft von 0 (oben) bis 1 (Hero ganz weggescrollt)
  stageZoom: 0.12, // Bühne wird um bis zu 12 % grösser ("Kamera fährt hinein")
  crowdZoom: 0.25, // Publikum wächst stärker als die Bühne und wirkt dadurch näher
  crowdShift: 14, // Publikum rutscht um bis zu 14 % seiner Höhe nach unten
  contentShift: -90, // Text gleitet um bis zu 90 px nach oben weg
  blackout: 0.75, // wie stark die Szene am Ende ins Schwarz übergeht

  // Dauerhafte Atmosphäre, auch ohne Scrollen
  beamOpacity: 1,
  beamSwingDeg: 5, // Schwenk der Lichtkegel nach links und rechts
  fogOpacity: 0.55,
  fogSeconds: 24, // Dauer einer Nebelbewegung in eine Richtung
  glowSeconds: 7, // Dauer eines Helligkeitswechsels der Bühne

  // Auf dem Handy: weniger Bewegung, keine Lichtkegel
  mobileIntensity: 0.4,
};

// Lichtkegel von den Deckenscheinwerfern; x in % der Breite, Winkel zeigt zur Bühnenmitte
export const BEAMS = [
  { x: 30, angle: -16, seconds: 11, delay: 0 },
  { x: 40, angle: -7, seconds: 14, delay: -4 },
  { x: 60, angle: 7, seconds: 12, delay: -7 },
  { x: 71, angle: 16, seconds: 15, delay: -2 },
];
