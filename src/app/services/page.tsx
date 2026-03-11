"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Wifi,
  Car,
  Wind,
  Tv,
  UtensilsCrossed,
  Coffee,
  Bell,
  Waves,
  Shirt,
  ArrowRight,
  CheckCircle2,
  Umbrella,
  Flame,
  Navigation2,
  Star,
  type LucideIcon,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getHotel, type HotelData } from "@/lib/api";
import { HOTEL_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

interface ServiceItem {
  icon: LucideIcon;
  label: string;
  description: string;
}

const mainServices: ServiceItem[] = [
  {
    icon: UtensilsCrossed,
    label: "Restaurant panoramique",
    description:
      "Situé au 6e étage avec vue sur la mer, notre restaurant de 80 places vous propose une cuisine africaine, française et italienne. Petit-déjeuner buffet, à la carte ou continental chaque matin.",
  },
  {
    icon: Coffee,
    label: "Bar & Coffee Shop",
    description:
      "Détendez-vous autour d'un cocktail, d'une bière locale bien fraîche ou d'un café, dans une ambiance conviviale au sein de notre bar et coffee shop.",
  },
  {
    icon: Umbrella,
    label: "Proximité plage",
    description:
      "L'hôtel se trouve à seulement 2 minutes à pied des plages de Kribi. Sable doré, cocotiers et eaux de l'Atlantique vous attendent à quelques pas.",
  },
  {
    icon: Bell,
    label: "Service en chambre 24/7",
    description:
      "Profitez de repas et boissons servis directement dans le confort de votre chambre, 24 heures sur 24, 7 jours sur 7.",
  },
  {
    icon: Waves,
    label: "Salle de fitness & Jeux",
    description:
      "Restez en forme dans notre salle de fitness ou détendez-vous dans notre salle de jeux avec billard, pour des moments de loisir et de bien-être.",
  },
  {
    icon: Navigation2,
    label: "Salle de conférence",
    description:
      "Notre salle de conférence modulable de 200 places est idéale pour vos séminaires, réunions professionnelles et événements d'envergure.",
  },
];

const complementaryServices: ServiceItem[] = [
  {
    icon: Wifi,
    label: "WiFi gratuit illimité",
    description:
      "Connexion Wi-Fi gratuite et illimitée disponible dans toutes les chambres et les espaces communs de l'hôtel.",
  },
  {
    icon: Wind,
    label: "Climatisation",
    description:
      "Chaque chambre dispose d'une climatisation individuelle pour un confort optimal, même pendant les journées les plus chaudes.",
  },
  {
    icon: Tv,
    label: "Smart TV 75+ chaînes",
    description:
      "Smart TV avec plus de 75 chaînes satellites dans toutes les chambres pour votre divertissement.",
  },
  {
    icon: Car,
    label: "Parking gratuit",
    description:
      "Parking privé gratuit et sécurisé sur place, accessible à tout moment pour nos clients.",
  },
  {
    icon: Shirt,
    label: "Blanchisserie",
    description:
      "Service de blanchisserie disponible pour que vous profitiez de votre séjour l'esprit léger.",
  },
  {
    icon: Car,
    label: "Location de voiture",
    description:
      "Service de location de voiture disponible sur demande pour explorer Kribi et ses environs en toute liberté.",
  },
];

const eventFeatures = [
  "Salle de conférence modulable de 200 places",
  "Équipement professionnel sur place",
  "Service traiteur avec cuisine africaine, française et italienne",
  "Connexion Wi-Fi haut débit gratuite",
  "Cadre paisible à proximité de la mer et des chutes de la Lobé",
  "Accompagnement personnalisé pour chaque événement",
];

export default function ServicesPage() {
  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHotel()
      .then(setHotel)
      .catch(() => setHotel(HOTEL_FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  const coverImage =
    hotel.coverImage ||
    (hotel.photos && hotel.photos.length > 0
      ? hotel.photos[0].url
      : "/polygone.jpg");

  const photo2 =
    hotel.photos && hotel.photos.length > 1
      ? hotel.photos[1].url
      : "/polygone.jpg";
  const photo3 =
    hotel.photos && hotel.photos.length > 2
      ? hotel.photos[2].url
      : "/polygone.jpg";
  const photo4 =
    hotel.photos && hotel.photos.length > 3
      ? hotel.photos[3].url
      : "/polygone.jpg";
  const eventImage =
    hotel.photos && hotel.photos.length > 4
      ? hotel.photos[4].url
      : "/sky.jpg";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-2 border-tp/20 border-t-th rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Navigation hotel={hotel} transparent />

      {/* ============================================ */}
      {/* 1. HERO SECTION */}
      {/* ============================================ */}
      <section className="relative h-[45vh] min-h-[320px] max-h-[480px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={coverImage}
            alt={hotel.name}
            className={`w-full h-full object-cover transition-all duration-1000 ${heroLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
            onLoad={() => setHeroLoaded(true)}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-1 mb-4">
            <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 border border-white/15">
              {Array.from({ length: hotel.stars || 3 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3 w-3 fill-amber-400 text-amber-400"
                />
              ))}
              <span className="text-white/70 text-[11px] ml-1.5 font-medium uppercase tracking-wider">
                Services Premium
              </span>
            </div>
          </div>
          <h1
            className="text-3xl md:text-4xl font-bold text-white italic leading-[1.1] drop-shadow-lg"
            style={{ fontFamily: templateFont }}
          >
            Nos Services
          </h1>
          <p className="text-white/60 mt-4 text-sm md:text-base max-w-lg leading-relaxed font-light">
            Découvrez l&apos;ensemble des prestations que nous avons pensées
            pour vous offrir un séjour d&apos;exception à Kribi, entre
            confort et authenticité.
          </p>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: "linear-gradient(to top, white 0%, rgba(255,255,255,0.987) 8%, rgba(255,255,255,0.951) 16%, rgba(255,255,255,0.896) 24%, rgba(255,255,255,0.825) 32%, rgba(255,255,255,0.741) 40%, rgba(255,255,255,0.648) 48%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,0.45) 62%, rgba(255,255,255,0.352) 68%, rgba(255,255,255,0.259) 74%, rgba(255,255,255,0.175) 80%, rgba(255,255,255,0.104) 86%, rgba(255,255,255,0.049) 92%, rgba(255,255,255,0.013) 96%, rgba(255,255,255,0) 100%)" }} />
      </section>

      {/* ============================================ */}
      {/* 2. PRÉSENTATION — Images + Texte */}
      {/* ============================================ */}
      <section className="pt-8 pb-20 md:pb-28 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Colonne gauche — composition d'images */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-black/10">
                  <img
                    src={photo2}
                    alt="Service hôtel"
                    className="w-full h-full object-cover hover:scale-[1.06] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-black/10 mt-6">
                  <img
                    src={photo3}
                    alt="Service hôtel"
                    className="w-full h-full object-cover hover:scale-[1.06] transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
              <div className="aspect-[2/1] rounded-2xl overflow-hidden shadow-lg shadow-black/10">
                <img
                  src={photo4}
                  alt="Service hôtel"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            {/* Colonne droite — texte dans encadré */}
            <div className="lg:pl-4">
              <div className="relative border border-tp/10 rounded-3xl p-8 md:p-10 bg-gradient-to-br from-white to-[#fdfcfb]">
                {/* Decorative corner */}
                <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-tp/10 rounded-tr-xl" />
                <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-tp/10 rounded-bl-xl" />

                <span className="text-tp/30 text-[11px] uppercase tracking-[0.25em] font-medium">
                  Notre engagement
                </span>
                <h2
                  className="text-2xl md:text-3xl italic text-tp mt-3 mb-5 leading-snug"
                  style={{ fontFamily: templateFont }}
                >
                  Un service d&apos;exception
                  <br />
                  pour chaque instant
                </h2>
                <div className="w-12 h-0.5 bg-tp/15 mb-5" />
                <p className="text-tp/50 text-sm leading-[1.8] mb-7">
                  Au Sky Kenako Hôtel, chaque détail est pensé pour votre
                  bien-être. Notre équipe dévouée veille à ce que votre séjour
                  soit une parenthèse de sérénité, que vous profitiez de notre
                  restaurant panoramique, de la terrasse ou d&apos;une excursion
                  aux Chutes de la Lobé. Ici, on y revient par satisfaction.
                </p>
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2.5 bg-th text-white px-7 py-3 text-sm font-semibold hover:bg-tp transition-all duration-300 rounded-lg"
                >
                  Découvrir nos chambres
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 3. STATISTIQUES */}
      {/* ============================================ */}
      <section className="py-14 md:py-16 px-4 bg-tp">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-4 gap-6 md:gap-10 text-center">
            <div className="relative">
              <p
                className="text-3xl md:text-5xl font-bold text-white"
                style={{ fontFamily: templateFont }}
              >
                700<span className="text-white/40">+</span>
              </p>
              <p className="text-white/40 text-xs md:text-sm mt-2 font-light tracking-wide">
                Clients satisfaits
              </p>
            </div>
            <div className="relative border-x border-white/10">
              <p
                className="text-3xl md:text-5xl font-bold text-white"
                style={{ fontFamily: templateFont }}
              >
                56<span className="text-white/40">+</span>
              </p>
              <p className="text-white/40 text-xs md:text-sm mt-2 font-light tracking-wide">
                Chambres équipées
              </p>
            </div>
            <div className="relative border-r border-white/10">
              <p
                className="text-3xl md:text-5xl font-bold text-white"
                style={{ fontFamily: templateFont }}
              >
                17<span className="text-white/40">+</span>
              </p>
              <p className="text-white/40 text-xs md:text-sm mt-2 font-light tracking-wide">
                Services disponibles
              </p>
            </div>
            <div>
              <p
                className="text-3xl md:text-5xl font-bold text-white"
                style={{ fontFamily: templateFont }}
              >
                24<span className="text-white/40">/7</span>
              </p>
              <p className="text-white/40 text-xs md:text-sm mt-2 font-light tracking-wide">
                Réception ouverte
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 4. NOS SERVICES PRINCIPAUX — Grille 3×2 */}
      {/* ============================================ */}
      <section className="py-20 md:py-28 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
              <span className="text-tp/25 text-[11px] uppercase tracking-[0.25em] font-medium">
                Ce que nous offrons
              </span>
              <h2
                className="text-2xl md:text-4xl italic text-tp mt-2 mb-2"
                style={{ fontFamily: templateFont }}
              >
                Nos Services Principaux
              </h2>
              <p className="text-tp/40 text-sm max-w-md mx-auto leading-relaxed">
                Les prestations essentielles pour un séjour d&apos;exception en
                bord de mer.
              </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.label}
                  className="group relative bg-white rounded-2xl p-7 border border-tp/[0.06] hover:border-tp/15 hover:shadow-xl hover:shadow-tp/[0.06] transition-all duration-500"
                >
                  {/* Numéro décoratif */}
                  <span className="absolute top-5 right-6 text-tp/[0.04] text-5xl font-bold" style={{ fontFamily: templateFont }}>
                    0{index + 1}
                  </span>
                  <div className="h-13 w-13 rounded-2xl bg-gradient-to-br from-tp/[0.06] to-tp/[0.02] group-hover:from-tp group-hover:to-th flex items-center justify-center mb-5 transition-all duration-500">
                    <Icon className="h-5.5 w-5.5 text-tp group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-tp mb-2">
                    {service.label}
                  </h3>
                  <p className="text-[13px] text-tp/40 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-tp/50 hover:text-tp transition-colors group/link"
                  >
                    En savoir plus
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 5. SERVICES COMPLÉMENTAIRES — Grille 3×2 + fond image */}
      {/* ============================================ */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <img
            src={coverImage}
            alt=""
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(1,2,4,0.88) 0%, rgba(1,2,4,0.92) 50%, rgba(1,2,4,0.88) 100%)",
            }}
          />
        </div>

        <div className="relative container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-white/40 text-[11px] uppercase tracking-[0.25em] font-medium">
              Équipements & Commodités
            </span>
            <h2
              className="text-2xl md:text-4xl italic text-white mt-2 mb-3"
              style={{ fontFamily: templateFont }}
            >
              Services Complémentaires
            </h2>
            <p className="text-white/50 text-sm max-w-md mx-auto leading-relaxed">
              Des équipements supplémentaires pour rendre votre séjour encore
              plus agréable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {complementaryServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.label}
                  className="group bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/10 hover:border-white/25 hover:bg-white/15 transition-all duration-500"
                >
                  <div className="h-13 w-13 rounded-2xl bg-white/10 group-hover:bg-white flex items-center justify-center mb-5 transition-all duration-500">
                    <Icon className="h-5.5 w-5.5 text-white group-hover:text-tp transition-colors duration-500" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-white mb-2">
                    {service.label}
                  </h3>
                  <p className="text-[13px] text-white/50 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/50 hover:text-white transition-colors group/link"
                  >
                    Détails
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 6. ÉVÉNEMENTS & SÉMINAIRES */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Colonne gauche — texte */}
            <div>
              <span className="text-tp/30 text-xs uppercase tracking-[0.2em] font-medium">
                Professionnels & Particuliers
              </span>
              <h2
                className="text-2xl md:text-3xl italic text-tp mt-2 mb-4"
                style={{ fontFamily: templateFont }}
              >
                Événements & Séminaires
              </h2>
              <p className="text-tp/50 text-sm leading-relaxed mb-6">
                Organisez vos événements professionnels ou privés dans un cadre
                unique à Kribi. Séminaires d&apos;entreprise, réunions de
                travail, célébrations familiales ou mariages : notre équipe vous
                accompagne de A à Z pour faire de chaque occasion un succès.
              </p>
              <ul className="space-y-3 mb-8">
                {eventFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-tp shrink-0 mt-0.5" />
                    <span className="text-sm text-tp/60">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-th text-white px-8 py-3.5 text-sm font-semibold hover:bg-tp transition-colors rounded-lg"
              >
                Demander un devis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Colonne droite — image */}
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={eventImage}
                alt="Salle événement"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 7. BANNIÈRE CTA */}
      {/* ============================================ */}
      <section className="py-6 px-4">
        <div className="container mx-auto">
          <div className="rounded-3xl px-8 md:px-16 py-14 text-center relative overflow-hidden bg-tp">
            <img
              src="/sky.jpg"
              alt="Sky Kenako Hôtel"
              className="absolute inset-0 w-full h-full object-cover object-bottom"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(1,2,4,0.82) 0%, rgba(1,2,4,0.75) 50%, rgba(1,2,4,0.82) 100%)",
              }}
            />
            <div className="relative">
              <p className="text-white/50 text-sm font-medium tracking-wider uppercase mb-3">
                Prêt à vivre l&apos;expérience Sky Kenako ?
              </p>
              <h2
                className="text-2xl md:text-3xl italic text-white mb-6"
                style={{ fontFamily: templateFont }}
              >
                Réservez votre séjour de rêve
                <br />
                au cœur de Kribi
              </h2>
              <Link
                href="/contact"
                className="inline-flex items-center bg-white text-tp hover:bg-white/90 rounded-lg h-12 px-10 font-semibold transition-all duration-300"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer avant footer */}
      <div className="h-6" />

      <Footer hotel={hotel} />
    </>
  );
}
