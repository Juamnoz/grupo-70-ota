import type { Metadata } from "next";
import "./globals.css";
import "maplibre-gl/dist/maplibre-gl.css";

export const metadata: Metadata = {
  title: "Grupo 70",
  description: "Descubre los mejores hoteles de Colombia. Glamping, boutique, ejecutivo y más en Medellín, Santa Marta, Valledupar y el Eje Cafetero.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
