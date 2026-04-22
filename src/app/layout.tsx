import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Owhen Barber | Cortes de alto nivel en Blessed Barber Studio",
  description:
    "Barbero profesional con más de 6 años de experiencia. Ganador de competencias internacionales. Reservá tu turno fácil y rápido.",
  keywords: ["barbero", "corte de cabello", "barba", "Blessed Barber Studio", "Owhen Aurora Porras"],
  openGraph: {
    title: "Owhen Barber",
    description: "Cortes de alto nivel. Reservá tu turno hoy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
