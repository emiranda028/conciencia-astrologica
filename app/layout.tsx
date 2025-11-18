import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conciencia Astrológica | Cartas natales y astrología aplicada",
  description:
    "Conciencia Astrológica: cartas natales, revolución solar, compatibilidades energéticas y astrología aplicada a inversiones.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
