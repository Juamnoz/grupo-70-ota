import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SearchBar } from "@/components/search-bar";
import { HotelCard } from "@/components/hotel-card";
import { HeroSlider } from "@/components/hero-slider";
import { TiposCarousel } from "@/components/tipos-carousel";
import { getHotelesDestacados, DESTINOS } from "@/lib/hotels";
import { getDestinoImage } from "@/lib/hotel-images";

const STATS = [
  { value: "25",    label: "Propiedades" },
  { value: "5",     label: "Destinos" },
  { value: "5",     label: "Tipos" },
  { value: "4.7★",  label: "Rating" },
];

const FLOATING_DOTS = [
  { top: "18%", left: "8%",   size: 6, delay: "0s",   dur: "3.8s", opacity: 0.6 },
  { top: "35%", right: "7%",  size: 4, delay: "1.2s", dur: "4.4s", opacity: 0.4 },
  { top: "55%", left: "14%",  size: 5, delay: "0.6s", dur: "3.2s", opacity: 0.5 },
  { top: "22%", right: "20%", size: 3, delay: "2.0s", dur: "5.0s", opacity: 0.35 },
  { top: "70%", right: "12%", size: 4, delay: "0.4s", dur: "4.0s", opacity: 0.45 },
  { top: "12%", left: "38%",  size: 3, delay: "1.8s", dur: "3.6s", opacity: 0.30 },
] as const;

export default function HomePage() {
  const destacados = getHotelesDestacados().slice(0, 6);

  return (
    <>
      <Navbar />

      {/* ━━━ HERO ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 60,
      }}>
        <HeroSlider />

        {/* Floating dots */}
        {FLOATING_DOTS.map((d, i) => (
          <div key={i} style={{
            position: "absolute",
            top: d.top,
            left: "left" in d ? d.left : undefined,
            right: "right" in d ? (d as { right: string }).right : undefined,
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            background: "var(--accent)",
            opacity: d.opacity,
            animation: `float ${d.dur} ${d.delay} ease-in-out infinite`,
            zIndex: 3,
            boxShadow: `0 0 ${d.size * 3}px var(--accent)`,
          }} />
        ))}

        {/* Pulse ring */}
        <div style={{ position: "absolute", top: "18%", left: "8%", width: 6, height: 6, zIndex: 2 }}>
          <div style={{
            position: "absolute",
            inset: "-8px",
            borderRadius: "50%",
            border: "1.5px solid var(--accent)",
            opacity: 0,
            animation: "pulse-ring 2.4s ease-out infinite",
          }} />
        </div>

        {/* Content — left aligned */}
        <div style={{
          position: "relative",
          zIndex: 10,
          padding: "0 24px",
          maxWidth: 1280,
          width: "100%",
          margin: "0 auto",
        }}>
          <div style={{ maxWidth: 620 }}>
            <p style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 20,
              animation: "fade-in 500ms 200ms both",
            }}>
              25 propiedades · Colombia
            </p>

            <p style={{
              fontSize: "clamp(15px, 2.5vw, 18px)",
              fontWeight: 400,
              color: "rgba(237,255,244,0.55)",
              margin: "0 0 6px",
              animation: "city-in 500ms 300ms var(--ease-out) both",
            }}>
              Explora en
            </p>

            <h1 style={{
              fontFamily: "Sora, sans-serif",
              fontSize: "clamp(52px, 10vw, 90px)",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.035em",
              color: "var(--fg-1)",
              margin: "0 0 28px",
              animation: "city-in 600ms 380ms var(--ease-out) both",
            }}>
              Colombia
            </h1>

            <p style={{
              fontSize: "clamp(14px, 2vw, 16px)",
              color: "rgba(237,255,244,0.50)",
              marginBottom: 44,
              lineHeight: 1.7,
              maxWidth: 440,
              animation: "slide-up 500ms 500ms var(--ease-out) both",
            }}>
              Glamping en la niebla, boutiques en Laureles,<br />
              resorts en el Caribe. Una colección curada.
            </p>

            <div style={{ animation: "slide-up 500ms 620ms var(--ease-out) both" }}>
              <SearchBar />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute",
          bottom: 36,
          right: 28,
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          animation: "fade-in 600ms 1400ms both",
        }}>
          <span style={{
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--fg-4)",
            writingMode: "vertical-rl",
          }}>
            scroll
          </span>
          <div style={{
            width: 1,
            height: 44,
            background: "linear-gradient(to bottom, var(--accent), transparent)",
            animation: "float-sm 2s ease-in-out infinite",
          }} />
        </div>
      </section>

      {/* ━━━ STATS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section style={{
        borderTop: "1px solid var(--border-1)",
        borderBottom: "1px solid var(--border-1)",
        background: "var(--bg-surface)",
        padding: "28px 24px",
      }}>
        <div className="stats-row" style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{
                fontSize: 26,
                fontWeight: 800,
                color: "var(--fg-1)",
                fontFamily: "JetBrains Mono, monospace",
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "-0.02em",
              }}>
                {s.value}
              </div>
              <div style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--fg-4)",
                marginTop: 4,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ━━━ DESTINOS — bento asimétrico ━━━━━━━━━━━━━━━━ */}
      <section style={{ padding: "72px 24px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 40 }}>
          <p style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 10,
          }}>
            Explorar por destino
          </p>
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            color: "var(--fg-1)",
            margin: 0,
            lineHeight: 1.1,
          }}>
            5 destinos, una sola colección
          </h2>
        </div>

        {/* Bento: 6 cols, Medellín featured */}
        <div className="destinos-bento" style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gridTemplateRows: "280px 200px 200px",
          gap: 12,
        }}>
          {DESTINOS.map((d, i) => {
            const isFeatured = i === 0;
            const colStart = isFeatured ? 1 : i === 1 ? 5 : i === 2 ? 5 : i === 3 ? 1 : 4;
            const colSpan  = isFeatured ? 4 : i <= 2  ? 2 : i === 3 ? 3 : 3;
            const rowStart = isFeatured ? 1 : i === 1 ? 1 : i === 2 ? 2 : 3;
            const rowSpan  = isFeatured ? 2 : 1;

            return (
              <Link
                key={d.slug}
                href={`/destinos/${d.slug}`}
                className="destino-bento-card"
                style={{
                  position: "relative",
                  borderRadius: 14,
                  overflow: "hidden",
                  display: "block",
                  textDecoration: "none",
                  gridColumn: `${colStart} / span ${colSpan}`,
                  gridRow: `${rowStart} / span ${rowSpan}`,
                  border: "1px solid var(--border-1)",
                }}
              >
                <Image
                  src={getDestinoImage(d.slug)}
                  alt={d.nombre}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="destino-img"
                />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(7,14,9,0.90) 0%, rgba(7,14,9,0.08) 60%)",
                }} />
                <div style={{ position: "absolute", bottom: 16, left: 18, right: 18 }}>
                  <span style={{
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    display: "block",
                    marginBottom: 4,
                  }}>
                    {d.region}
                  </span>
                  <h3 style={{
                    fontSize: isFeatured ? 28 : 17,
                    fontWeight: 800,
                    color: "#fff",
                    margin: "0 0 8px",
                    letterSpacing: "-0.02em",
                    lineHeight: 1.1,
                  }}>
                    {d.nombre}
                  </h3>
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "3px 9px",
                    borderRadius: 9999,
                    background: "rgba(0,200,83,0.15)",
                    border: "1px solid rgba(0,200,83,0.28)",
                    fontSize: 10,
                    color: "var(--accent)",
                    fontWeight: 700,
                  }}>
                    {d.hotelCount} hoteles
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ━━━ TIPOS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <TiposCarousel />

      {/* ━━━ DESTACADOS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section style={{ padding: "0 24px 80px", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 28,
          gap: 16,
          flexWrap: "wrap",
        }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>
              Propiedades destacadas
            </p>
            <h2 style={{ fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 800, letterSpacing: "-0.025em", color: "var(--fg-1)", margin: 0 }}>
              Selección de la colección
            </h2>
          </div>
          <Link href="/hoteles" className="ver-todos-btn">
            Ver los 25 hoteles →
          </Link>
        </div>

        <div className="hoteles-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}>
          {destacados.map((hotel, i) => (
            <HotelCard key={hotel.slug} hotel={hotel} index={i} />
          ))}
        </div>
      </section>

      {/* ━━━ CTA FINAL ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section style={{
        position: "relative",
        overflow: "hidden",
        padding: "100px 24px",
        textAlign: "center",
        borderTop: "1px solid var(--border-1)",
      }}>
        <HeroSlider hideDots />
        <div style={{ position: "relative", zIndex: 10 }}>
          <p style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 16,
          }}>
            Ingresos Optimizados · Sistema Inteligente
          </p>
          <h2 style={{
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#fff",
            marginBottom: 14,
            lineHeight: 1.05,
          }}>
            25 hoteles.<br />Una sola plataforma.
          </h2>
          <p style={{ fontSize: 16, color: "rgba(237,255,244,0.50)", maxWidth: 440, margin: "0 auto 40px", lineHeight: 1.65 }}>
            Gestiona tarifas, disponibilidad y distribución de toda la colección desde un solo panel.
          </p>
          <Link href="/hoteles" className="cta-final-btn">
            Explorar colección completa →
          </Link>
        </div>
      </section>

      <Footer />

      <style>{`
        /* Destinos bento hover */
        .destino-bento-card { transition: border-color 220ms; }
        .destino-bento-card:hover { border-color: var(--border-strong) !important; }
        .destino-bento-card .destino-img { transition: transform 600ms var(--ease-out); }
        .destino-bento-card:hover .destino-img { transform: scale(1.04); }

        /* Ver todos button */
        .ver-todos-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border-radius: 9999px;
          border: 1px solid var(--border-2);
          color: var(--fg-3);
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 200ms, color 200ms;
        }
        .ver-todos-btn:hover { border-color: var(--border-strong); color: var(--fg-1); }

        /* CTA button */
        .cta-final-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 32px;
          border-radius: 9999px;
          background: var(--accent);
          color: #000;
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: -0.01em;
          transition: background 180ms, transform 120ms;
        }
        .cta-final-btn:hover { background: var(--accent-hover); transform: scale(1.03); }

        /* Bento responsive */
        @media (max-width: 1023px) {
          .destinos-bento {
            grid-template-columns: repeat(2, 1fr) !important;
            grid-template-rows: auto !important;
          }
          .destinos-bento > a {
            grid-column: span 1 !important;
            grid-row: auto !important;
            height: 190px;
          }
          .destinos-bento > a:first-child {
            grid-column: span 2 !important;
            height: 250px;
          }
          .hoteles-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }

        @media (max-width: 640px) {
          .destinos-bento { grid-template-columns: 1fr !important; }
          .destinos-bento > a { height: 170px !important; grid-column: 1 !important; }
          .destinos-bento > a:first-child { height: 210px !important; grid-column: 1 !important; }
          .hoteles-grid { grid-template-columns: 1fr !important; }
          .stats-row    { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </>
  );
}
