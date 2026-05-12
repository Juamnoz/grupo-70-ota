import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HotelCard } from "@/components/hotel-card";
import { DESTINOS, getDestinoBySlug, getHotelesByCiudad } from "@/lib/hotels";
import { getDestinoImage } from "@/lib/hotel-images";

export function generateStaticParams() {
  return DESTINOS.map((d) => ({ ciudad: d.slug }));
}

export default async function DestinoPage({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const destino = getDestinoBySlug(ciudad);
  if (!destino) notFound();

  const hoteles = getHotelesByCiudad(destino.slug);

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 64, minHeight: "100vh" }}>
        {/* Hero */}
        <section style={{ position: "relative", height: 360, overflow: "hidden" }}>
          <Image
            src={getDestinoImage(destino.slug)}
            alt={destino.nombre}
            fill
            priority
            style={{ objectFit: "cover" }}
          />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.8) 100%)",
          }} />
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "32px 24px",
            maxWidth: 1280,
            margin: "0 auto",
            width: "100%",
            left: "50%",
            transform: "translateX(-50%)",
          }}>
            <Link href="/hoteles" style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              fontSize: 13, color: "rgba(255,255,255,0.6)", textDecoration: "none",
              marginBottom: 16,
            }}>
              <ArrowLeft size={14} /> Todos los hoteles
            </Link>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <MapPin size={14} style={{ color: "var(--accent)" }} />
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)" }}>
                {destino.region} · Colombia
              </span>
            </div>

            <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.025em", color: "#fff", margin: "0 0 12px" }}>
              {destino.nombre}
            </h1>

            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", maxWidth: 600, lineHeight: 1.6, margin: 0 }}>
              {destino.descripcion}
            </p>
          </div>
        </section>

        {/* Hoteles */}
        <section style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px 80px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--fg-1)", margin: 0 }}>
              {hoteles.length} {hoteles.length === 1 ? "propiedad" : "propiedades"} en {destino.nombre}
            </h2>
            <Link href="/hoteles" style={{
              fontSize: 13, color: "var(--fg-3)", textDecoration: "none",
            }}>
              Ver todos los destinos →
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="destino-hoteles-grid">
            {hoteles.map((hotel) => (
              <HotelCard key={hotel.slug} hotel={hotel} />
            ))}
          </div>

          {hoteles.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--fg-3)" }}>
              <p>No hay hoteles en este destino todavía.</p>
              <Link href="/hoteles" style={{ color: "var(--accent)", textDecoration: "none", marginTop: 12, display: "inline-block" }}>
                Ver todos los hoteles →
              </Link>
            </div>
          )}
        </section>
      </div>

      <Footer />

      <style>{`
        @media (max-width: 1024px) {
          .destino-hoteles-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .destino-hoteles-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
