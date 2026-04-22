import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Owhen Barber | Blessed Barber Studio",
  description:
    "Barbero profesional con más de 6 años de experiencia. Ganador de competencias internacionales. Cada corte, una obra de arte.",
  keywords: ["barbero", "corte de cabello", "barba", "Blessed Barber Studio", "Owhen Aurora Porras"],
  openGraph: {
    title: "Owhen Barber",
    description: "Cortes de alto nivel. Reservá tu turno hoy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${bebas.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
