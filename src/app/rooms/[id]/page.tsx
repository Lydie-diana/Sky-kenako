"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Users,
  BedDouble,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize,
  ArrowRight,
  ArrowLeft,
  Clock,
  Star,
  Share2,
  Check,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  amenityIcons,
  amenityLabels,
  bedLabels,
} from "@/lib/amenity-maps";
import { formatPrice } from "@/lib/utils";
import {
  getHotel,
  getRoom,
  getReviewsStats,
  type HotelData,
  type RoomTypeData,
  type ReviewStatsData,
} from "@/lib/api";
import { HOTEL_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

export default function RoomDetailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-tp border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <RoomDetailContent />
    </Suspense>
  );
}

function RoomDetailContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const roomId = params.id as string;

  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [room, setRoom] = useState<(RoomTypeData & { photoUrls?: { url: string }[] }) | null>(null);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState<string[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [reviewStats, setReviewStats] = useState<ReviewStatsData | null>(null);

  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = searchParams.get("guests") || "2";

  useEffect(() => {
    setMounted(true);
    getHotel().then(setHotel).catch(() => setHotel(HOTEL_FALLBACK));
    getReviewsStats().then(setReviewStats).catch(() => {});

    getRoom(roomId)
      .then((data) => {
        setRoom(data);
        const allPhotos: string[] = [];
        if (data.photoUrl) allPhotos.push(data.photoUrl);
        if (data.photoUrls) {
          data.photoUrls.forEach((p) => {
            if (!allPhotos.includes(p.url)) allPhotos.push(p.url);
          });
        }
        setPhotos(allPhotos);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [roomId]);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: room?.name || "Chambre", url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-pulse space-y-4 w-full max-w-5xl px-4">
          <div className="h-20 bg-transparent" />
          <div className="h-[400px] bg-tp/5 rounded-2xl" />
          <div className="h-8 bg-tp/10 rounded w-1/3 mt-6" />
          <div className="h-6 bg-tp/5 rounded w-1/4" />
          <div className="h-4 bg-tp/5 rounded w-full mt-4" />
          <div className="h-4 bg-tp/5 rounded w-3/4" />
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <>
        <Navigation hotel={hotel} />
        <div className="pt-20 min-h-screen bg-white flex flex-col items-center justify-center gap-4">
          <BedDouble className="h-16 w-16 text-tp/15" />
          <p className="text-tp/50 text-lg">Chambre introuvable</p>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 bg-tp hover:bg-th text-white rounded-xl h-11 px-6 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux chambres
          </Link>
        </div>
        <Footer hotel={hotel} />
      </>
    );
  }


  return (
    <>
      <Navigation hotel={hotel} />

      <div className="pt-20 bg-white">
        {/* ============================================ */}
        {/* BACK BUTTON */}
        {/* ============================================ */}
        <div className="container mx-auto px-4 md:px-12 pt-4 pb-2">
          <Link
            href={`/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
            className="inline-flex items-center gap-2 text-tp/50 hover:text-tp bg-gray-50 hover:bg-gray-100 rounded-xl px-4 py-2.5 text-sm font-medium transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux chambres
          </Link>
        </div>

        {/* ============================================ */}
        {/* GALLERY - Full width with thumbnails left */}
        {/* ============================================ */}
        <section className="container mx-auto px-4 md:px-12 py-4">
          <div className="flex flex-col md:flex-row gap-3" style={{ height: "420px" }}>
            {/* Thumbnails sidebar */}
            {photos.length > 1 && (
              <div className="hidden md:flex flex-col gap-2 w-[100px] shrink-0">
                {photos.slice(0, 4).map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPhotoIndex(i)}
                    className={`relative flex-1 rounded-xl overflow-hidden border-2 transition-all ${
                      i === currentPhotoIndex
                        ? "border-tp shadow-sm"
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`${room.name} - ${i + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {i === 3 && photos.length > 4 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">+{photos.length - 4}</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Main photo */}
            <div className="flex-1 relative rounded-2xl overflow-hidden bg-gray-100">
              {photos.length > 0 ? (
                <>
                  <img
                    src={photos[currentPhotoIndex]}
                    alt={`${room.name} - Photo ${currentPhotoIndex + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {photos.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentPhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="h-5 w-5 text-tp" />
                      </button>
                      <button
                        onClick={() => setCurrentPhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
                      >
                        <ChevronRight className="h-5 w-5 text-tp" />
                      </button>
                      {/* Mobile dots */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 md:hidden">
                        {photos.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentPhotoIndex(i)}
                            className={`h-2 rounded-full transition-all ${
                              i === currentPhotoIndex ? "bg-white w-6" : "bg-white/50 w-2"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                  <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                    {currentPhotoIndex + 1} / {photos.length}
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <BedDouble className="h-24 w-24 text-tp/10" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================ */}
        {/* ROOM INFO - Matching Honelia layout */}
        {/* ============================================ */}
        <section className="container mx-auto px-4 md:px-12 py-8 pb-16">
          {/* Room name + badge + stars */}
          <div className="mb-2">
            <h1
              className="text-3xl md:text-4xl font-bold text-tp italic"
              style={{ fontFamily: templateFont }}
            >
              {room.name}
            </h1>
          </div>

          {(hotel.stars || reviewStats) && (
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {hotel.stars && (
                <div className="flex items-center gap-1">
                  {Array.from({ length: hotel.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              )}
              {reviewStats && reviewStats.totalReviews > 0 && (
                <span className="text-tp/50 text-sm">
                  {reviewStats.averageRating.toFixed(1)} ({reviewStats.totalReviews} Avis)
                </span>
              )}
            </div>
          )}

          {/* Price + Specs + Book button row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-2">
            {/* Price */}
            <div className="flex items-baseline gap-1">
              <span className="text-3xl md:text-4xl font-bold text-tp">
                {formatPrice(room.basePrice, hotel.currency)}
              </span>
              <span className="text-tp/40 text-base">/ nuit</span>
            </div>

            {/* Book button */}
            <Link
              href={`/book?room=${room._id || room.id}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
              className="bg-tp hover:bg-th text-white rounded-xl h-12 px-8 text-sm font-semibold transition-colors flex items-center justify-center gap-2 shrink-0"
            >
              Réserver maintenant
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Specs row + Share */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-tp/10">
            <div className="flex flex-wrap items-center gap-5 text-sm text-tp/50">
              {room.beds?.map((bed, i) => (
                <span key={i} className="flex items-center gap-2">
                  <BedDouble className="h-4 w-4" />
                  {bed.count} {bedLabels[bed.type] || `Lit ${bed.type}`}
                </span>
              ))}
              {room.size && (
                <span className="flex items-center gap-2">
                  <Maximize className="h-4 w-4" />
                  {room.size} m²
                </span>
              )}
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {room.maxOccupancy} Invités
              </span>
            </div>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-sm text-tp/40 hover:text-tp transition-colors"
            >
              <Share2 className="h-4 w-4" />
              Partager
            </button>
          </div>

          {/* ============================================ */}
          {/* APERÇU (Description) */}
          {/* ============================================ */}
          {room.description && (
            <div className="py-8 border-b border-tp/10">
              <h2
                className="text-xl font-bold text-tp mb-4"
                style={{ fontFamily: templateFont }}
              >
                Aperçu
              </h2>
              <p className="text-tp/50 leading-relaxed whitespace-pre-line text-[15px]">
                {room.description}
              </p>
            </div>
          )}

          {/* ============================================ */}
          {/* ÉQUIPEMENTS DE LA CHAMBRE */}
          {/* ============================================ */}
          {room.amenities?.length > 0 && (
            <div className="py-8 border-b border-tp/10">
              <h2
                className="text-xl font-bold text-tp mb-5"
                style={{ fontFamily: templateFont }}
              >
                Équipements de la chambre
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {room.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity] || Sparkles;
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-4 border border-tp/10 rounded-xl px-5 py-4"
                    >
                      <div className="w-10 h-10 bg-tp/5 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5 text-tp/50" />
                      </div>
                      <span className="text-sm text-tp/70 font-medium">
                        {amenityLabels[amenity] || amenity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================ */}
          {/* RÈGLES DE RÉSERVATION */}
          {/* ============================================ */}
          <div className="py-8">
            <h2
              className="text-xl font-bold text-tp mb-5"
              style={{ fontFamily: templateFont }}
            >
              Règles de réservation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Horaires */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-5 w-5 text-amber-500" />
                  <h3 className="text-base font-semibold text-tp">Horaires</h3>
                </div>
                <div className="space-y-3">
                  {hotel.checkInTime && (
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-tp/50">Arrivée à partir de {hotel.checkInTime}</span>
                    </div>
                  )}
                  {hotel.checkOutTime && (
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-tp/50">Départ avant {hotel.checkOutTime}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Politiques */}
              {hotel.policies && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Check className="h-5 w-5 text-amber-500" />
                    <h3 className="text-base font-semibold text-tp">Politiques</h3>
                  </div>
                  <div className="space-y-3">
                    {hotel.policies.cancellationHours > 0 && (
                      <div className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-tp/50">
                          Annulation gratuite jusqu&apos;à {hotel.policies.cancellationHours}h avant l&apos;arrivée
                        </span>
                      </div>
                    )}
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-tp/50">
                        Enfants {hotel.policies.childrenAllowed ? "acceptés" : "non acceptés"}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-tp/50">
                        Animaux {hotel.policies.petsAllowed ? "acceptés" : "non acceptés"}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-tp/50">
                        {hotel.policies.smokingAllowed ? "Fumeur autorisé" : "Non-fumeur"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      <Footer hotel={hotel} />
    </>
  );
}
