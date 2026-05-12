import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ArrowLeft, Wifi, Coffee, Car, Shield, Dumbbell, Utensils, Waves, TreePine, Wind, Sparkles } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingPanel } from "@/components/booking-panel";
import { HotelCard } from "@/components/hotel-card";
import { HOTELES, getHotelBySlug, getHotelesByCiudad } from "@/lib/hotels";
import { getHotelGallery } from "@/lib/hotel-images";

const TIPO_LABELS: Record<string, string> = {
  glamping:  "Glamping",
  ejecutivo: "Ejecutivo",
  boutique:  "Boutique",
  vacacional:"Vacacional",
  spa:       "Spa & Wellness",
};

const TIPO_COLORS: Record<string, string> = {
  glamping:  "#00C853",
  ejecutivo: "#4DA3FF",
  boutique:  "#FFB020",
  vacacional:"#FF7043",
  spa:       "#CE93D8",
};

const AMENITY_ICONS: Record<string, string> = {
  "Wi-Fi": "wifi",
  "Wi-Fi Giga": "wifi",
  "Wi-Fi giga": "wifi",
  "Wi-Fi empresarial": "wifi",
  "Desayuno incluido": "coffee",
  "Desayuno artesanal": "coffee",
  "Desayuno típico": "coffee",
  "Desayuno buffet 4:30am": "coffee",
  "Estacionamiento": "car",
  "Parqueadero": "car",
  "Valet parking": "car",
  "Gimnasio": "dumbbell",
  "Gym 24h": "dumbbell",
  "Restaurante": "utensils",
  "Piscina": "waves",
  "Piscina infinita": "waves",
  "3 piscinas": "waves",
  "Senderismo": "tree",
  "Spa": "sparkles",
  "Aguas termales": "wind",
};

export function generateStaticParams() {
  return HOTELES.map((h) => ({ slug: h.slug }));
}

export default async function HotelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) notFound();

  const relacionados = getHotelesByCiudad(hotel.ciudadSlug)
    .filter((h) => h.slug !== hotel.slug)
    .slice(0, 3);

  const color = TIPO_COLORS[hotel.tipo] ?? "#00C853";

  const images = getHotelGallery(hotel.slug);

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 64, minHeight: "100vh" }}>
        {/* Back */}
        <div style={{ padding: "20px 24px", maxWidth: 1280, margin: "0 auto" }}>
          <Link href="/hoteles" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 13, color: "var(--fg-3)", textDecoration: "none",
          }}>
            <ArrowLeft size={14} /> Todos los hoteles
          </Link>
        </div>

        {/* Hero gallery */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px 32px" }}>
          <div className="gallery-grid" style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 8,
            height: 480,
            borderRadius: 14,
            overflow: "hidden",
          }}>
            <div style={{ position: "relative", gridRow: "span 2" }}>
              <Image src={images[0]} alt={hotel.nombre} fill style={{ objectFit: "cover" }} priority sizes="60vw" />
            </div>
            <div style={{ position: "relative" }}>
              <Image src={images[1]} alt={hotel.nombre} fill style={{ objectFit: "cover" }} sizes="30vw" />
            </div>
            <div style={{ position: "relative" }}>
              <Image src={images[2]} alt={hotel.nombre} fill style={{ objectFit: "cover" }} sizes="30vw" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="detail-layout" style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px 80px",
          display: "flex",
          gap: 48,
          alignItems: "flex-start",
        }}>
          {/* Left */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{
                  padding: "4px 12px", borderRadius: 9999,
                  border: `1px solid ${color}55`,
                  background: `${color}15`,
                  color: color, fontSize: 12, fontWeight: 600,
                }}>
                  {TIPO_LABELS[hotel.tipo]}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                  {Array.from({ length: hotel.estrellas }).map((_, i) => (
                    <Star key={i} size={12} style={{ color: "#FFB020", fill: "#FFB020" }} />
                  ))}
                </span>
              </div>

              <h1 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 700, letterSpacing: "-0.022em", color: "var(--fg-1)", margin: "0 0 12px" }}>
                {hotel.nombre}
              </h1>

              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <MapPin size={14} style={{ color: "var(--fg-3)" }} />
                <span style={{ fontSize: 14, color: "var(--fg-3)" }}>
                  {hotel.zona}, {hotel.ciudad}
                </span>
              </div>
            </div>

            {/* Description */}
            <div style={{
              padding: "24px",
              borderRadius: 10,
              border: "1px solid var(--border-1)",
              background: "var(--bg-surface)",
              marginBottom: 24,
            }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: "var(--fg-1)", margin: "0 0 12px" }}>Sobre el hotel</h2>
              <p style={{ fontSize: 15, color: "var(--fg-2)", lineHeight: 1.7, margin: 0 }}>
                {hotel.descripcion}
              </p>
            </div>

            {/* Amenities */}
            <div style={{
              padding: "24px",
              borderRadius: 10,
              border: "1px solid var(--border-1)",
              background: "var(--bg-surface)",
              marginBottom: 24,
            }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: "var(--fg-1)", margin: "0 0 16px" }}>Servicios e instalaciones</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                {hotel.amenities.map((a) => (
                  <div key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--fg-2)" }}>
                    <span style={{ color: "var(--accent)", flexShrink: 0, width: 14, height: 14 }}>
                      {AMENITY_ICONS[a] === "wifi" ? <Wifi size={14} /> :
                       AMENITY_ICONS[a] === "coffee" ? <Coffee size={14} /> :
                       AMENITY_ICONS[a] === "car" ? <Car size={14} /> :
                       AMENITY_ICONS[a] === "dumbbell" ? <Dumbbell size={14} /> :
                       AMENITY_ICONS[a] === "utensils" ? <Utensils size={14} /> :
                       AMENITY_ICONS[a] === "waves" ? <Waves size={14} /> :
                       AMENITY_ICONS[a] === "tree" ? <TreePine size={14} /> :
                       AMENITY_ICONS[a] === "sparkles" ? <Sparkles size={14} /> :
                       AMENITY_ICONS[a] === "wind" ? <Wind size={14} /> :
                       <Shield size={14} />}
                    </span>
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {hotel.tags.map((tag) => (
                <span key={tag} style={{
                  padding: "4px 12px",
                  borderRadius: 9999,
                  border: "1px solid var(--border-1)",
                  fontSize: 12,
                  color: "var(--fg-3)",
                }}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Booking panel — Client Component */}
          <div className="booking-panel" style={{ width: 320, flexShrink: 0, position: "sticky", top: 84 }}>
            <BookingPanel hotel={hotel} />
          </div>
        </div>

        {/* Relacionados */}
        {relacionados.length > 0 && (
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px 80px" }}>
            <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: 48, marginBottom: 32 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--fg-1)", margin: 0 }}>
                Más hoteles en {hotel.ciudad}
              </h2>
            </div>
            <div className="relacionados-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {relacionados.map((h) => <HotelCard key={h.slug} hotel={h} />)}
            </div>
          </div>
        )}
      </div>

      <Footer />

      <style>{`
        @media (max-width: 1024px) {
          .detail-layout { flex-direction: column !important; }
          .booking-panel { width: 100% !important; position: static !important; }
          .gallery-grid { height: 300px !important; }
          .relacionados-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .gallery-grid { grid-template-columns: 1fr !important; grid-template-rows: 240px !important; height: auto !important; }
          .gallery-grid > *:not(:first-child) { display: none; }
          .relacionados-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
