"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import {
  Users,
  BedDouble,
  Sparkles,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronRight as ChevronRightIcon,
  Maximize,
  MapPin,
  Phone,
  Search,
  ArrowRight,
  Clock,
  Shield,
  CreditCard,
  CalendarDays,
  Home,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DatePicker } from "@/components/ui/date-picker";
import { GuestSelector } from "@/components/ui/guest-selector";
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
  getRoom,
  checkAvailability,
  type HotelData,
  type RoomTypeData,
  type AvailabilityData,
} from "@/lib/api";
import { HOTEL_FALLBACK, ROOMS_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

export default function RoomsPage() {
  return (
    <Suspense>
      <RoomsContent />
    </Suspense>
  );
}

function RoomsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [roomTypes, setRoomTypes] = useState<RoomTypeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState<RoomTypeData | null>(null);
  const [roomPhotos, setRoomPhotos] = useState<string[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [availability, setAvailability] = useState<Record<string, AvailabilityData | null>>({});
  const [checkingAvailability, setCheckingAvailability] = useState<string | null>(null);

  // Search state
  const [checkInDate, setCheckInDate] = useState<Date | undefined>(
    searchParams.get("checkIn") ? new Date(searchParams.get("checkIn")!) : undefined
  );
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>(
    searchParams.get("checkOut") ? new Date(searchParams.get("checkOut")!) : undefined
  );
  const [guestsNum, setGuestsNum] = useState(parseInt(searchParams.get("guests") || "2"));

  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";

  useEffect(() => {
    Promise.all([
      getHotel().catch(() => HOTEL_FALLBACK),
      getRooms().catch(() => ROOMS_FALLBACK),
    ]).then(([h, r]) => {
      setHotel(h);
      setRoomTypes(r.filter((room) => room.isActive !== false));
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!checkIn || !checkOut) return;
    roomTypes.forEach((room) => {
      const id = room.id || room._id || "";
      if (!id) return;
      setCheckingAvailability(id);
      checkAvailability(id, checkIn, checkOut)
        .then((data) => {
          setAvailability((prev) => ({ ...prev, [id]: data }));
        })
        .catch(() => {
          setAvailability((prev) => ({ ...prev, [id]: null }));
        })
        .finally(() => setCheckingAvailability(null));
    });
  }, [checkIn, checkOut, roomTypes]);

  const openRoomDetail = async (room: RoomTypeData) => {
    setSelectedRoom(room);
    setCurrentPhotoIndex(0);
    const initialPhotos = room.photoUrl ? [room.photoUrl] : [];
    setRoomPhotos(initialPhotos);

    try {
      const detail = await getRoom(room.id || room._id || "");
      const allPhotos: string[] = [];
      if (detail.photoUrl) allPhotos.push(detail.photoUrl);
      if (detail.photoUrls) detail.photoUrls.forEach((p) => { if (!allPhotos.includes(p.url)) allPhotos.push(p.url); });
      if (allPhotos.length > 0) setRoomPhotos(allPhotos);
    } catch {
      // Keep initial photos
    }
  };

  const getWhatsappLink = (roomName: string) => {
    if (!hotel.whatsapp) return null;
    return `https://wa.me/${hotel.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
      `Bonjour, je souhaite réserver une ${roomName}${checkIn ? ` du ${checkIn} au ${checkOut}` : ""}.`
    )}`;
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (checkInDate) params.set("checkIn", format(checkInDate, "yyyy-MM-dd"));
    if (checkOutDate) params.set("checkOut", format(checkOutDate, "yyyy-MM-dd"));
    params.set("guests", guestsNum.toString());
    router.push(`/rooms?${params.toString()}`);
  };

  // Count unique room types
  const totalRooms = roomTypes.reduce((sum, r) => sum + (r.totalRooms || 0), 0);

  return (
    <>
      <Navigation hotel={hotel} transparent />

      {/* ============================================ */}
      {/* HERO - 280px with image + overlay (under navbar) */}
      {/* ============================================ */}
      <section className="relative overflow-hidden" style={{ height: "340px" }}>
        <div className="absolute inset-0 bg-td" />
        {hotel.coverImage && (
          <img
            src={hotel.coverImage}
            alt="Nos chambres"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {!hotel.coverImage && (
          <img
            src="/polygone.jpg"
            alt="Nos chambres"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.3) 100%)",
          }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-10 px-4 md:px-12 lg:px-20">
          <div className="container mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/50 text-sm mb-4">
              <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
                <Home className="h-3.5 w-3.5" />
                Accueil
              </Link>
              <ChevronRightIcon className="h-3.5 w-3.5" />
              <span className="text-white/80">Chambres</span>
            </div>

            <h1
              className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-3"
              style={{ fontFamily: templateFont }}
            >
              Nos Chambres
            </h1>

            {/* Stats */}
            <div className="flex items-center gap-6 text-white/60 text-sm">
              <span className="flex items-center gap-2">
                <BedDouble className="h-4 w-4" />
                {totalRooms} chambres
              </span>
              <span className="flex items-center gap-2">
                <Maximize className="h-4 w-4" />
                {roomTypes.length} types
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* STICKY SEARCH BAR */}
      {/* ============================================ */}
      <div className="sticky top-20 z-30 bg-white border-b border-tp/10 shadow-sm">
        <div className="container mx-auto px-4 md:px-12">
          <div className="py-3">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Check-in */}
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5">
                  <CalendarDays className="h-4 w-4 text-tp/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-tp/40 font-medium uppercase tracking-wider">Arrivée</p>
                    <DatePicker
                      date={checkInDate}
                      onSelect={setCheckInDate}
                      minDate={new Date()}
                    />
                  </div>
                </div>
                {/* Check-out */}
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5">
                  <CalendarDays className="h-4 w-4 text-tp/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-tp/40 font-medium uppercase tracking-wider">Départ</p>
                    <DatePicker
                      date={checkOutDate}
                      onSelect={setCheckOutDate}
                      minDate={checkInDate || new Date()}
                    />
                  </div>
                </div>
                {/* Guests */}
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5">
                  <Users className="h-4 w-4 text-tp/40 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-tp/40 font-medium uppercase tracking-wider">Voyageurs</p>
                    <GuestSelector value={guestsNum} onChange={setGuestsNum} />
                  </div>
                </div>
              </div>
              <button
                onClick={handleSearch}
                className="bg-tp hover:bg-th text-white rounded-xl h-12 px-8 font-medium transition-colors flex items-center justify-center gap-2 shrink-0"
              >
                <Search className="h-4 w-4" />
                Rechercher
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================ */}
      {/* ROOMS LIST - Alternating layout */}
      {/* ============================================ */}
      <main className="bg-gray-50/50 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-12">
          <div className="space-y-10">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
                  <div className={`flex flex-col ${i % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                    <div className="md:w-1/2 aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-tp/10 shrink-0" />
                    <div className="flex-1 p-8 space-y-4">
                      <div className="h-7 bg-tp/10 rounded w-1/2" />
                      <div className="h-4 bg-tp/5 rounded w-full" />
                      <div className="h-4 bg-tp/5 rounded w-3/4" />
                      <div className="h-4 bg-tp/5 rounded w-2/3" />
                      <div className="flex gap-2 pt-4">
                        <div className="h-8 bg-tp/5 rounded-lg w-20" />
                        <div className="h-8 bg-tp/5 rounded-lg w-20" />
                        <div className="h-8 bg-tp/5 rounded-lg w-20" />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              roomTypes.map((room, index) => {
                const roomId = room.id || room._id || "";
                const avail = availability[roomId];
                const image = room.photoUrl || "";
                const whatsappLink = getWhatsappLink(room.name);
                const isReversed = index % 2 !== 0;

                return (
                  <div
                    key={roomId}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500"
                  >
                    <div className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"}`}>
                      {/* Image Section */}
                      <Link
                        href={`/rooms/${roomId}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guestsNum}`}
                        className="relative md:w-1/2 shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[380px] overflow-hidden group cursor-pointer block"
                      >
                        {image ? (
                          <img
                            src={image}
                            alt={room.name}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-tp/10 to-tp/5 flex items-center justify-center">
                            <BedDouble className="h-20 w-20 text-tp/15" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />

                        {/* Availability badge */}
                        {checkIn && checkOut && avail && (
                          <div className={`absolute top-4 left-4 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-sm ${
                            avail.available
                              ? "bg-green-500/90 text-white"
                              : "bg-red-500/90 text-white"
                          }`}>
                            {avail.available ? `${avail.roomsAvailable} disponible${avail.roomsAvailable > 1 ? "s" : ""}` : "Complet"}
                          </div>
                        )}
                        {checkingAvailability === roomId && (
                          <div className="absolute top-4 left-4 rounded-full px-3 py-1.5 text-xs font-medium bg-white/90 text-tp/60 backdrop-blur-sm">
                            Vérification...
                          </div>
                        )}

                        {/* Room count badge */}
                        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                          {room.totalRooms} chambre{room.totalRooms > 1 ? "s" : ""} disponible{room.totalRooms > 1 ? "s" : ""}
                        </div>
                      </Link>

                      {/* Content Section */}
                      <div className="md:w-1/2 p-6 md:p-8 lg:p-10 flex flex-col">
                        {/* Name */}
                        <h2
                          className="text-xl md:text-2xl font-bold text-tp mb-2"
                          style={{ fontFamily: templateFont }}
                        >
                          {room.name}
                        </h2>

                        {/* Price */}
                        <div className="flex items-baseline gap-1 mb-4">
                          <span className="text-2xl font-bold text-tp">
                            {formatPrice(avail?.nightlyRate || room.basePrice, hotel.currency)}
                          </span>
                          <span className="text-sm text-tp/40">/ nuit</span>
                        </div>

                        {/* Specs row */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-tp/50 mb-4 pb-4 border-b border-tp/8">
                          <span className="flex items-center gap-1.5">
                            <Users className="h-4 w-4" />
                            {room.maxOccupancy} pers.
                          </span>
                          {room.size && (
                            <span className="flex items-center gap-1.5">
                              <Maximize className="h-4 w-4" />
                              {room.size} m²
                            </span>
                          )}
                          {room.beds?.map((bed, i) => {
                            const Icon = bedIcons[bed.type] || BedDouble;
                            return (
                              <span key={i} className="flex items-center gap-1.5">
                                <Icon className="h-4 w-4" />
                                {bed.count}x {bedLabels[bed.type] || bed.type}
                              </span>
                            );
                          })}
                        </div>

                        {/* Description */}
                        {room.description && (
                          <p className="text-sm text-tp/50 leading-relaxed mb-5 line-clamp-3">
                            {room.description}
                          </p>
                        )}

                        {/* Amenities badges (max 6) */}
                        {room.amenities?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-auto pb-5">
                            {room.amenities.slice(0, 6).map((amenity) => {
                              const Icon = amenityIcons[amenity] || Sparkles;
                              return (
                                <span
                                  key={amenity}
                                  className="inline-flex items-center gap-1.5 text-[11px] bg-tp/5 text-tp/60 px-2.5 py-1.5 rounded-lg"
                                >
                                  <Icon className="h-3 w-3" />
                                  {amenityLabels[amenity] || amenity}
                                </span>
                              );
                            })}
                            {room.amenities.length > 6 && (
                              <span className="text-[11px] text-tp/30 px-2 py-1.5">
                                +{room.amenities.length - 6}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Total if dates */}
                        {checkIn && checkOut && avail?.available && (
                          <div className="bg-green-50 rounded-xl px-4 py-3 mb-5">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-green-700">
                                Total pour {avail.nights} nuit{avail.nights > 1 ? "s" : ""}
                              </span>
                              <span className="text-lg font-bold text-green-700">
                                {formatPrice(avail.totalPrice, hotel.currency)}
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Buttons */}
                        <div className="flex gap-3 mt-auto">
                          {whatsappLink ? (
                            <a
                              href={whatsappLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 bg-tp hover:bg-th text-white rounded-xl h-11 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                            >
                              Réserver
                              <ArrowRight className="h-4 w-4" />
                            </a>
                          ) : (
                            <a
                              href={`tel:${hotel.phone}`}
                              className="flex-1 bg-tp hover:bg-th text-white rounded-xl h-11 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                            >
                              Réserver
                              <ArrowRight className="h-4 w-4" />
                            </a>
                          )}
                          <Link
                            href={`/rooms/${roomId}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guestsNum}`}
                            className="flex-1 border border-tp/15 text-tp hover:bg-tp/5 rounded-xl h-11 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                          >
                            Plus de détails
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>

      {/* ============================================ */}
      {/* INFOS PRATIQUES */}
      {/* ============================================ */}
      <section className="bg-white py-14 px-4 md:px-12">
        <div className="container mx-auto">
          <h2
            className="text-2xl font-bold text-tp mb-8 text-center"
            style={{ fontFamily: templateFont }}
          >
            Informations pratiques
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Check-in / Check-out */}
            <div className="bg-gray-50 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-tp/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-tp" />
              </div>
              <h3 className="font-semibold text-tp mb-2">Horaires</h3>
              <div className="text-sm text-tp/50 space-y-1">
                <p>Check-in : <strong className="text-tp">{hotel.checkInTime || "08:00"}</strong></p>
                <p>Check-out : <strong className="text-tp">{hotel.checkOutTime || "12:00"}</strong></p>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-gray-50 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-tp/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-6 w-6 text-tp" />
              </div>
              <h3 className="font-semibold text-tp mb-2">Moyens de paiement</h3>
              <div className="text-sm text-tp/50 space-y-1">
                <p>Espèces, Mobile Money</p>
                <p>Virement bancaire</p>
              </div>
            </div>

            {/* Cancellation */}
            <div className="bg-gray-50 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-tp/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-tp" />
              </div>
              <h3 className="font-semibold text-tp mb-2">Annulation</h3>
              <div className="text-sm text-tp/50 space-y-1">
                <p>Gratuite jusqu&apos;à <strong className="text-tp">{hotel.policies?.cancellationHours || 48}h</strong></p>
                <p>avant la date d&apos;arrivée</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer hotel={hotel} />
    </>
  );
}
