"use client";

import dynamic from "next/dynamic";

export const MapaHotelesDynamic = dynamic(
  () => import("./mapa-hoteles").then((m) => m.MapaHoteles),
  { ssr: false, loading: () => (
    <section style={{ padding: "80px 24px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{
        height: 520, borderRadius: 16,
        background: "var(--bg-surface)",
        border: "1px solid var(--border-1)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontSize: 13, color: "var(--fg-4)" }}>Cargando mapa…</span>
      </div>
    </section>
  )}
);
