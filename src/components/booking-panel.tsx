"use client";

import { useState } from "react";
import type { Hotel } from "@/types/hotel";
import { formatPrecio } from "@/lib/hotels";

export function BookingPanel({ hotel }: { hotel: Hotel }) {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const dayAfter = new Date(Date.now() + 2 * 86400000).toISOString().split("T")[0];
  const [checkin, setCheckin] = useState(tomorrow);
  const [checkout, setCheckout] = useState(dayAfter);
  const [guests, setGuests] = useState(2);

  const nights = Math.max(1, Math.round((new Date(checkout).getTime() - new Date(checkin).getTime()) / 86400000));
  const subtotal = hotel.precioPorNoche * nights;
  const tax = Math.round(subtotal * 0.19);
  const total = subtotal + tax;

  return (
    <div style={{
      padding: 24,
      borderRadius: 14,
      border: "1px solid var(--border-2)",
      background: "var(--bg-surface)",
    }}>
      <div style={{ marginBottom: 20 }}>
        <span style={{ fontSize: 11, color: "var(--fg-4)" }}>Desde </span>
        <span style={{ fontSize: 32, fontWeight: 700, color: "var(--fg-1)", fontVariantNumeric: "tabular-nums" }}>
          {formatPrecio(hotel.precioPorNoche)}
        </span>
        <span style={{ fontSize: 13, color: "var(--fg-3)" }}> / noche</span>
      </div>

      <div style={{
        borderRadius: 10,
        border: "1px solid var(--border-2)",
        overflow: "hidden",
        marginBottom: 12,
      }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border-1)" }}>
          <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-4)", margin: "0 0 4px" }}>Check-in</p>
          <input
            type="date"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
            style={{
              background: "transparent", border: "none", color: "var(--fg-1)",
              fontSize: 14, fontFamily: "Sora, sans-serif", fontWeight: 500,
              outline: "none", width: "100%", cursor: "pointer",
            }}
          />
        </div>
        <div style={{ padding: "12px 16px" }}>
          <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-4)", margin: "0 0 4px" }}>Check-out</p>
          <input
            type="date"
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            style={{
              background: "transparent", border: "none", color: "var(--fg-1)",
              fontSize: 14, fontFamily: "Sora, sans-serif", fontWeight: 500,
              outline: "none", width: "100%", cursor: "pointer",
            }}
          />
        </div>
      </div>

      <div style={{
        padding: "12px 16px",
        borderRadius: 10,
        border: "1px solid var(--border-2)",
        marginBottom: 20,
      }}>
        <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-4)", margin: "0 0 4px" }}>Huéspedes</p>
        <select
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          style={{
            background: "transparent", border: "none", color: "var(--fg-1)",
            fontSize: 14, fontFamily: "Sora, sans-serif", fontWeight: 500,
            outline: "none", width: "100%", cursor: "pointer",
          }}
        >
          {[1,2,3,4,5,6].map((n) => (
            <option key={n} value={n} style={{ background: "#131313" }}>
              {n} {n === 1 ? "huésped" : "huéspedes"}
            </option>
          ))}
        </select>
      </div>

      {/* Price breakdown */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: "var(--fg-3)" }}>{formatPrecio(hotel.precioPorNoche)} × {nights} {nights === 1 ? "noche" : "noches"}</span>
          <span style={{ fontSize: 13, color: "var(--fg-2)", fontVariantNumeric: "tabular-nums" }}>{formatPrecio(subtotal)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: "var(--fg-3)" }}>Impuestos (19%)</span>
          <span style={{ fontSize: 13, color: "var(--fg-2)", fontVariantNumeric: "tabular-nums" }}>{formatPrecio(tax)}</span>
        </div>
        <div style={{ borderTop: "1px solid var(--border-1)", paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-1)" }}>Total</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: "var(--fg-1)", fontVariantNumeric: "tabular-nums" }}>
            {formatPrecio(total)}
          </span>
        </div>
      </div>

      <button
        className="booking-cta"
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: 9999,
          background: "var(--accent)",
          color: "#000",
          fontSize: 15,
          fontFamily: "Sora, sans-serif",
          fontWeight: 700,
          border: "none",
          cursor: "pointer",
          transition: "background 200ms",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--accent)"; }}
      >
        Reservar ahora
      </button>

      <p style={{ fontSize: 11, color: "var(--fg-4)", textAlign: "center", marginTop: 10 }}>
        Sin cargos hasta la llegada
      </p>
    </div>
  );
}
