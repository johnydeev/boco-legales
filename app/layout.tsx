import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Fuente de display para títulos y hero
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

// Fuente de cuerpo para párrafos, botones y formularios
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boco Legales | Estudio Jurídico en Buenos Aires",
  description:
    "Representación legal estratégica en Derecho Penal, Civil y Laboral. Boco Legales, tu estudio de confianza en Buenos Aires.",
  openGraph: {
    title: "Boco Legales | Estudio Jurídico",
    description: "Representación legal estratégica en Buenos Aires.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
