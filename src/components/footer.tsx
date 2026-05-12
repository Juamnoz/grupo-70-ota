import Link from "next/link";

const LINKS = {
  Destinos: [
    { href: "/destinos/medellin",     label: "Medellín" },
    { href: "/destinos/santa-marta",  label: "Santa Marta" },
    { href: "/destinos/rionegro",     label: "Oriente Antioqueño" },
    { href: "/destinos/valledupar",   label: "Valledupar" },
    { href: "/destinos/eje-cafetero", label: "Eje Cafetero" },
  ],
  Tipos: [
    { href: "/hoteles?tipo=glamping",   label: "Glamping" },
    { href: "/hoteles?tipo=ejecutivo",  label: "Ejecutivo" },
    { href: "/hoteles?tipo=boutique",   label: "Boutique" },
    { href: "/hoteles?tipo=vacacional", label: "Vacacional" },
    { href: "/hoteles?tipo=spa",        label: "Spa & Wellness" },
  ],
};

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border-1)",
      background: "var(--bg-surface)",
      padding: "56px 24px 32px",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="footer-grid" style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: 48,
          marginBottom: 48,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 16 }}>
              <span style={{ fontWeight: 800, fontSize: 16, color: "var(--fg-1)", letterSpacing: "-0.02em" }}>Grupo</span>
              <span style={{ fontWeight: 800, fontSize: 16, color: "var(--accent)", letterSpacing: "-0.02em", marginLeft: 5 }}>70</span>
            </div>
            <p style={{ color: "var(--fg-3)", fontSize: 13, lineHeight: 1.7, maxWidth: 300 }}>
              25 propiedades en 5 destinos de Colombia. Glamping, boutique, ejecutivo, vacacional y spa. La mejor selección hotelera del país.
            </p>
            <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Glamping", "Boutique", "Ejecutivo"].map((t) => (
                <span key={t} style={{
                  padding: "3px 10px",
                  borderRadius: 9999,
                  border: "1px solid var(--border-1)",
                  fontSize: 10,
                  color: "var(--fg-4)",
                  letterSpacing: "0.05em",
                  fontWeight: 600,
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <p style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 16,
              }}>
                {section}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="footer-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: "1px solid var(--border-1)",
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}>
          <p style={{ color: "var(--fg-4)", fontSize: 12 }}>
            © 2026 Grupo 70. Todos los derechos reservados.
          </p>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <span style={{ color: "var(--fg-4)", fontSize: 12 }}>Powered by</span>
            <span style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em" }}>ADVANCE REVENUE</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link {
          color: var(--fg-3);
          font-size: 13px;
          text-decoration: none;
          transition: color 160ms;
        }
        .footer-link:hover { color: var(--fg-1); }

        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  );
}
