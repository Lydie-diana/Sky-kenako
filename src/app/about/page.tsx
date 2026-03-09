"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Heart,
  Award,
  Users,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getHotel, type HotelData } from "@/lib/api";
import { HOTEL_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

/* ── Indicateurs circulaires ── */
interface Indicator {
  label: string;
  percent: number;
  description: string;
}

const indicators: Indicator[] = [
  {
    label: "Hospitalité",
    percent: 95,
    description: "Accueil chaleureux et personnalisé pour chaque client.",
  },
  {
    label: "Confort",
    percent: 90,
    description: "Chambres modernes et équipements haut de gamme.",
  },
  {
    label: "Gastronomie",
    percent: 85,
    description: "Cuisine camerounaise authentique et saveurs internationales.",
  },
  {
    label: "Service Client",
    percent: 98,
    description: "Réactivité et écoute permanente de notre équipe.",
  },
];

/* ── Valeurs ── */
interface ValueItem {
  icon: LucideIcon;
  label: string;
  description: string;
}

const values: ValueItem[] = [
  {
    icon: Heart,
    label: "Hospitalité",
    description:
      "Un accueil chaleureux et sincère, enraciné dans la tradition camerounaise. Chaque client est traité comme un membre de la famille.",
  },
  {
    icon: Award,
    label: "Excellence",
    description:
      "Nous visons l'excellence dans chaque prestation, du service en chambre à la gastronomie, pour un séjour sans compromis.",
  },
  {
    icon: Users,
    label: "Authenticité",
    description:
      "Un séjour ancré dans la culture locale, entre savoir-faire traditionnel et standards internationaux de l'hôtellerie.",
  },
];

/* ── Engagements ── */
const engagements = [
  "Un accueil chaleureux et un service d'excellence",
  "Des prestations de qualité et une attention aux détails",
  "Des souvenirs inoubliables pour chaque séjour",
];

/* ── Composant cercle de progression ── */
function CircleProgress({ percent, size = 100, stroke = 6 }: { percent: number; size?: number; stroke?: number }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const [animated, setAnimated] = useState(false);
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        className="text-white/15"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={animated ? offset : circumference}
        className="text-white transition-all duration-1000 ease-out"
      />
    </svg>
  );
}

export default function AboutPage() {
  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    getHotel()
      .then(setHotel)
      .catch(() => setHotel(HOTEL_FALLBACK));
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

  return (
    <>
      <Navigation hotel={hotel} transparent />

      {/* ============================================ */}
      {/* 1. HERO — Titre centré + breadcrumb */}
      {/* ============================================ */}
      <section className="relative h-[45vh] min-h-[320px] max-h-[480px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={coverImage}
            alt={hotel.name}
            className={`w-full h-full object-cover transition-all duration-[1.5s] ${heroLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.08]"}`}
            onLoad={() => setHeroLoaded(true)}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.15) 100%)",
            }}
          />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          {/* Ligne décorative */}
          <div className="w-px h-10 bg-white/20 mb-6" />

          <span className="text-white/40 text-[11px] uppercase tracking-[0.3em] font-medium mb-4">
            Découvrez qui nous sommes
          </span>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white italic leading-[1.1]"
            style={{ fontFamily: templateFont }}
          >
            Notre Histoire
          </h1>

          {/* Séparateur élégant */}
          <div className="flex items-center gap-3 mt-5 mb-5">
            <div className="w-8 h-px bg-white/25" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
            <div className="w-8 h-px bg-white/25" />
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[13px] text-white/50">
            <Link href="/" className="hover:text-white/80 transition-colors duration-300">
              Accueil
            </Link>
            <ChevronRight className="h-3 w-3 text-white/25" />
            <span className="text-white/70">À propos</span>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ============================================ */}
      {/* 2. PRÉSENTATION — Texte à gauche, Image à droite */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Colonne gauche — texte */}
            <div>
              <span className="text-tp/30 text-[11px] uppercase tracking-[0.25em] font-medium">
                L&apos;établissement
              </span>
              <h2
                className="text-2xl md:text-3xl italic text-tp mt-3 mb-5 leading-snug"
                style={{ fontFamily: templateFont }}
              >
                Tout Savoir Sur
                <br />
                {hotel.name}
              </h2>
              <div className="w-12 h-0.5 bg-tp/15 mb-5" />
              <div className="space-y-4 text-sm text-tp/50 leading-[1.8]">
                <p>
                  {hotel.description ||
                    "Entre plages dorées et forêt équatoriale, l'Hôtel Restaurant Les Polygones vous accueille dans un cadre tropical exceptionnel face à l'océan Atlantique."}
                </p>
                <p>
                  Niché sur un éperon rocheux à Kribi, au sud du Cameroun, notre
                  établissement vous offre une expérience unique entre confort
                  moderne et authenticité africaine. Nos 21 chambres, dont
                  certaines avec vue sur la mer, sont pensées pour vous garantir
                  un séjour reposant et mémorable.
                </p>
              </div>
              <Link
                href="/rooms"
                className="mt-7 inline-flex items-center gap-2.5 bg-tp text-white px-7 py-3 text-sm font-semibold hover:bg-th transition-all duration-300 rounded-full"
              >
                Découvrir nos chambres
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Colonne droite — image */}
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-black/10">
              <img
                src={photo2}
                alt="Chambre de l'hôtel"
                className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 3. INDICATEURS CIRCULAIRES — 4 colonnes */}
      {/* ============================================ */}
      <section className="relative py-16 md:py-20 px-4 overflow-hidden">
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
                "linear-gradient(180deg, rgba(92,58,33,0.88) 0%, rgba(74,46,26,0.92) 50%, rgba(92,58,33,0.90) 100%)",
            }}
          />
        </div>

        <div className="relative container mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            {indicators.map((ind) => (
              <div key={ind.label} className="flex flex-col items-center text-center">
                {/* Cercle */}
                <div className="relative mb-4">
                  <CircleProgress percent={ind.percent} size={110} stroke={7} />
                  {/* Pourcentage au centre */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-white" style={{ fontFamily: templateFont }}>
                      {ind.percent}%
                    </span>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  {ind.label}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed max-w-[180px]">
                  {ind.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 4. ENGAGEMENT — 2 images à gauche, texte + liste à droite */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Colonne gauche — 2 images côte à côte */}
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg shadow-black/10">
                <img
                  src={photo2}
                  alt="L'hôtel"
                  className="w-full h-full object-cover hover:scale-[1.06] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg shadow-black/10 mt-8">
                <img
                  src={photo3}
                  alt="L'hôtel"
                  className="w-full h-full object-cover hover:scale-[1.06] transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            {/* Colonne droite — texte + liste */}
            <div>
              <span className="text-tp/30 text-[11px] uppercase tracking-[0.25em] font-medium">
                Notre engagement
              </span>
              <h2
                className="text-2xl md:text-3xl italic text-tp mt-3 mb-5 leading-snug"
                style={{ fontFamily: templateFont }}
              >
                Inspirer Un
                <br />
                Séjour d&apos;Exception
              </h2>
              <div className="w-12 h-0.5 bg-tp/15 mb-5" />
              <p className="text-sm text-tp/50 leading-[1.8] mb-6">
                Notre philosophie repose sur un engagement simple : faire de
                chaque séjour un moment unique. De l&apos;accueil personnalisé
                aux petites attentions quotidiennes, nous mettons tout en œuvre
                pour dépasser vos attentes et créer des souvenirs durables.
              </p>

              <ul className="space-y-4">
                {engagements.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-tp shrink-0 mt-0.5" />
                    <span className="text-sm text-tp/60 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 5. NOS VALEURS — 3 cartes */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 px-4 bg-[#faf9f7]">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <h2
              className="text-2xl md:text-4xl italic text-tp mb-3"
              style={{ fontFamily: templateFont }}
            >
              Nos Valeurs
            </h2>
            <p className="text-tp/40 text-sm max-w-lg mx-auto leading-relaxed">
              Les piliers qui guident notre service au quotidien.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.label}
                  className="group bg-white rounded-2xl p-7 border border-tp/[0.06] hover:border-tp/15 hover:shadow-xl hover:shadow-tp/[0.06] transition-all duration-500 text-center"
                >
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-tp/[0.06] to-tp/[0.02] group-hover:from-tp group-hover:to-th flex items-center justify-center mx-auto mb-5 transition-all duration-500">
                    <Icon className="h-6 w-6 text-tp group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-tp mb-2">
                    {value.label}
                  </h3>
                  <p className="text-[13px] text-tp/40 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 6. BANNIÈRE CTA */}
      {/* ============================================ */}
      <section className="py-6 px-4">
        <div className="container mx-auto">
          <div className="rounded-3xl px-8 md:px-16 py-14 text-center relative overflow-hidden bg-tp">
            <img
              src="/polygone.jpg"
              alt="Kribi"
              className="absolute inset-0 w-full h-full object-cover object-bottom"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(44,24,16,0.75) 0%, rgba(92,58,33,0.8) 100%)",
              }}
            />
            <div className="relative">
              <h2
                className="text-2xl md:text-3xl italic text-white mb-4"
                style={{ fontFamily: templateFont }}
              >
                Venez vivre l&apos;expérience {hotel.name}
              </h2>
              <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto mb-6 leading-relaxed">
                Réservez votre séjour et découvrez un cadre exceptionnel
                entre mer et forêt à Kribi.
              </p>
              <Link
                href="/book"
                className="inline-flex items-center bg-white text-tp hover:bg-white/90 rounded-full h-12 px-10 font-semibold transition-all duration-300"
              >
                Réserver maintenant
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
