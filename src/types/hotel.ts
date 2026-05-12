export type HotelTipo = "glamping" | "ejecutivo" | "boutique" | "vacacional" | "spa";

export type HotelCiudad =
  | "medellin"
  | "santa-marta"
  | "valledupar"
  | "rionegro"
  | "eje-cafetero";

export interface Hotel {
  slug: string;
  nombre: string;
  zona: string;
  ciudad: string;
  ciudadSlug: HotelCiudad;
  tipo: HotelTipo;
  estrellas: number;
  precioPorNoche: number;
  descripcionCorta: string;
  descripcion: string;
  amenities: string[];
  imageSeed: string;
  destacado: boolean;
  tags: string[];
}

export interface Destino {
  slug: HotelCiudad;
  nombre: string;
  descripcion: string;
  imageSeed: string;
  hotelCount: number;
  region: string;
}
