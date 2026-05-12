"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin } from "lucide-react";
import { DESTINOS } from "@/lib/hotels";

const CHIPS = [
  { label: "#glamping",   tipo: "glamping"   },
  { label: "#playa",      tipo: "vacacional" },
  { label: "#boutique",   tipo: "boutique"   },
  { label: "#spa",        tipo: "spa"        },
  { label: "#ejecutivo",  tipo: "ejecutivo"  },
];

export function SearchBar() {
  const router = useRouter();
  const [destino, setDestino] = useState("");
  const [focused, setFocused] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destino) params.set("ciudad", destino);
    router.push(`/hoteles?${params.toString()}`);
  }

  function handleChip(tipo: string) {
    router.push(`/hoteles?tipo=${tipo}`);
  }

  return (
    <div style={{ width: "100%", maxWidth: 540 }}>
      {/* ── Pill search ── */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          alignItems: "center",
          background: "rgba(13,24,16,0.92)",
          border: `1px solid ${focused ? "var(--border-strong)" : "var(--border-2)"}`,
          borderRadius: 9999,
          overflow: "hidden",
          backdropFilter: "blur(16px)",
          boxShadow: focused
            ? "0 0 0 3px var(--accent-soft), 0 20px 48px rgba(0,0,0,0.6)"
            : "0 20px 48px rgba(0,0,0,0.5)",
          transition: "border-color 200ms, box-shadow 200ms",
        }}
      >
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          flex: 1,
          padding: "13px 20px",
        }}>
          <MapPin size={15} style={{ color: "var(--accent)", flexShrink: 0 }} />
          <select
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              background: "transparent",
              border: "none",
              color: destino ? "var(--fg-1)" : "var(--fg-3)",
              fontSize: 14,
              fontFamily: "Sora, sans-serif",
              fontWeight: 500,
              flex: 1,
              outline: "none",
              cursor: "pointer",
            }}
          >
            <option value="">¿A dónde viajas?</option>
            {DESTINOS.map((d) => (
              <option key={d.slug} value={d.slug} style={{ background: "#0D1810" }}>
                {d.nombre}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 44,
            height: 44,
            margin: 5,
            borderRadius: 9999,
            background: "var(--accent)",
            border: "none",
            cursor: "pointer",
            flexShrink: 0,
            transition: "background 180ms, transform 120ms",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)";
            (e.currentTarget as HTMLElement).style.transform = "scale(1.07)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--accent)";
            (e.currentTarget as HTMLElement).style.transform = "scale(1)";
          }}
        >
          <Search size={16} style={{ color: "#000" }} />
        </button>
      </form>

      {/* ── Chips ── */}
      <div style={{
        display: "flex",
        gap: 8,
        marginTop: 14,
        flexWrap: "wrap",
        justifyContent: "center",
      }}>
        {CHIPS.map(({ label, tipo }, i) => (
          <button
            key={tipo}
            onClick={() => handleChip(tipo)}
            style={{
              padding: "5px 13px",
              borderRadius: 9999,
              background: "rgba(237,255,244,0.07)",
              border: "1px solid rgba(237,255,244,0.12)",
              color: "rgba(237,255,244,0.70)",
              fontSize: 12,
              fontWeight: 500,
              fontFamily: "Sora, sans-serif",
              cursor: "pointer",
              transition: "background 160ms, color 160ms, border-color 160ms",
              animation: `slide-up 320ms var(--ease-out) ${100 + i * 50}ms both`,
              WebkitTapHighlightColor: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--accent-soft)";
              (e.currentTarget as HTMLElement).style.color = "var(--accent)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-soft-border)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(237,255,244,0.07)";
              (e.currentTarget as HTMLElement).style.color = "rgba(237,255,244,0.70)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(237,255,244,0.12)";
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
