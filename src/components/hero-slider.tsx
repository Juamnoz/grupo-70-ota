"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/assets/destino-medellin.png",     label: "Medellín",     region: "Antioquia" },
  { src: "/assets/destino-santa-marta.png",  label: "Santa Marta",  region: "Magdalena" },
  { src: "/assets/destino-eje-cafetero.png", label: "Eje Cafetero", region: "Caldas · Quindío" },
  { src: "/assets/destino-valledupar.png",   label: "Valledupar",   region: "Cesar" },
  { src: "/assets/destino-rionegro.png",     label: "Rionegro",     region: "Antioquia" },
];

export function HeroSlider({ hideDots = false }: { hideDots?: boolean }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          style={{
            position: "absolute",
            inset: 0,
            opacity: i === active ? 1 : 0,
            transition: "opacity 1.6s cubic-bezier(0.16, 1, 0.30, 1)",
          }}
        >
          <Image
            src={slide.src}
            alt={slide.label}
            fill
            priority={i === 0}
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 40%", opacity: 0.75 }}
          />
        </div>
      ))}

      {/* Gradient — stronger at bottom for text */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg, rgba(7,14,9,0.85) 0%, rgba(7,14,9,0.20) 60%, rgba(7,14,9,0.10) 100%)",
        zIndex: 1,
      }} />

      {/* Bottom fade */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 220,
        background: "linear-gradient(to top, var(--bg-page) 0%, transparent 100%)",
        zIndex: 2,
      }} />

      {/* Slider dots */}
      {!hideDots && (
        <div style={{
          position: "absolute",
          bottom: 80,
          left: 24,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}>
          <span style={{
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(237,255,244,0.45)",
          }}>
            {SLIDES[active].region}
          </span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: i === active ? 20 : 4,
                  height: 4,
                  borderRadius: 9999,
                  background: i === active ? "var(--accent)" : "rgba(237,255,244,0.25)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "width 380ms cubic-bezier(0.34,1.56,0.64,1), background 300ms",
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
