"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";
import { ArrowRight, Star, MessageCircle } from "lucide-react";
import { HOTELES, TIPOS } from "@/lib/hotels";
import { getHotelCardImage } from "@/lib/hotel-images";

const TIPO_META: Record<string, { color: string; emoji: string }> = {
  glamping:   { color: "#00C853", emoji: "🏕" },
  ejecutivo:  { color: "#4B6FFF", emoji: "💼" },
  boutique:   { color: "#C470F0", emoji: "✦"  },
  vacacional: { color: "#FF7B54", emoji: "🏖" },
  spa:        { color: "#0DD3B3", emoji: "♾"  },
};

const TIPO_EXCERPT: Record<string, string> = {
  glamping:   "Naturaleza sin renunciar al confort. Domos, cabañas y bosques de niebla esperan por ti.",
  ejecutivo:  "Infraestructura completa para el viajero de negocios: fibra, coworking y restaurante.",
  boutique:   "Diseño autoral, carácter propio y experiencias únicas en cada rincón.",
  vacacional: "Piscinas, calor y descanso en familia. Resorts y refugios para desconectar.",
  spa:        "Bienestar profundo, terapias ancestrales y regeneración total en la naturaleza.",
};

function getRepresentativeHotel(tipo: string) {
  return HOTELES.find((h) => h.tipo === tipo);
}

export function TiposCarousel() {
  const scrollRef    = useRef<HTMLDivElement>(null);
  const mobileRef    = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev]       = useState(false);
  const [canNext, setCanNext]       = useState(true);
  const [activeCard, setActiveCard] = useState(0);

  const CARD_W = 240;
  const GAP    = 12;

  /* ── Desktop scroll ── */
  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    return () => el.removeEventListener("scroll", updateArrows);
  }, [updateArrows]);

  /* ── Mobile: detect which card is centered ── */
  useEffect(() => {
    const el = mobileRef.current;
    if (!el) return;
    const fn = () => {
      const cardWidth = 272 + 12; // card + gap
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveCard(idx);
    };
    el.addEventListener("scroll", fn, { passive: true });
    return () => el.removeEventListener("scroll", fn);
  }, []);

  function scroll(dir: 1 | -1) {
    scrollRef.current?.scrollBy({ left: dir * (CARD_W + GAP) * 2, behavior: "smooth" });
  }

  return (
    <section style={{ padding: "64px 0", maxWidth: 1280, margin: "0 auto" }}>

      {/* ══════════════════════════════════════════════════
          DESKTOP layout (≥1024px): texto izquierda + scroll derecha
      ══════════════════════════════════════════════════ */}
      <div className="tipos-desktop" style={{ display: "flex", gap: 40, alignItems: "center", padding: "0 0 0 24px" }}>

        {/* Left copy */}
        <div style={{ flexShrink: 0, width: 280 }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>
            Explorar por tipo
          </p>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", color: "var(--fg-1)", margin: "0 0 14px" }}>
            Cada viaje,<br />
            <span style={{ color: "var(--accent)" }}>su hotel</span>
          </h2>
          <p style={{ fontSize: 13, color: "var(--fg-3)", lineHeight: 1.7, margin: "0 0 28px" }}>
            Cinco categorías, cada una con identidad propia. Encuentra el ambiente que encaja con tu viaje.
          </p>
          <Link href="/hoteles" className="tipos-ver-btn" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 20px", borderRadius: 9999, border: "1px solid var(--border-2)", color: "var(--fg-3)", fontSize: 12, fontWeight: 600, textDecoration: "none", marginBottom: 36, transition: "border-color 200ms, color 200ms" }}>
            Ver todos →
          </Link>
          <div style={{ display: "flex", gap: 8 }}>
            {([[-1, "←"], [1, "→"]] as const).map(([dir, label]) => {
              const enabled = dir === -1 ? canPrev : canNext;
              return (
                <button
                  key={label}
                  onClick={() => scroll(dir)}
                  disabled={!enabled}
                  style={{
                    width: 40, height: 40, borderRadius: "50%",
                    border: `1px solid ${enabled ? "var(--border-strong)" : "var(--border-1)"}`,
                    background: enabled ? "var(--bg-elevated)" : "transparent",
                    color: enabled ? "var(--fg-1)" : "var(--fg-4)",
                    fontSize: 15, cursor: enabled ? "pointer" : "default",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "background 200ms, border-color 200ms",
                  }}
                  onMouseEnter={(e) => { if (enabled) (e.currentTarget as HTMLElement).style.background = "var(--accent-soft)"; }}
                  onMouseLeave={(e) => { if (enabled) (e.currentTarget as HTMLElement).style.background = "var(--bg-elevated)"; }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop image cards scroll */}
        <div ref={scrollRef} style={{ flex: 1, display: "flex", gap: GAP, overflowX: "auto", scrollSnapType: "x mandatory", paddingRight: 24, paddingBottom: 4, scrollbarWidth: "none" }}>
          {TIPOS.map((t, idx) => {
            const count  = HOTELES.filter((h) => h.tipo === t.key).length;
            const hotel  = getRepresentativeHotel(t.key);
            const imgSrc = hotel ? getHotelCardImage(hotel.slug) : "";
            const accent = TIPO_META[t.key]?.color ?? "var(--accent)";

            return (
              <Link
                key={t.key}
                href={`/hoteles?tipo=${t.key}`}
                style={{ flexShrink: 0, width: CARD_W, height: 360, borderRadius: 16, overflow: "hidden", position: "relative", display: "block", textDecoration: "none", scrollSnapAlign: "start", border: "1px solid var(--border-1)", transition: "border-color 220ms, box-shadow 220ms" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${accent}55`;
                  el.style.boxShadow   = `0 0 0 1px ${accent}30`;
                  const img = el.querySelector(".tipo-img") as HTMLElement;
                  if (img) img.style.transform = "scale(1.06)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border-1)";
                  el.style.boxShadow   = "none";
                  const img = el.querySelector(".tipo-img") as HTMLElement;
                  if (img) img.style.transform = "scale(1)";
                }}
              >
                <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                  <Image src={imgSrc} alt={t.label} fill sizes="240px" className="tipo-img" style={{ objectFit: "cover", transition: "transform 600ms var(--ease-out)" }} />
                </div>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(7,14,9,0.94) 0%, rgba(7,14,9,0.15) 55%, transparent 100%)" }} />
                <div style={{ position: "absolute", top: 14, left: 14, padding: "4px 10px", borderRadius: 9999, background: "rgba(7,14,9,0.55)", backdropFilter: "blur(8px)", border: `1px solid ${accent}40`, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accent }}>
                  {count} hoteles
                </div>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 18px 20px" }}>
                  <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: "#fff", margin: "0 0 5px", lineHeight: 1.1 }}>
                    {t.label}
                  </h3>
                  <p style={{ fontSize: 11, color: "rgba(237,255,244,0.55)", margin: 0, lineHeight: 1.45 }}>
                    {t.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          MOBILE layout (<1024px): header compacto + post cards
      ══════════════════════════════════════════════════ */}
      <div className="tipos-mobile">

        {/* Header compacto */}
        <div style={{ padding: "0 20px 24px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>
              Explorar por tipo
            </p>
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 26, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", color: "var(--fg-1)", margin: 0 }}>
              Cada viaje,{" "}
              <span style={{ color: "var(--accent)" }}>su hotel</span>
            </h2>
          </div>
          <Link href="/hoteles" style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 5, padding: "8px 14px", borderRadius: 9999, border: "1px solid var(--border-2)", color: "var(--fg-3)", fontSize: 12, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>
            Ver todos →
          </Link>
        </div>

        {/* Scroll horizontal de post-cards */}
        <div
          ref={mobileRef}
          style={{
            display: "flex",
            gap: 12,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            padding: "4px 20px 20px 24px",
            scrollPaddingLeft: 24,
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {TIPOS.map((t, idx) => {
            const count   = HOTELES.filter((h) => h.tipo === t.key).length;
            const meta    = TIPO_META[t.key];
            const accent  = meta?.color ?? "#00C853";
            const emoji   = meta?.emoji ?? "🏨";
            const excerpt = TIPO_EXCERPT[t.key] ?? t.description;
            const isActive = idx === activeCard;
            const hotel   = getRepresentativeHotel(t.key);
            const imgSrc  = hotel ? getHotelCardImage(hotel.slug) : "";

            return (
              <Link
                key={t.key}
                href={`/hoteles?tipo=${t.key}`}
                style={{
                  flexShrink: 0,
                  width: 272,
                  height: 340,
                  borderRadius: 18,
                  border: `1.5px solid ${isActive ? "#4B6FFF" : "var(--border-1)"}`,
                  boxShadow: isActive ? "0 0 0 3px rgba(75,111,255,0.18)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  textDecoration: "none",
                  scrollSnapAlign: "start",
                  transition: "border-color 250ms, box-shadow 250ms",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* Imagen de fondo */}
                <Image
                  src={imgSrc}
                  alt={t.label}
                  fill
                  sizes="272px"
                  style={{ objectFit: "cover" }}
                />

                {/* Degradado: imagen visible arriba → sólido abajo */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(
                    to bottom,
                    rgba(7,14,9,0.08)  0%,
                    rgba(7,14,9,0.35)  38%,
                    rgba(7,14,9,0.82)  58%,
                    rgba(7,14,9,0.97)  72%,
                    rgba(7,14,9,1.00) 100%
                  )`,
                }} />

                {/* Header flotante — sobre la imagen */}
                <div style={{
                  position: "absolute",
                  top: 14,
                  left: 14,
                  right: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: `${accent}30`,
                      border: `1.5px solid ${accent}80`,
                      backdropFilter: "blur(8px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 15,
                      flexShrink: 0,
                    }}>
                      {emoji}
                    </div>
                    <div>
                      <p style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(237,255,244,0.55)", margin: 0, lineHeight: 1 }}>
                        Tipo de hotel
                      </p>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.3 }}>
                        {t.label}
                      </p>
                    </div>
                  </div>
                  <div style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "rgba(7,14,9,0.50)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(237,255,244,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <ArrowRight size={13} style={{ color: "rgba(237,255,244,0.80)" }} />
                  </div>
                </div>

                {/* Contenido inferior — sobre el área sólida */}
                <div style={{ position: "relative", zIndex: 1, padding: "0 14px 14px" }}>
                  <p style={{ fontSize: 12, color: "rgba(237,255,244,0.65)", margin: "0 0 10px", lineHeight: 1.55 }}>
                    {excerpt}
                  </p>

                  {/* Count badge */}
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "3px 9px",
                    borderRadius: 9999,
                    background: `${accent}18`,
                    border: `1px solid ${accent}40`,
                    fontSize: 10,
                    fontWeight: 700,
                    color: accent,
                    marginBottom: 12,
                  }}>
                    {count} propiedades
                  </span>

                  {/* Divider */}
                  <div style={{ height: 1, background: "rgba(237,255,244,0.08)", marginBottom: 10 }} />

                  {/* Actions */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      type="button"
                      onClick={(e) => e.preventDefault()}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "6px 16px",
                        borderRadius: 9999,
                        background: "var(--accent-soft)",
                        border: "1px solid var(--accent-soft-border)",
                        color: "var(--accent)",
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                        fontFamily: "Sora, sans-serif",
                      }}
                    >
                      <Star size={12} style={{ fill: "var(--accent)" }} />
                      Guardar
                    </button>
                    <button
                      type="button"
                      onClick={(e) => e.preventDefault()}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 32,
                        height: 32,
                        borderRadius: 9999,
                        background: "rgba(237,255,244,0.07)",
                        border: "1px solid rgba(237,255,244,0.12)",
                        cursor: "pointer",
                      }}
                    >
                      <MessageCircle size={14} style={{ color: "rgba(237,255,244,0.55)" }} />
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Dots indicadores */}
        <div style={{ display: "flex", gap: 5, justifyContent: "center", paddingBottom: 8 }}>
          {TIPOS.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === activeCard ? 20 : 4,
                height: 4,
                borderRadius: 9999,
                background: i === activeCard ? "var(--accent)" : "var(--border-2)",
                transition: "width 350ms cubic-bezier(0.34,1.56,0.64,1), background 300ms",
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        .tipos-ver-btn:hover { border-color: var(--border-strong) !important; color: var(--fg-1) !important; }

        /* Show/hide by breakpoint */
        .tipos-desktop { display: flex; }
        .tipos-mobile  { display: none; }

        @media (max-width: 1023px) {
          .tipos-desktop { display: none !important; }
          .tipos-mobile  { display: block !important; }
        }

        /* Hide scrollbar on mobile scroll */
        .tipos-mobile > div::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
