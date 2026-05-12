// GPS coordinates sourced via Nominatim/OSM geocoding from real hotel addresses
export const HOTEL_COORDS: Record<string, [number, number]> = {

  // ── Medellín · Santa Elena (Corregimiento) ────────────────────────────────
  // Oru Hotel Campestre: CRA 2 CALLE 21A SUR 270 · Santa Elena
  "hotel-orus-campestre":    [6.2105, -75.5005],
  // Eco Hotel Terrabella: Cra 35 Este 9b 175 · Santa Elena (via Paisandú)
  "hotel-terra-bella":       [6.2090, -75.4965],

  // ── Medellín · Laureles – Estadio ─────────────────────────────────────────
  // Hotel Suites 44: Cra 70A n 43-75 · Laureles
  "hotel-suite-44":          [6.2596, -75.5861],
  // Hotel Poma Rosa: Tv 74 Circular 1-24 · Laureles
  "hotel-poma-rosa":         [6.2430, -75.5918],
  // Novus Laureles (same zona)
  "hotel-novus-laureles":    [6.2575, -75.5848],
  // Hotel 7 Laureles
  "hotel-7-laureles":        [6.2560, -75.5870],
  // Quinta Avenida Laureles
  "quinta-avenida-laureles": [6.2555, -75.5835],
  // Hotel Boutique Obelisco: Cra 74 #48-37 · frente al Estadio
  "hotel-boutique-obelisco": [6.2607, -75.5900],

  // ── Medellín · El Poblado ─────────────────────────────────────────────────
  "bali-poblado":            [6.2006, -75.5637],
  "osa-nova":                [6.2020, -75.5625],
  "hotel-ceo":               [6.1990, -75.5650],

  // ── Medellín · Centro Histórico ───────────────────────────────────────────
  "hotel-history":           [6.2518, -75.5636],
  "hotel-aero-santafe":      [6.2530, -75.5620],

  // ── Bello · Norte del Área Metropolitana ──────────────────────────────────
  "hotel-manchester-bello":  [6.3350, -75.5583],

  // ── Rionegro · San Antonio de Pereira ─────────────────────────────────────
  // Hotel Bossanova: Cra 55B #22-34 (OSM confirmed: 6.1266, -75.3837)
  "hotel-bosanova":          [6.1266, -75.3837],
  // Rionegro centro
  "hotel-novus-colores":     [6.1547, -75.3741],
  "hotel-zona-franca":       [6.1560, -75.3720],
  "hotel-santo-tomas":       [6.1530, -75.3758],

  // ── Eje Cafetero ──────────────────────────────────────────────────────────
  // Calarcá, Quindío (OSM: 4.5306, -75.6406)
  "hotel-armon-calarca":     [4.5306, -75.6406],
  // Montenegro, Quindío — Finca Hotel Tierra Grata (OSM: 4.5664, -75.7507)
  "hotel-spa-tierra-grata":  [4.5664, -75.7507],

  // ── Santa Marta ───────────────────────────────────────────────────────────
  // Santa Marta ciudad (OSM: 11.2321, -74.1951)
  "veroni":                  [11.2321, -74.1951],
  "mantra-santa-marta":      [11.2295, -74.1975],
  // Taganga (OSM confirmed: 11.2684, -74.1894) — Hotel Kaamu
  "kamu-taganga":            [11.2684, -74.1894],
  // Rodadero / sur de Santa Marta
  "coral-boutique":          [11.1980, -74.2280],

  // ── Valledupar ────────────────────────────────────────────────────────────
  // OSM Valledupar: 10.3431, -73.3758
  "nacar-valledupar":        [10.3431, -73.3758],
  "hotel-el-tesoro":         [10.3450, -73.3740],
};

export const CIUDAD_CENTERS: Record<string, { center: [number, number]; label: string }> = {
  medellin:       { center: [6.2442, -75.5812], label: "Medellín" },
  rionegro:       { center: [6.1500, -75.3780], label: "Rionegro" },
  "eje-cafetero": { center: [4.5480, -75.6900], label: "Eje Cafetero" },
  "santa-marta":  { center: [11.2400, -74.1990], label: "Santa Marta" },
  valledupar:     { center: [10.3431, -73.3758], label: "Valledupar" },
};
