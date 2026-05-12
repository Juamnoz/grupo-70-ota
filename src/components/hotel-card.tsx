"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Bookmark, ArrowRight } from "lucide-react";
import type { Hotel } from "@/types/hotel";
import { formatPrecio } from "@/lib/hotels";
import { getHotelCardImage } from "@/lib/hotel-images";

const TIPO_META: Record<string, { color: string; label: string }> = {
  glamping:   { color: "#00C853", label: "Glamping" },
  ejecutivo:  { color: "#4B6FFF", label: "Ejecutivo" },
  boutique:   { color: "#C470F0", label: "Boutique" },
  vacacional: { color: "#FF7B54", label: "Vacacional" },
  spa:        { color: "#0DD3B3", label: "Spa & Wellness" },
};

export function HotelCard({
  hotel,
  index = 0,
}: {
  hotel: Hotel;
  index?: number;
}) {
  const meta = TIPO_META[hotel.tipo] ?? TIPO_META.ejecutivo;

  return (
    <article
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-1)",
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        animation: "slide-up-card 400ms var(--ease-out) both",
        animationDelay: `${index * 70}ms`,
        transition: "border-color 220ms, box-shadow 220ms, transform 220ms",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border-strong)";
        el.style.boxShadow = "0 0 0 1px var(--accent-soft-border), 0 16px 40px rgba(0,0,0,0.5)";
        el.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--border-1)";
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      <Link href={`/hoteles/${hotel.slug}`} style={{ textDecoration: "none", display: "block" }}>

        {/* ── Post header ─── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px 10px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Avatar circle with tipo color */}
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: `${meta.color}22`,
              border: `1.5px solid ${meta.color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <span style={{ fontSize: 13 }}>
                {hotel.tipo === "glamping" ? "🏕" :
                 hotel.tipo === "ejecutivo" ? "💼" :
                 hotel.tipo === "boutique" ? "✦" :
                 hotel.tipo === "spa" ? "♾" : "🏖"}
              </span>
            </div>
            <div>
              <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--fg-4)", margin: 0, lineHeight: 1 }}>
                Propiedad en
              </p>
              <p style={{ fontSize: 12, fontWeight: 600, color: "var(--fg-2)", margin: 0, lineHeight: 1.3 }}>
                {hotel.ciudad}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              padding: "3px 8px",
              borderRadius: 9999,
              background: `${meta.color}18`,
              border: `1px solid ${meta.color}40`,
              fontSize: 10,
              fontWeight: 700,
              color: meta.color,
              letterSpacing: "0.05em",
            }}>
              {meta.label}
            </span>
            <ArrowRight size={14} style={{ color: "var(--fg-4)" }} />
          </div>
        </div>

        {/* ── Image ─── */}
        <div style={{ position: "relative", height: 188, overflow: "hidden", margin: "0 2px" }}>
          <Image
            src={getHotelCardImage(hotel.slug)}
            alt={hotel.nombre}
            fill
            style={{ objectFit: "cover", transition: "transform 600ms var(--ease-out)" }}
            sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }}
          />
          {/* Price pill over image */}
          <div style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            padding: "5px 10px",
            borderRadius: 9999,
            background: "rgba(7,14,9,0.82)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--border-2)",
            display: "flex",
            alignItems: "baseline",
            gap: 3,
          }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--fg-1)", fontFamily: "JetBrains Mono, monospace", fontVariantNumeric: "tabular-nums" }}>
              {formatPrecio(hotel.precioPorNoche)}
            </span>
            <span style={{ fontSize: 10, color: "var(--fg-3)" }}>/noche</span>
          </div>
        </div>

        {/* ── Content ─── */}
        <div style={{ padding: "12px 14px 6px" }}>
          <h3 style={{
            fontSize: 15,
            fontWeight: 700,
            color: "var(--fg-1)",
            margin: "0 0 4px",
            lineHeight: 1.25,
            letterSpacing: "-0.01em",
          }}>
            {hotel.nombre}
          </h3>

          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 8 }}>
            <MapPin size={11} style={{ color: "var(--fg-4)", flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: "var(--fg-4)" }}>
              {hotel.zona} · {hotel.ciudad}
            </span>
          </div>

          <p style={{ fontSize: 12, color: "var(--fg-3)", margin: "0 0 12px", lineHeight: 1.55 }}>
            {hotel.descripcionCorta}
          </p>
        </div>

        {/* ── Actions ─── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 14px 14px",
          borderTop: "1px solid var(--border-1)",
        }}>
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "6px 14px",
              borderRadius: 9999,
              background: "var(--accent-soft)",
              border: "1px solid var(--accent-soft-border)",
              color: "var(--accent)",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "Sora, sans-serif",
              transition: "background 160ms",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,200,83,0.20)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--accent-soft)"; }}
          >
            <Bookmark size={12} />
            Guardar
          </button>

          <span style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            padding: "6px 14px",
            borderRadius: 9999,
            background: "transparent",
            border: "1px solid var(--border-2)",
            color: "var(--fg-3)",
            fontSize: 12,
            fontWeight: 500,
            marginLeft: "auto",
          }}>
            Ver hotel
          </span>
        </div>
      </Link>
    </article>
  );
}
