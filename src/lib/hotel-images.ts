// Each hotel has 3 image URLs: [main (hero), secondary-1, secondary-2]
// loremflickr.com returns real Flickr-licensed photos filtered by keyword.
// lock= makes each URL deterministic (same keyword + lock = same photo every time).

const LF = (w: number, h: number, keywords: string, lock: number) =>
  `https://loremflickr.com/${w}/${h}/${keywords}?lock=${lock}`;

export const HOTEL_GALLERY: Record<string, [string, string, string]> = {
  "hotel-orus-campestre": [
    "/assets/hotel-orus-campestre.png",
    LF(800, 600, "forest,trees,nature,mountain", 12),
    LF(800, 600, "cabin,interior,cozy,wooden", 13),
  ],
  "hotel-terra-bella": [
    "/assets/hotel-terra-bella.png",
    LF(800, 600, "tent,nature,glamping,outdoor", 22),
    LF(800, 600, "forest,green,nature,misty", 23),
  ],
  "hotel-suite-44": [
    "/assets/hotel-suite-44.png",
    LF(800, 600, "hotel,bedroom,modern,design", 32),
    LF(800, 600, "hotel,lobby,modern,architecture", 33),
  ],
  "hotel-bosanova": [
    "/assets/hotel-bosanova.png",
    LF(800, 600, "forest,trees,birds,nature", 42),
    LF(800, 600, "cabin,wood,nature,eco", 43),
  ],
  "hotel-armon-calarca": [
    "/assets/hotel-armon-calarca.png",
    LF(800, 600, "coffee,flowers,garden,colonial", 52),
    LF(800, 600, "colonial,patio,garden,nature", 53),
  ],
  "hotel-poma-rosa": [
    "/assets/hotel-poma-rosa.png",
    LF(800, 600, "garden,flowers,patio,colonial", 62),
    LF(800, 600, "boutique,hotel,interior,design", 63),
  ],
  "hotel-novus-colores": [
    "/assets/hotel-novus-colores.png",
    LF(800, 600, "hotel,room,modern,clean", 72),
    LF(800, 600, "hotel,corridor,modern,architecture", 73),
  ],
  "hotel-zona-franca": [
    "/assets/hotel-zona-franca.png",
    LF(800, 600, "hotel,meeting,business,modern", 82),
    LF(800, 600, "hotel,pool,modern,urban", 83),
  ],
  "hotel-santo-tomas": [
    "/assets/hotel-santo-tomas.png",
    LF(800, 600, "colonial,architecture,historic,patio", 92),
    LF(800, 600, "hotel,interior,colonial,courtyard", 93),
  ],
  "hotel-spa-tierra-grata": [
    "/assets/hotel-spa-tierra-grata.png",
    LF(800, 600, "spa,treatment,relax,wellness", 102),
    LF(800, 600, "pool,thermal,water,nature,mountains", 103),
  ],
  "hotel-manchester-bello": [
    "/assets/hotel-manchester-bello.png",
    LF(800, 600, "hotel,lobby,conference,business", 112),
    LF(800, 600, "hotel,pool,terrace,urban", 113),
  ],
  "hotel-aero-santafe": [
    "/assets/hotel-aero-santafe.png",
    LF(800, 600, "hotel,reception,modern,lobby", 122),
    LF(800, 600, "hotel,room,business,clean,modern", 123),
  ],
  "hotel-el-tesoro": [
    "/assets/hotel-el-tesoro.png",
    LF(800, 600, "pool,water,tropical,vacation", 132),
    LF(800, 600, "resort,beach,tropical,relax", 133),
  ],
  "hotel-ceo": [
    "/assets/hotel-ceo.png",
    LF(800, 600, "hotel,room,luxury,city,view", 142),
    LF(800, 600, "hotel,skyline,city,modern,view", 143),
  ],
  "hotel-history": [
    "/assets/hotel-history.png",
    LF(800, 600, "gallery,art,interior,culture,museum", 152),
    LF(800, 600, "library,books,culture,historic", 153),
  ],
  "hotel-novus-laureles": [
    "/assets/hotel-novus-laureles.png",
    LF(800, 600, "hotel,bedroom,design,modern,minimal", 162),
    LF(800, 600, "hotel,lobby,modern,design,coworking", 163),
  ],
  "hotel-boutique-obelisco": [
    "/assets/hotel-boutique-obelisco.png",
    LF(800, 600, "rooftop,terrace,city,luxury,bar", 172),
    LF(800, 600, "boutique,hotel,interior,luxury,design", 173),
  ],
  "veroni": [
    "/assets/hotel-veroni.png",
    LF(800, 600, "beach,sea,caribbean,tropical,palm", 192),
    LF(800, 600, "resort,pool,sea,luxury,tropical", 193),
  ],
  "kamu-taganga": [
    LF(1200, 800, "beach,bungalow,ocean,snorkel,tropical,bay", 201),
    LF(800, 600, "beach,ocean,snorkeling,tropical,sea", 202),
    LF(800, 600, "bungalow,sea,tropical,bay,boat", 203),
  ],
  "mantra-santa-marta": [
    LF(1200, 800, "colonial,boutique,hotel,pool,caribbean", 211),
    LF(800, 600, "colonial,patio,pool,caribbean,design", 212),
    LF(800, 600, "boutique,hotel,interior,tropical,colonial", 213),
  ],
  "bali-poblado": [
    "/assets/hotel-bali-poblado.png",
    LF(800, 600, "zen,garden,bamboo,tropical,peace", 222),
    LF(800, 600, "pool,tropical,yoga,garden,zen", 223),
  ],
  "hotel-7-laureles": [
    LF(1200, 800, "minimalist,hotel,design,room,interior,modern", 231),
    LF(800, 600, "minimalist,room,design,hotel,clean", 232),
    LF(800, 600, "hotel,art,design,interior,minimal", 233),
  ],
  "quinta-avenida-laureles": [
    "/assets/hotel-quinta-avenida.png",
    LF(800, 600, "pool,terrace,modern,apartment,urban", 242),
    LF(800, 600, "bbq,terrace,rooftop,outdoor,modern", 243),
  ],
  "nacar-valledupar": [
    LF(1200, 800, "luxury,hotel,pool,tropical,boutique,resort", 251),
    LF(800, 600, "luxury,pool,tropical,resort,hotel", 252),
    LF(800, 600, "hotel,suite,luxury,tropical,modern", 253),
  ],
  "coral-boutique": [
    LF(1200, 800, "beach,ocean,boutique,tropical,resort,caribbean", 261),
    LF(800, 600, "ocean,beach,tropical,resort,sea", 262),
    LF(800, 600, "boutique,hotel,sea,caribbean,tropical", 263),
  ],
};

// Destino hero images
export const DESTINO_IMAGES: Record<string, string> = {
  medellin:      "/assets/destino-medellin.png",
  rionegro:      "/assets/destino-rionegro.png",
  "santa-marta": "/assets/destino-santa-marta.png",
  valledupar:    "/assets/destino-valledupar.png",
  "eje-cafetero":"/assets/destino-eje-cafetero.png",
};

// Single card thumbnail (first image from gallery)
export function getHotelCardImage(slug: string): string {
  return HOTEL_GALLERY[slug]?.[0] ?? LF(800, 500, "hotel,luxury,room", 99);
}

// Full gallery (3 images)
export function getHotelGallery(slug: string): [string, string, string] {
  return HOTEL_GALLERY[slug] ?? [
    LF(1200, 800, "hotel,luxury,room", 99),
    LF(800, 600, "hotel,interior,design", 98),
    LF(800, 600, "hotel,pool,modern", 97),
  ];
}

// Destino hero image
export function getDestinoImage(slug: string): string {
  return DESTINO_IMAGES[slug] ?? LF(1400, 700, "city,colombia,travel", 300);
}
