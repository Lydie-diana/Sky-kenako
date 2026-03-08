import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Restaurant Les Polygones | Kribi, Cameroun",
  description:
    "Hotel en bord de mer à Kribi, Cameroun. 21 chambres climatisées, piscine, restaurant, vue océan. Réservez votre séjour face à l'Atlantique.",
  keywords: "hotel kribi, hotel plage cameroun, hotel les polygones, hébergement kribi, hotel bord de mer kribi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
