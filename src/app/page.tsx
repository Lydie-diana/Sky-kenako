"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  MapPin,
  Star,
  Sparkles,
  Users,
  ChevronRight,
  Clock,
  Shield,
  Search,
  CalendarDays,
  Award,
  BedDouble,
  ArrowRight,
  ZoomIn,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DatePicker } from "@/components/ui/date-picker";
import { GuestSelector } from "@/components/ui/guest-selector";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  amenityIcons,
  amenityLabels,
  bedIcons,
  bedLabels,
} from "@/lib/amenity-maps";
import { formatPrice } from "@/lib/utils";
import {
  getHotel,
  getRooms,
  getReviews,
  type HotelData,
  type RoomTypeData,
  type ReviewData,
} from "@/lib/api";
import {
  HOTEL_FALLBACK,
  ROOMS_FALLBACK,
  REVIEWS_FALLBACK,
} from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

export default function HomePage() {
  const router = useRouter();
  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [roomTypes, setRoomTypes] = useState<RoomTypeData[]>(ROOMS_FALLBACK);
  const [reviews, setReviews] = useState<ReviewData[]>(REVIEWS_FALLBACK);
  const [checkInDate, setCheckInDate] = useState<Date | undefined>(undefined);
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>(undefined);
  const [guestsNum, setGuestsNum] = useState(2);
  const [loading, setLoading] = useState(true);

  // Fetch data from API
  useEffect(() => {
    Promise.all([
      getHotel().catch(() => HOTEL_FALLBACK),
      getRooms().catch(() => ROOMS_FALLBACK),
      getReviews(3).then((data) => (data.length > 0 ? data : REVIEWS_FALLBACK)).catch(() => REVIEWS_FALLBACK),
    ]).then(([hotelData, roomsData, reviewsData]) => {
      setHotel(hotelData);
      setRoomTypes(roomsData);
      setReviews(reviewsData);
      setLoading(false);
    });
  }, []);

  const checkIn = checkInDate ? format(checkInDate, "yyyy-MM-dd") : "";
  const checkOut = checkOutDate ? format(checkOutDate, "yyyy-MM-dd") : "";

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      alert("Veuillez sélectionner les dates d'arrivée et de départ");
      return;
    }
    const params = new URLSearchParams();
    params.set("checkIn", checkIn);
    params.set("checkOut", checkOut);
    params.set("guests", guestsNum.toString());
    router.push(`/rooms?${params.toString()}`);
  };

  const mapQuery = encodeURIComponent(
    [
      hotel.address?.street,
      hotel.address?.city,
      hotel.address?.region,
      hotel.address?.country === "CM" ? "Cameroun" : hotel.address?.country,
    ]
      .filter(Boolean)
      .join(", ")
  );

  const lowestPrice = roomTypes.length
    ? Math.min(...roomTypes.map((r) => r.basePrice))
    : null;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-2 border-tp/20 border-t-th rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation hotel={hotel} transparent />

      <main>
        {/* ============================================ */}
        {/* HERO SECTION */}
        {/* ============================================ */}
        <section>
          <div
            className="relative overflow-hidden"
            style={{ height: "75vh", minHeight: "500px", maxHeight: "700px" }}
          >
            {/* Cover image */}
            <div className="absolute inset-0 bg-td" />
            <img
              src={hotel.coverImage || (hotel.photos && hotel.photos.length > 0 ? hotel.photos[0].url : "/sky.jpg")}
              alt={`${hotel.name} - Vue panoramique`}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlays */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.15) 100%)"
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)"
              }}
            />

            {/* Hero content */}
            <div className="absolute inset-0 flex flex-col justify-end pb-32 md:pb-36 px-8 md:px-14 lg:px-20">
              {/* Star rating */}
              <div className="flex items-center gap-1.5 mb-5">
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 border border-white/20">
                  {Array.from({ length: hotel.stars || 3 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="text-white/80 text-xs ml-2 font-medium uppercase tracking-wider">
                    Hôtel {hotel.stars || 3} étoiles
                  </span>
                </div>
              </div>
              <h1
                className="text-4xl md:text-5xl italic font-bold text-white leading-[1.1] max-w-2xl drop-shadow-lg"
                style={{ fontFamily: templateFont }}
              >
                {hotel.name}
              </h1>
              <div className="mt-6 flex items-center gap-3 text-white/70">
                <MapPin className="h-5 w-5 text-white/50" />
                <span className="text-lg font-light">
                  {hotel.address?.city || "Kribi"}, {hotel.address?.country === "CM" ? "Cameroun" : hotel.address?.country}
                </span>
              </div>
              <p className="mt-4 text-white/60 max-w-lg text-base md:text-lg leading-relaxed font-light">
                À seulement 5 minutes des chutes de la Lobé et 2 minutes des plages,
                vivez une expérience unique entre gastronomie, confort et découverte
                au cœur de Kribi. On y revient par satisfaction.
              </p>
            </div>

            {/* Bottom fade for search bar */}
            <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: "linear-gradient(to top, white 0%, rgba(255,255,255,0.987) 8%, rgba(255,255,255,0.951) 16%, rgba(255,255,255,0.896) 24%, rgba(255,255,255,0.825) 32%, rgba(255,255,255,0.741) 40%, rgba(255,255,255,0.648) 48%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,0.45) 62%, rgba(255,255,255,0.352) 68%, rgba(255,255,255,0.259) 74%, rgba(255,255,255,0.175) 80%, rgba(255,255,255,0.104) 86%, rgba(255,255,255,0.049) 92%, rgba(255,255,255,0.013) 96%, rgba(255,255,255,0) 100%)" }} />
          </div>

          {/* Floating Search Widget */}
          <div className="relative -mt-12 mx-4 md:mx-12 lg:mx-24 z-10">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-tp/5 p-2 md:p-3">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
                {/* Location */}
                <div className="flex items-center gap-3 px-5 py-4 md:border-r border-tp/8">
                  <MapPin className="h-5 w-5 text-tp/40 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-tp mb-0.5">
                      Destination
                    </p>
                    <p className="text-sm text-tp/40 truncate">
                      {hotel.address?.city || "Kribi"},{" "}
                      {hotel.address?.country === "CM"
                        ? "Cameroun"
                        : hotel.address?.country}
                    </p>
                  </div>
                </div>

                {/* Check In */}
                <div className="flex items-center gap-3 px-5 py-4 md:border-r border-tp/8">
                  <CalendarDays className="h-5 w-5 text-tp/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs font-semibold text-tp mb-0.5 block">
                      Arrivée
                    </label>
                    <DatePicker
                      date={checkInDate}
                      onSelect={setCheckInDate}
                      minDate={new Date()}
                      placeholder="Choisir date"
                    />
                  </div>
                </div>

                {/* Check Out */}
                <div className="flex items-center gap-3 px-5 py-4 md:border-r border-tp/8">
                  <CalendarDays className="h-5 w-5 text-tp/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs font-semibold text-tp mb-0.5 block">
                      Départ
                    </label>
                    <DatePicker
                      date={checkOutDate}
                      onSelect={setCheckOutDate}
                      minDate={checkInDate || new Date()}
                      placeholder="Choisir date"
                    />
                  </div>
                </div>

                {/* Guests + Search */}
                <div className="flex items-center gap-3 px-5 py-4">
                  <Users className="h-5 w-5 text-tp/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs font-semibold text-tp mb-0.5 block">
                      Voyageurs
                    </label>
                    <GuestSelector
                      value={guestsNum}
                      onChange={setGuestsNum}
                      min={1}
                      max={10}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSearch}
                    className="h-11 w-11 bg-th hover:bg-tp rounded-lg flex items-center justify-center transition-all duration-300 shrink-0"
                  >
                    <Search className="h-4 w-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* OFFRES EXCLUSIVES - Chambres */}
        {/* ============================================ */}
        <section className="pt-20 pb-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2
                className="text-3xl md:text-4xl italic text-tp mb-2"
                style={{ fontFamily: templateFont }}
              >
                Nos chambres
              </h2>
              <p className="text-tp/40 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light">
                {hotel.description ||
                  "56+ chambres luxueuses au cœur de Kribi, entre confort moderne et proximité des plages et des chutes de la Lobé."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {roomTypes.slice(0, 3).map((roomType) => (
                <div
                  key={roomType.id}
                  className="overflow-hidden rounded-2xl border-0 shadow-sm hover:shadow-xl transition-all duration-500 group bg-white"
                >
                  {/* Room Image */}
                  <div className="aspect-[3/2] bg-gradient-to-br from-tl to-tp/30 flex items-center justify-center relative overflow-hidden">
                    {(roomType.photoUrl || roomType.photos?.[0]) ? (
                      <img
                        src={roomType.photoUrl || roomType.photos[0]}
                        alt={roomType.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <BedDouble
                        className="h-16 w-16"
                        style={{ color: "var(--tp)", opacity: 0.15 }}
                      />
                    )}
                    <div className="absolute inset-0 bg-tp/0 group-hover:bg-tp/10 transition-all duration-500" />
                  </div>

                  {/* Room Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-tp">
                        {roomType.name}
                      </h3>
                      <span className="text-lg font-bold text-tp">
                        {formatPrice(roomType.basePrice, hotel.currency)}
                      </span>
                    </div>
                    <p className="text-xs text-tp/40 mb-2 flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> {roomType.maxOccupancy}{" "}
                        pers.
                      </span>
                      {roomType.size && <span>{roomType.size} m&sup2;</span>}
                    </p>

                    {/* Beds */}
                    {roomType.beds?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {roomType.beds.map((bed, i) => {
                          const Icon = bedIcons[bed.type] || BedDouble;
                          return (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 text-[10px] text-tp/50"
                            >
                              <Icon className="h-3 w-3" />
                              {bed.count}x {bedLabels[bed.type] || bed.type}
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {/* Amenities */}
                    {roomType.amenities?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {roomType.amenities.slice(0, 4).map((amenity) => {
                          const Icon = amenityIcons[amenity] || Sparkles;
                          return (
                            <span
                              key={amenity}
                              className="inline-flex items-center gap-1 text-[10px] bg-tl text-tp/60 px-2 py-1 rounded-md"
                            >
                              <Icon className="h-2.5 w-2.5" />
                              {amenityLabels[amenity] || amenity}
                            </span>
                          );
                        })}
                        {roomType.amenities.length > 4 && (
                          <span className="text-[10px] text-tp/30 px-1 py-1">
                            +{roomType.amenities.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    <Link
                      href={`/rooms/${roomType._id || roomType.id}`}
                      className="w-full bg-th hover:bg-tp rounded-lg h-10 text-sm font-medium transition-all duration-300 text-white flex items-center justify-center"
                    >
                      Voir la chambre
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/rooms"
                className="inline-flex items-center rounded-lg border border-tp/15 text-tp hover:bg-tp hover:text-white text-sm px-8 h-11 transition-all duration-300"
              >
                Voir toutes les chambres
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* NOS SERVICES — 6 items + voir plus */}
        {/* ============================================ */}
        {hotel.amenities?.length > 0 && (
          <section className="py-20 px-4 bg-[#fafaf8]">
            <div className="container mx-auto max-w-6xl">
              <div className="text-center mb-14">
                <span className="text-tp/30 text-xs uppercase tracking-[0.2em] font-medium">
                  Ce que nous offrons
                </span>
                <h2
                  className="text-2xl md:text-3xl italic text-tp mt-2 mb-3"
                  style={{ fontFamily: templateFont }}
                >
                  Nos services
                </h2>
                <p className="text-tp/40 text-sm max-w-md mx-auto">
                  Des prestations pensées avec soin pour un séjour inoubliable
                  au bord de l&apos;Atlantique.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hotel.amenities.slice(0, 8).map((amenity) => {
                  const Icon = amenityIcons[amenity] || Sparkles;
                  return (
                    <div
                      key={amenity}
                      className="group bg-white rounded-2xl p-6 text-center border border-tp/8 hover:border-tp/20 hover:shadow-lg transition-all duration-300 cursor-default"
                    >
                      <div className="h-12 w-12 rounded-xl bg-tp/5 group-hover:bg-tp flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                        <Icon className="h-5 w-5 text-tp group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="text-sm font-semibold text-tp">
                        {amenityLabels[amenity] || amenity}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="text-center mt-10">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-tp hover:text-th transition-colors group"
                >
                  Voir tous nos services
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* APERÇU GALERIE — photos + voir plus */}
        {/* ============================================ */}
        {hotel.photos?.length > 0 && (
          <section className="py-20 px-4 bg-white">
            <div className="container mx-auto max-w-6xl">
              <div className="text-center mb-14">
                <span className="text-tp/30 text-xs uppercase tracking-[0.2em] font-medium">
                  En images
                </span>
                <h2
                  className="text-2xl md:text-3xl italic text-tp mt-2 mb-3"
                  style={{ fontFamily: templateFont }}
                >
                  Notre galerie
                </h2>
                <p className="text-tp/40 text-sm max-w-md mx-auto">
                  Plongez dans l&apos;univers de {hotel.name} à travers nos
                  plus belles photos.
                </p>
              </div>

              {/* Mosaïque : 1 grande image (col 1, 2 lignes) + 4 petites (2 par ligne) */}
              <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-2 gap-3 overflow-hidden" style={{ height: "clamp(400px, 50vw, 600px)" }}>
                {/* Grande image — colonne 1, s'étend sur 2 lignes */}
                {hotel.photos[0] && (
                  <Link
                    href="/gallery"
                    className="relative group overflow-hidden cursor-pointer row-span-2 rounded-xl"
                  >
                    <img
                      src={hotel.photos[0].url}
                      alt={`${hotel.name} - 1`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                        <ZoomIn className="h-4 w-4 text-tp" />
                      </div>
                    </div>
                  </Link>
                )}
                {/* 4 petites images — colonnes 2-3, 2 par ligne */}
                {hotel.photos.slice(1, 5).map((photo, i) => {
                  const isLast = i === Math.min(hotel.photos.length - 2, 3);
                  const hasMore = hotel.photos.length > 5;
                  return (
                    <Link
                      key={photo.id || i}
                      href="/gallery"
                      className="relative group overflow-hidden cursor-pointer rounded-xl"
                    >
                      <img
                        src={photo.url}
                        alt={`${hotel.name} - ${i + 2}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                          <ZoomIn className="h-4 w-4 text-tp" />
                        </div>
                      </div>
                      {/* Dernière image : overlay compteur si plus de photos */}
                      {isLast && hasMore && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl">
                          <div className="text-center">
                            <span className="text-white text-2xl font-bold">
                              +{hotel.photos.length - 5}
                            </span>
                            <p className="text-white/70 text-xs mt-1">photos</p>
                          </div>
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="text-center mt-10">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-tp hover:text-th transition-colors group"
                >
                  Voir toute la galerie
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* TEMOIGNAGES */}
        {/* ============================================ */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2
                className="text-3xl md:text-4xl italic text-tp mb-2"
                style={{ fontFamily: templateFont }}
              >
                Ce que disent nos clients
              </h2>
              <p className="text-tp/40 text-sm">Avis de nos visiteurs</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {reviews.slice(0, 3).map((review, i) => (
                <div
                  key={i}
                  className="rounded-2xl border-0 shadow-sm hover:shadow-lg transition-all duration-400 bg-white p-7 text-center"
                >
                  <div className="h-14 w-14 rounded-full bg-tp flex items-center justify-center text-white text-sm font-bold mx-auto mb-4">
                    {review.guestName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <p className="text-tp/55 mb-4 leading-relaxed text-sm">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  <div className="flex justify-center mb-3 gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`h-3.5 w-3.5 ${
                          j < review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-semibold text-tp text-sm">
                    {review.guestName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* BANNIERE CTA */}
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
                  background: "linear-gradient(to right, rgba(1,2,4,0.82) 0%, rgba(1,2,4,0.75) 50%, rgba(1,2,4,0.82) 100%)"
                }}
              />
              <div className="relative">
                <p className="text-white/50 text-sm font-medium tracking-wider uppercase mb-3">
                  Découvrez Kribi
                </p>
                <h2
                  className="text-2xl md:text-3xl italic text-white mb-4"
                  style={{ fontFamily: templateFont }}
                >
                  Offrez-vous une parenthèse de bonheur
                  <br />
                  face à l&apos;océan Atlantique
                </h2>
                <Link
                  href="/rooms"
                  className="mt-4 inline-flex items-center bg-white text-tp hover:bg-white/90 rounded-lg h-12 px-10 font-semibold transition-all duration-300"
                >
                  Réserver maintenant
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* FAQ */}
        {/* ============================================ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2
                className="text-3xl md:text-4xl italic text-tp mb-2"
                style={{ fontFamily: templateFont }}
              >
                Questions fréquentes
              </h2>
              <p className="text-tp/40 text-sm">
                Tout ce que vous devez savoir
              </p>
            </div>

            <Accordion className="space-y-3">
              <AccordionItem
                value="checkin"
                className="bg-white border-0 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-tp font-medium hover:no-underline hover:text-th transition-colors py-5">
                  Quels sont les horaires de check-in et check-out ?
                </AccordionTrigger>
                <AccordionContent className="text-tp/50 font-light leading-relaxed pb-5">
                  Le check-in est disponible à partir de{" "}
                  {hotel.checkInTime || "08:00"} et le check-out doit être
                  effectué avant {hotel.checkOutTime || "12:00"}. Un check-in
                  anticipé ou un check-out tardif peut être arrangé sur demande.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="payment"
                className="bg-white border-0 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-tp font-medium hover:no-underline hover:text-th transition-colors py-5">
                  Quels modes de paiement acceptez-vous ?
                </AccordionTrigger>
                <AccordionContent className="text-tp/50 font-light leading-relaxed pb-5">
                  Nous acceptons les paiements en espèces et par Mobile Money.
                  Veuillez nous contacter pour plus de détails sur les modalités
                  de paiement.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="cancellation"
                className="bg-white border-0 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-tp font-medium hover:no-underline hover:text-th transition-colors py-5">
                  Quelle est votre politique d&apos;annulation ?
                </AccordionTrigger>
                <AccordionContent className="text-tp/50 font-light leading-relaxed pb-5">
                  L&apos;annulation est gratuite jusqu&apos;à{" "}
                  {hotel.policies?.cancellationHours || 48} heures avant la date
                  d&apos;arrivée. Au-delà, des frais peuvent s&apos;appliquer.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="breakfast"
                className="bg-white border-0 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-tp font-medium hover:no-underline hover:text-th transition-colors py-5">
                  Le petit-déjeuner est-il inclus ?
                </AccordionTrigger>
                <AccordionContent className="text-tp/50 font-light leading-relaxed pb-5">
                  Oui, nous proposons un petit-déjeuner avec des options buffet,
                  à la carte ou continental, servi chaque matin dans notre
                  restaurant panoramique au 6e étage avec vue sur la mer.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="lobe"
                className="bg-white border-0 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-tp font-medium hover:no-underline hover:text-th transition-colors py-5">
                  Les Chutes de la Lobé sont-elles proches ?
                </AccordionTrigger>
                <AccordionContent className="text-tp/50 font-light leading-relaxed pb-5">
                  Oui, les célèbres Chutes de la Lobé, où le fleuve se jette
                  directement dans l&apos;océan, se trouvent à seulement 5 minutes
                  de notre hôtel. Notre équipe peut vous aider à organiser
                  une visite guidée.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* ============================================ */}
        {/* LOCALISATION */}
        {/* ============================================ */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2
                  className="text-3xl md:text-4xl italic text-tp mb-6"
                  style={{ fontFamily: templateFont }}
                >
                  Comment nous trouver
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-tp/5 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-tp" />
                    </div>
                    <div className="text-tp/55 leading-relaxed">
                      {hotel.address?.street && (
                        <p>{hotel.address.street}</p>
                      )}
                      <p>
                        {hotel.address?.city}, {hotel.address?.region}
                      </p>
                      <p>
                        {hotel.address?.country === "CM"
                          ? "Cameroun"
                          : hotel.address?.country}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-tp/5 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-tp" />
                    </div>
                    <div className="text-tp/55">
                      <span className="font-medium text-tp">Arrivée : </span>
                      {hotel.checkInTime || "08:00"}
                      <span className="mx-3 text-tp/20">&bull;</span>
                      <span className="font-medium text-tp">Départ : </span>
                      {hotel.checkOutTime || "12:00"}
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center rounded-lg border border-tp/15 text-tp hover:bg-tp hover:text-white text-sm px-6 h-11 transition-all duration-300"
                >
                  Informations d&apos;accès
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              {/* Google Maps */}
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm">
                <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${mapQuery}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Carte - ${hotel.name}`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Barre de confiance */}
        <section className="py-8 px-4 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto">
            <div className="flex flex-wrap justify-center gap-10 text-sm">
              <div className="flex items-center gap-2 text-tp/40">
                <Shield className="h-4 w-4" />
                <span>Réservation sécurisée</span>
              </div>
              <div className="flex items-center gap-2 text-tp/40">
                <Clock className="h-4 w-4" />
                <span>Confirmation instantanée</span>
              </div>
              <div className="flex items-center gap-2 text-tp/40">
                <Award className="h-4 w-4" />
                <span>Meilleur tarif garanti</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer hotel={hotel} />
    </div>
  );
}
