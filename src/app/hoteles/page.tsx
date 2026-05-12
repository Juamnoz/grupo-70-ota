"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HotelCard } from "@/components/hotel-card";
import { HOTELES, DESTINOS, TIPOS } from "@/lib/hotels";
import type { HotelTipo, HotelCiudad } from "@/types/hotel";

const ZONAS = Array.from(new Set(HOTELES.map((h) => h.zona))).sort();

function HotelesContent() {
  const searchParams = useSearchParams();
  const initialTipo = searchParams.get("tipo") as HotelTipo | null;
  const initialCiudad = searchParams.get("ciudad") as HotelCiudad | null;

  const [tipo, setTipo] = useState<HotelTipo | "">(initialTipo ?? "");
  const [ciudad, setCiudad] = useState<HotelCiudad | "">(initialCiudad ?? "");
  const [zona, setZona] = useState("");
  const [precioMax, setPrecioMax] = useState(500000);
  const [sort, setSort] = useState<"precio-asc" | "precio-desc" | "nombre" | "estrellas">("estrellas");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = HOTELES.filter((h) => {
      if (tipo && h.tipo !== tipo) return false;
      if (ciudad && h.ciudadSlug !== ciudad) return false;
      if (zona && h.zona !== zona) return false;
      if (h.precioPorNoche > precioMax) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "precio-asc") return a.precioPorNoche - b.precioPorNoche;
      if (sort === "precio-desc") return b.precioPorNoche - a.precioPorNoche;
      if (sort === "nombre") return a.nombre.localeCompare(b.nombre);
      return b.estrellas - a.estrellas;
    });

    return list;
  }, [tipo, ciudad, zona, precioMax, sort]);

  function clearFilters() {
    setTipo("");
    setCiudad("");
    setZona("");
    setPrecioMax(500000);
  }

  const hasFilters = tipo || ciudad || zona || precioMax < 500000;

  const Filters = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)", margin: 0 }}>Filtros</h3>
        {hasFilters && (
          <button
            onClick={clearFilters}
            style={{ background: "transparent", border: "none", fontSize: 12, color: "var(--accent)", cursor: "pointer", fontFamily: "Sora, sans-serif", fontWeight: 500 }}
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Tipo */}
      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--fg-3)", marginBottom: 12 }}>
          Tipo
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {TIPOS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTipo(tipo === t.key ? "" : t.key as HotelTipo)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 12px",
                borderRadius: 6,
                border: `1px solid ${tipo === t.key ? "var(--accent-soft-border)" : "var(--border-1)"}`,
                background: tipo === t.key ? "var(--accent-soft)" : "transparent",
                color: tipo === t.key ? "var(--accent)" : "var(--fg-2)",
                fontSize: 13,
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                cursor: "pointer",
                textAlign: "left",
                transition: "all 150ms",
              }}
            >
              {t.label}
              <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--fg-4)" }}>
                {HOTELES.filter((h) => h.tipo === t.key).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Ciudad */}
      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--fg-3)", marginBottom: 12 }}>
          Destino
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {DESTINOS.map((d) => (
            <button
              key={d.slug}
              onClick={() => setCiudad(ciudad === d.slug ? "" : d.slug as HotelCiudad)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 12px",
                borderRadius: 6,
                border: `1px solid ${ciudad === d.slug ? "var(--accent-soft-border)" : "var(--border-1)"}`,
                background: ciudad === d.slug ? "var(--accent-soft)" : "transparent",
                color: ciudad === d.slug ? "var(--accent)" : "var(--fg-2)",
                fontSize: 13,
                fontFamily: "Sora, sans-serif",
                fontWeight: 500,
                cursor: "pointer",
                textAlign: "left",
                transition: "all 150ms",
              }}
            >
              {d.nombre}
              <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--fg-4)" }}>{d.hotelCount}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Precio */}
      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--fg-3)", marginBottom: 12 }}>
          Precio máximo
        </p>
        <div style={{ padding: "0 4px" }}>
          <input
            type="range"
            min={100000}
            max={500000}
            step={10000}
            value={precioMax}
            onChange={(e) => setPrecioMax(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--accent)" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 11, color: "var(--fg-4)" }}>$100k</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--fg-2)", fontVariantNumeric: "tabular-nums" }}>
              ${(precioMax / 1000).toFixed(0)}k / noche
            </span>
            <span style={{ fontSize: 11, color: "var(--fg-4)" }}>$500k</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 64, minHeight: "100vh" }}>
        {/* Header */}
        <div style={{
          borderBottom: "1px solid var(--border-1)",
          padding: "32px 24px 24px",
          background: "var(--bg-surface)",
        }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <div>
                <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.018em", color: "var(--fg-1)", margin: "0 0 4px" }}>
                  Todos los hoteles
                </h1>
                <p style={{ fontSize: 14, color: "var(--fg-3)", margin: 0 }}>
                  {filtered.length} de {HOTELES.length} propiedades
                  {hasFilters && " (filtradas)"}
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {/* Sort */}
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border-2)",
                    background: "var(--bg-elevated)",
                    color: "var(--fg-2)",
                    fontSize: 13,
                    fontFamily: "Sora, sans-serif",
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  <option value="estrellas">Por estrellas</option>
                  <option value="precio-asc">Precio: menor a mayor</option>
                  <option value="precio-desc">Precio: mayor a menor</option>
                  <option value="nombre">Nombre A-Z</option>
                </select>

                {/* Mobile filters toggle */}
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  style={{
                    display: "none",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 14px",
                    borderRadius: 6,
                    border: "1px solid var(--border-2)",
                    background: hasFilters ? "var(--accent-soft)" : "transparent",
                    color: hasFilters ? "var(--accent)" : "var(--fg-2)",
                    fontSize: 13,
                    fontFamily: "Sora, sans-serif",
                    cursor: "pointer",
                  }}
                  className="filter-mobile-btn"
                >
                  <SlidersHorizontal size={14} />
                  Filtros
                  {hasFilters && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />}
                </button>
              </div>
            </div>

            {/* Active filter chips */}
            {hasFilters && (
              <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
                {tipo && (
                  <button onClick={() => setTipo("")} style={{
                    display: "flex", alignItems: "center", gap: 4,
                    padding: "4px 10px", borderRadius: 9999,
                    border: "1px solid var(--accent-soft-border)",
                    background: "var(--accent-soft)",
                    color: "var(--accent)", fontSize: 12, cursor: "pointer",
                    fontFamily: "Sora, sans-serif", fontWeight: 500,
                  }}>
                    {TIPOS.find((t) => t.key === tipo)?.label} <X size={12} />
                  </button>
                )}
                {ciudad && (
                  <button onClick={() => setCiudad("")} style={{
                    display: "flex", alignItems: "center", gap: 4,
                    padding: "4px 10px", borderRadius: 9999,
                    border: "1px solid var(--accent-soft-border)",
                    background: "var(--accent-soft)",
                    color: "var(--accent)", fontSize: 12, cursor: "pointer",
                    fontFamily: "Sora, sans-serif", fontWeight: 500,
                  }}>
                    {DESTINOS.find((d) => d.slug === ciudad)?.nombre} <X size={12} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px", display: "flex", gap: 32, alignItems: "flex-start" }}>
          {/* Sidebar */}
          <aside style={{
            width: 240,
            flexShrink: 0,
            position: "sticky",
            top: 84,
          }} className="filter-sidebar">
            <div style={{
              padding: 20,
              borderRadius: 10,
              border: "1px solid var(--border-1)",
              background: "var(--bg-surface)",
            }}>
              <Filters />
            </div>
          </aside>

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div
              style={{
                position: "fixed", inset: 0, zIndex: 100,
                background: "rgba(0,0,0,0.6)", display: "none",
              }}
              className="mobile-sidebar-overlay"
              onClick={() => setSidebarOpen(false)}
            >
              <div
                style={{
                  position: "absolute", left: 0, top: 0, bottom: 0, width: 280,
                  background: "var(--bg-surface)",
                  padding: 24,
                  overflowY: "auto",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                  <span style={{ fontWeight: 600 }}>Filtros</span>
                  <button onClick={() => setSidebarOpen(false)} style={{ background: "transparent", border: "none", color: "var(--fg-2)", cursor: "pointer" }}>
                    <X size={18} />
                  </button>
                </div>
                <Filters />
              </div>
            </div>
          )}

          {/* Grid */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0", color: "var(--fg-3)" }}>
                <p style={{ fontSize: 16, marginBottom: 12 }}>No hay hoteles con esos filtros.</p>
                <button onClick={clearFilters} style={{
                  padding: "8px 20px", borderRadius: 9999, border: "1px solid var(--border-2)",
                  background: "transparent", color: "var(--fg-2)", cursor: "pointer",
                  fontFamily: "Sora, sans-serif", fontSize: 14,
                }}>
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 20,
              }} className="hotel-results-grid">
                {filtered.map((hotel) => (
                  <HotelCard key={hotel.slug} hotel={hotel} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        @media (max-width: 1024px) {
          .hotel-results-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .filter-sidebar { display: none !important; }
          .filter-mobile-btn { display: flex !important; }
          .mobile-sidebar-overlay { display: block !important; }
        }
        @media (max-width: 640px) {
          .hotel-results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

export default function HotelesPage() {
  return (
    <Suspense fallback={<div style={{ padding: "100px 24px", textAlign: "center", color: "var(--fg-3)" }}>Cargando...</div>}>
      <HotelesContent />
    </Suspense>
  );
}
