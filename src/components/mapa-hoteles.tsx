"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, X } from "lucide-react";
import { HOTELES, formatPrecio } from "@/lib/hotels";
import { HOTEL_COORDS } from "@/lib/hotel-coords";
import { getHotelCardImage } from "@/lib/hotel-images";
import type { Hotel } from "@/types/hotel";

const TIPO_COLOR: Record<string, string> = {
  glamping:   "#22c55e",
  ejecutivo:  "#60a5fa",
  boutique:   "#f59e0b",
  vacacional: "#FF6B35",
  spa:        "#c084fc",
};

const TIPO_LABEL: Record<string, string> = {
  glamping:   "Glamping",
  ejecutivo:  "Ejecutivo",
  boutique:   "Boutique",
  vacacional: "Vacacional",
  spa:        "Spa & Wellness",
};

export function MapaHoteles() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const [selected, setSelected] = useState<Hotel | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    const container = mapRef.current;

    async function init() {
      const maplibregl = (await import("maplibre-gl")).default;
      if (!container || mapInstanceRef.current) return;

      const map = new maplibregl.Map({
        container,
        style: {
          version: 8,
          sources: {
            satellite: {
              type: "raster",
              tiles: [
                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
              attribution: "© Esri",
            },
            labels: {
              type: "raster",
              tiles: [
                "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
            },
          },
          layers: [
            { id: "satellite", type: "raster", source: "satellite" },
            {
              id: "labels",
              type: "raster",
              source: "labels",
              paint: { "raster-opacity": 0.65 },
            },
          ],
          glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
        },
        center: [-74.5, 7.5],
        zoom: 5.8,
        minZoom: 4,
        maxZoom: 16,
        attributionControl: false,
        logoPosition: "bottom-right",
      });

      mapInstanceRef.current = map;

      // Custom nav control
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

      // Hotel markers
      HOTELES.forEach((hotel) => {
        const coords = HOTEL_COORDS[hotel.slug];
        if (!coords) return;

        const color = TIPO_COLOR[hotel.tipo] ?? "#FF6B35";

        const el = document.createElement("div");
        // Outer wrapper: fixed size, no transform (keeps MapLibre anchor stable)
        el.style.cssText = `width:20px;height:20px;cursor:pointer;`;
        el.innerHTML = `
          <div style="
            width:12px;height:12px;border-radius:50%;
            background:${color};
            border:2px solid rgba(255,255,255,0.88);
            box-shadow:0 1px 5px rgba(0,0,0,0.38);
            margin:4px;
            transition:transform 220ms cubic-bezier(0.34,1.56,0.64,1),
                        box-shadow 220ms ease;
          "></div>
        `;

        const inner = el.querySelector("div") as HTMLElement;
        el.addEventListener("mouseenter", () => {
          inner.style.transform = "scale(1.55)";
          inner.style.boxShadow = `0 2px 10px ${color}88`;
        });
        el.addEventListener("mouseleave", () => {
          inner.style.transform = "scale(1)";
          inner.style.boxShadow = "0 1px 5px rgba(0,0,0,0.38)";
        });
        el.addEventListener("click", () => {
          setSelected(hotel);
          map.flyTo({
            center: [coords[1], coords[0]],
            zoom: Math.max(map.getZoom(), 12),
            duration: 800,
            essential: true,
          });
        });

        const marker = new maplibregl.Marker({ element: el, anchor: "center", offset: [0, 0] })
          .setLngLat([coords[1], coords[0]])
          .addTo(map);

        markersRef.current.push(marker);
      });
    }

    init();

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section style={{ padding: "80px 24px", maxWidth: 1280, margin: "0 auto" }}>
      {/* Header */}
      <div style={{
        marginBottom: 32,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        flexWrap: "wrap",
        gap: 16,
      }}>
        <div>
          <p style={{
            fontSize: 11, fontWeight: 600, letterSpacing: "0.18em",
            textTransform: "uppercase", color: "var(--fg-3)", marginBottom: 12,
          }}>
            Ubicaciones
          </p>
          <h2 style={{
            fontFamily: "Playfair Display, Georgia, serif",
            fontSize: "clamp(24px, 3vw, 32px)",
            fontWeight: 700, color: "var(--fg-1)", margin: 0,
          }}>
            Los hoteles, en el mapa
          </h2>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {Object.entries(TIPO_COLOR).map(([tipo, color]) => (
            <div key={tipo} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: "var(--fg-3)" }}>
                {TIPO_LABEL[tipo]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid var(--border-1)",
        height: 540,
      }}>
        <div ref={mapRef} style={{ width: "100%", height: "100%" }} />

        {/* Hotel card popup */}
        {selected && (
          <div style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            width: 272,
            background: "rgba(10,7,4,0.92)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--border-2)",
            borderRadius: 14,
            overflow: "hidden",
            zIndex: 10,
            boxShadow: "0 12px 40px rgba(0,0,0,0.55)",
          }}>
            <div style={{ position: "relative", height: 128 }}>
              <Image
                src={getHotelCardImage(selected.slug)}
                alt={selected.nombre}
                fill
                style={{ objectFit: "cover" }}
                sizes="272px"
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)",
              }} />
              <button
                onClick={() => setSelected(null)}
                style={{
                  position: "absolute", top: 10, right: 10,
                  width: 26, height: 26, borderRadius: "50%",
                  background: "rgba(0,0,0,0.50)", backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  color: "#fff", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <X size={11} />
              </button>
              <span style={{
                position: "absolute", bottom: 10, left: 12,
                fontSize: 9, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: TIPO_COLOR[selected.tipo],
                background: `${TIPO_COLOR[selected.tipo]}22`,
                border: `1px solid ${TIPO_COLOR[selected.tipo]}44`,
                padding: "3px 8px", borderRadius: 9999,
              }}>
                {TIPO_LABEL[selected.tipo]}
              </span>
            </div>

            <div style={{ padding: "12px 14px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 5 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "var(--fg-1)", margin: 0, lineHeight: 1.3, flex: 1 }}>
                  {selected.nombre}
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: 3, flexShrink: 0, marginLeft: 8 }}>
                  <Star size={9} fill="var(--accent)" color="var(--accent)" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "var(--accent)" }}>
                    {selected.estrellas}.0
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
                <MapPin size={9} color="var(--fg-4)" />
                <span style={{ fontSize: 11, color: "var(--fg-3)" }}>
                  {selected.zona}, {selected.ciudad}
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "var(--fg-1)", fontVariantNumeric: "tabular-nums" }}>
                    {formatPrecio(selected.precioPorNoche)}
                  </span>
                  <span style={{ fontSize: 10, color: "var(--fg-4)", marginLeft: 4 }}>/noche</span>
                </div>
                <Link
                  href={`/hoteles/${selected.slug}`}
                  style={{
                    padding: "7px 14px", borderRadius: 9999,
                    background: "var(--accent)", color: "#000",
                    fontSize: 11, fontWeight: 700, textDecoration: "none",
                  }}
                >
                  Ver hotel →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
