import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Jacinta Restaurant | Cocina Mexicana en San Ángel",
  description: "Disfruta de la auténtica cocina mexicana tradicional en el corazón de San Ángel. Reservaciones, música en vivo y el mejor ambiente en Plaza San Jacinto.",
  keywords: ["restaurante", "San Ángel", "comida mexicana", "Plaza San Jacinto", "CDMX", "chile en nogada", "música en vivo"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
