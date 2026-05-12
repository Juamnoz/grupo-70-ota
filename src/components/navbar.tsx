"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, MapPin, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const TOP_LINKS = [
  { href: "/hoteles", label: "Hoteles" },
  { href: "/destinos/medellin", label: "Medellín" },
  { href: "/destinos/santa-marta", label: "Santa Marta" },
  { href: "/hoteles?tipo=glamping", label: "Glamping" },
];

const BOTTOM_NAV = [
  { href: "/",         label: "Inicio",   Icon: Home   },
  { href: "/hoteles",  label: "Buscar",   Icon: Search  },
  { href: "/destinos/medellin", label: "Destinos", Icon: MapPin  },
  { href: "#menu",     label: "Menú",     Icon: Menu   },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* ── Top bar ─────────────────────────────── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 300ms, border-color 300ms",
          borderBottom: scrolled ? "1px solid var(--border-1)" : "1px solid transparent",
          background: scrolled
            ? "rgba(7,14,9,0.92)"
            : "linear-gradient(to bottom, rgba(7,14,9,0.70) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", height: 60, gap: 28 }}>

            {/* Logo */}
            <Link href="/" style={{ textDecoration: "none", flexShrink: 0, display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 17, color: "var(--fg-1)", letterSpacing: "-0.02em" }}>
                Grupo
              </span>
              <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 17, color: "var(--accent)", letterSpacing: "-0.02em", marginLeft: 5 }}>
                70
              </span>
              <span style={{
                marginLeft: 8,
                padding: "2px 7px",
                borderRadius: 4,
                background: "var(--accent-soft)",
                border: "1px solid var(--accent-soft-border)",
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}>
                25 props
              </span>
            </Link>

            {/* Desktop links */}
            <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
              {TOP_LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    style={{
                      padding: "6px 13px",
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: active ? 600 : 500,
                      color: active ? "var(--accent)" : "var(--fg-3)",
                      textDecoration: "none",
                      background: active ? "var(--accent-soft)" : "transparent",
                      border: active ? "1px solid var(--accent-soft-border)" : "1px solid transparent",
                      transition: "all 200ms",
                    }}
                    onMouseEnter={(e) => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.color = "var(--fg-1)";
                        (e.currentTarget as HTMLElement).style.background = "var(--bg-hover)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.color = "var(--fg-3)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }
                    }}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </div>

            {/* Right actions */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
              <Link
                href="/hoteles"
                className="nav-desktop"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 16px",
                  borderRadius: 9999,
                  background: "var(--accent)",
                  color: "#000",
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--accent)"; }}
              >
                <Search size={13} />
                Buscar
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Bottom nav (mobile only) ─────────────── */}
      <nav
        className="bottom-nav"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "rgba(7,14,9,0.96)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid var(--border-1)",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          padding: "8px 0 max(8px, env(safe-area-inset-bottom))",
        }}
      >
        {/* Nav links */}
        {BOTTOM_NAV.filter(({ href }) => href !== "#menu").map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                padding: "6px 4px",
                textDecoration: "none",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <span style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 28,
                borderRadius: 9999,
                background: active ? "var(--accent-soft)" : "transparent",
                transition: "background 200ms",
              }}>
                <Icon size={18} style={{ color: active ? "var(--accent)" : "var(--fg-3)" }} />
              </span>
              <span style={{ fontSize: 10, fontWeight: active ? 600 : 400, color: active ? "var(--accent)" : "var(--fg-4)", letterSpacing: "0.02em" }}>
                {label}
              </span>
            </Link>
          );
        })}

        {/* Menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            padding: "6px 4px",
            background: "none",
            border: "none",
            cursor: "pointer",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <span style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 28,
            borderRadius: 9999,
            background: menuOpen ? "var(--accent-soft)" : "transparent",
            transition: "background 200ms",
          }}>
            {menuOpen
              ? <X size={18} style={{ color: "var(--accent)" }} />
              : <Menu size={18} style={{ color: "var(--fg-3)" }} />}
          </span>
          <span style={{ fontSize: 10, fontWeight: menuOpen ? 600 : 400, color: menuOpen ? "var(--accent)" : "var(--fg-4)", letterSpacing: "0.02em" }}>
            Menú
          </span>
        </button>
      </nav>

      {/* ── Mobile menu drawer ───────────────────── */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            bottom: 72,
            left: 0,
            right: 0,
            zIndex: 49,
            background: "var(--bg-surface)",
            borderTop: "1px solid var(--border-1)",
            padding: "20px 24px 24px",
            animation: "slide-up 220ms var(--ease-out) both",
          }}
          onClick={() => setMenuOpen(false)}
        >
          {TOP_LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 0",
                fontSize: 16,
                fontWeight: 500,
                color: "var(--fg-2)",
                textDecoration: "none",
                borderBottom: i < TOP_LINKS.length - 1 ? "1px solid var(--border-1)" : "none",
                animationDelay: `${i * 40}ms`,
                animation: "slide-up 240ms var(--ease-out) both",
              }}
            >
              {l.label}
              <span style={{ color: "var(--fg-4)", fontSize: 18 }}>›</span>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .bottom-nav { display: none !important; }
        }
        @media (max-width: 1023px) {
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </>
  );
}
