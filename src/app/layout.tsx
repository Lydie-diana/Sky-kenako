import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { HoneliaTracker } from "@/components/HoneliaTracker";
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
  title: "Sky Kenako Hôtel | Kribi, Cameroun — On y revient par satisfaction",
  description:
    "Sky Kenako Hôtel, établissement 3 étoiles à Kribi, Cameroun. 56+ chambres luxueuses, restaurant panoramique au 6e étage avec vue sur mer, salle de conférence 200 places. À 5 min des Chutes de la Lobé et 2 min des plages. Réservez votre séjour.",
  keywords: "sky kenako, hotel kribi, hotel 3 étoiles kribi, hébergement kribi, hotel bord de mer kribi, chutes de la lobé, hotel cameroun sud, sky kenako hotel, reservation hotel kribi, séjour kribi cameroun",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        <HoneliaTracker />
        {children}
      </body>
    </html>
  );
}
