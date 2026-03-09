"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { format, differenceInDays, addDays } from "date-fns";
import { fr } from "date-fns/locale";
import {
  ArrowLeft,
  BedDouble,
  Users,
  Calendar,
  Shield,
  Clock,
  CheckCircle2,
  Loader2,
  User,
  Mail,
  Phone,
  MessageSquare,
  Sparkles,
  Star,
  Tag,
  Bath,
  Maximize,
  ChevronRight,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CalendarInput } from "@/components/ui/date-picker";
import { PhoneInput } from "@/components/ui/phone-input";
import { formatPrice } from "@/lib/utils";
import {
  getHotel,
  getRoom,
  checkAvailability,
  createBooking,
  type HotelData,
  type RoomTypeData,
  type AvailabilityData,
} from "@/lib/api";
import { HOTEL_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

type Step = 1 | 2 | 3;

const STEPS = [
  { num: 1 as Step, label: "Dates & Séjour", icon: Calendar },
  { num: 2 as Step, label: "Vos informations", icon: User },
  { num: 3 as Step, label: "Confirmation", icon: CheckCircle2 },
];

export default function BookPage() {
  return (
    <Suspense>
      <BookContent />
    </Suspense>
  );
}

function BookContent() {
  const searchParams = useSearchParams();

  const roomId = searchParams.get("room") || "";
  const initialCheckIn = searchParams.get("checkIn") || "";
  const initialCheckOut = searchParams.get("checkOut") || "";
  const initialGuests = parseInt(searchParams.get("guests") || "2", 10);

  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [room, setRoom] = useState<(RoomTypeData & { photoUrls?: { url: string }[] }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [availability, setAvailability] = useState<AvailabilityData | null>(null);
  const [checkingAvailability, setCheckingAvailability] = useState(false);

  // Step state
  const [step, setStep] = useState<Step>(1);

  // Step 1: Dates
  const [checkInDate, setCheckInDate] = useState<Date | undefined>(
    initialCheckIn ? new Date(initialCheckIn) : undefined
  );
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>(
    initialCheckOut ? new Date(initialCheckOut) : undefined
  );
  const [guests, setGuests] = useState(initialGuests);

  // Step 2: Guest info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [showPromo, setShowPromo] = useState(false);

  // Step 3: Submit
  const [submitting, setSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    reservationId: string;
    confirmationCode: string;
    totalAmount: number;
  } | null>(null);
  const [error, setError] = useState("");

  const contentRef = useRef<HTMLDivElement>(null);

  // ─── Load data ───
  useEffect(() => {
    getHotel().then(setHotel).catch(() => setHotel(HOTEL_FALLBACK));

    if (roomId) {
      getRoom(roomId)
        .then((data) => {
          setRoom(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [roomId]);

  // ─── Check availability when dates change ───
  useEffect(() => {
    if (checkInDate && checkOutDate && roomId) {
      const checkIn = format(checkInDate, "yyyy-MM-dd");
      const checkOut = format(checkOutDate, "yyyy-MM-dd");
      setCheckingAvailability(true);
      checkAvailability(roomId, checkIn, checkOut)
        .then(setAvailability)
        .catch(() => setAvailability(null))
        .finally(() => setCheckingAvailability(false));
    }
  }, [checkInDate, checkOutDate, roomId]);

  // ─── Computed ───
  const nights =
    checkInDate && checkOutDate
      ? differenceInDays(checkOutDate, checkInDate)
      : 0;

  const totalPrice = availability?.totalPrice || (room ? room.basePrice * nights : 0);
  const nightlyRate = availability?.nightlyRate || room?.basePrice || 0;

  const formatDateDisplay = (d: Date | undefined) => {
    if (!d) return "—";
    try {
      return format(d, "EEE dd MMM yyyy", { locale: fr });
    } catch {
      return "—";
    }
  };

  const mainPhoto = room?.photoUrl || room?.photoUrls?.[0]?.url || "";
  const totalBeds = room?.beds?.reduce((sum, b) => sum + b.count, 0) || 0;

  const canProceedStep1 = checkInDate && checkOutDate && nights > 0 && availability?.available !== false;
  const canProceedStep2 = firstName.trim() && lastName.trim() && email.trim() && phone.trim();

  // ─── Navigation ───
  const goToStep = (s: Step) => {
    setStep(s);
    contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ─── Submit ───
  const handleSubmit = async () => {
    if (!room || !canProceedStep2 || !checkInDate || !checkOutDate) return;
    setSubmitting(true);
    setError("");

    try {
      const result = await createBooking({
        roomTypeId: room.id || room._id || roomId,
        checkInDate: format(checkInDate, "yyyy-MM-dd"),
        checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
        adults: guests,
        guestFirstName: firstName,
        guestLastName: lastName,
        guestEmail: email,
        guestPhone: phone,
        specialRequests: specialRequests || undefined,
        promoCode: promoCode || undefined,
      });

      setBookingResult({
        reservationId: result.reservationId,
        confirmationCode: result.confirmationCode,
        totalAmount: result.totalAmount,
      });
      goToStep(3);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Une erreur est survenue";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  // ─── Loading ───
  if (loading) {
    return (
      <>
        <Navigation hotel={hotel} />
        <div className="pt-20 min-h-screen bg-stone-50/50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 text-tp/30 animate-spin" />
            <p className="text-tp/40 text-sm">Chargement...</p>
          </div>
        </div>
      </>
    );
  }

  // ─── No room ───
  if (!room) {
    return (
      <>
        <Navigation hotel={hotel} />
        <div className="pt-20 min-h-screen bg-stone-50/50 flex flex-col items-center justify-center gap-4">
          <BedDouble className="h-16 w-16 text-tp/10" />
          <p className="text-tp/40 text-lg">Chambre introuvable</p>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 bg-tp hover:bg-th text-white rounded-xl h-11 px-6 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Voir les chambres
          </Link>
        </div>
        <Footer hotel={hotel} />
      </>
    );
  }

  return (
    <>
      <Navigation hotel={hotel} />

      <div className="pt-20 min-h-screen bg-stone-50/50">
        {/* HEADER */}
        <div className="bg-white border-b border-tp/5">
          <div className="container mx-auto px-4 md:px-12 py-5">
            <Link
              href={`/rooms/${roomId}?checkIn=${checkInDate ? format(checkInDate, "yyyy-MM-dd") : ""}&checkOut=${checkOutDate ? format(checkOutDate, "yyyy-MM-dd") : ""}&guests=${guests}`}
              className="inline-flex items-center gap-2 text-tp/40 hover:text-tp text-sm transition-colors mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à la chambre
            </Link>

            <h1
              className="text-3xl md:text-4xl font-bold text-tp italic"
              style={{ fontFamily: templateFont }}
            >
              Réservation
            </h1>
            <p className="text-tp/40 text-sm mt-1">
              Complétez vos informations pour finaliser votre réservation
            </p>
          </div>
        </div>

        {/* STEPPER */}
        <div className="bg-white border-b border-tp/5">
          <div className="container mx-auto px-4 md:px-12 py-5">
            <div className="flex items-center justify-center">
              {STEPS.map((s, i) => {
                const isActive = step === s.num;
                const isDone = step > s.num || (s.num === 3 && bookingResult);
                return (
                  <div key={s.num} className="flex items-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (s.num < step && !bookingResult) goToStep(s.num);
                      }}
                      disabled={s.num > step || !!bookingResult}
                      className="flex items-center gap-2.5 group"
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isDone
                          ? "bg-tp text-white shadow-sm shadow-tp/20"
                          : isActive
                          ? "bg-tp text-white shadow-sm shadow-tp/20"
                          : "bg-tp/5 text-tp/20"
                      }`}>
                        {isDone && !isActive ? (
                          <CheckCircle2 className="h-4.5 w-4.5" />
                        ) : (
                          <span className="text-sm font-bold">{s.num}</span>
                        )}
                      </div>
                      <span className={`hidden sm:inline text-sm font-medium whitespace-nowrap transition-colors ${
                        isActive || isDone ? "text-tp" : "text-tp/25"
                      } ${s.num < step && !bookingResult ? "group-hover:text-tp/70 cursor-pointer" : ""}`}>
                        {s.label}
                      </span>
                    </button>
                    {i < STEPS.length - 1 && (
                      <div className={`w-12 sm:w-20 h-0.5 mx-3 rounded-full transition-all duration-300 ${
                        step > s.num ? "bg-tp" : "bg-tp/10"
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div ref={contentRef} className="container mx-auto px-4 md:px-12 py-8 md:py-10">
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* LEFT: Steps content (3 cols) */}
            <div className="lg:col-span-3 space-y-6">

              {/* ═══ STEP 1: DATES ═══ */}
              {step === 1 && (
                <div className="bg-white rounded-2xl border border-tp/5 shadow-sm">
                  <div className="p-6 md:p-8 border-b border-tp/5">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-10 h-10 bg-tp/5 rounded-xl flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-tp/50" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-tp">Dates de séjour</h2>
                        <p className="text-tp/35 text-xs">Sélectionnez vos dates d&apos;arrivée et de départ</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                          Date d&apos;arrivée
                        </label>
                        <CalendarInput
                          date={checkInDate}
                          onSelect={(d) => {
                            setCheckInDate(d);
                            if (d && checkOutDate && checkOutDate <= d) {
                              setCheckOutDate(addDays(d, 1));
                            }
                          }}
                          placeholder="Sélectionner"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                          Date de départ
                        </label>
                        <CalendarInput
                          date={checkOutDate}
                          onSelect={setCheckOutDate}
                          minDate={checkInDate ? addDays(checkInDate, 1) : addDays(new Date(), 1)}
                          placeholder="Sélectionner"
                        />
                      </div>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                        Nombre de voyageurs
                      </label>
                      <div className="relative">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-tp/25" />
                        <select
                          value={guests}
                          onChange={(e) => setGuests(parseInt(e.target.value, 10))}
                          className="w-full h-12 pl-11 pr-4 border border-tp/10 rounded-xl text-sm text-tp bg-white appearance-none focus:outline-none focus:border-tp/30 focus:ring-2 focus:ring-tp/5 transition-all cursor-pointer"
                        >
                          {Array.from({ length: room.maxOccupancy || 6 }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n}>
                              {n} voyageur{n > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Availability status */}
                    {checkingAvailability && (
                      <div className="flex items-center gap-2 text-sm text-tp/40">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Vérification de la disponibilité...
                      </div>
                    )}

                    {availability && !checkingAvailability && (
                      <div className={`rounded-xl p-4 text-sm ${
                        availability.available
                          ? "bg-tp/5 text-tp"
                          : "bg-red-50 text-red-600"
                      }`}>
                        {availability.available ? (
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>
                              Disponible — {availability.roomsAvailable} chambre{availability.roomsAvailable > 1 ? "s" : ""} restante{availability.roomsAvailable > 1 ? "s" : ""}
                            </span>
                          </div>
                        ) : (
                          <span>Cette chambre n&apos;est pas disponible pour les dates sélectionnées</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Step 1 footer */}
                  <div className="p-6 md:p-8 border-t border-tp/5 bg-stone-50/50">
                    <button
                      onClick={() => goToStep(2)}
                      disabled={!canProceedStep1}
                      className="w-full h-12 bg-tp hover:bg-th disabled:bg-tp/20 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md disabled:shadow-none"
                    >
                      Continuer
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ═══ STEP 2: GUEST INFO ═══ */}
              {step === 2 && !bookingResult && (
                <>
                  {/* Guest details */}
                  <div className="bg-white rounded-2xl border border-tp/5 shadow-sm">
                    <div className="p-6 md:p-8 border-b border-tp/5 rounded-t-2xl">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="w-10 h-10 bg-tp/5 rounded-xl flex items-center justify-center">
                          <User className="h-5 w-5 text-tp/50" />
                        </div>
                        <div>
                          <h2 className="text-lg font-semibold text-tp">Informations personnelles</h2>
                          <p className="text-tp/35 text-xs">Ces informations seront utilisées pour votre réservation</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 md:p-8 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                            Prénom *
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-tp/25" />
                            <input
                              type="text"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              placeholder="Jean"
                              className="w-full h-12 pl-11 pr-4 border border-tp/10 rounded-xl text-sm text-tp placeholder:text-tp/20 bg-white focus:outline-none focus:border-tp/30 focus:ring-2 focus:ring-tp/5 transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                            Nom *
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-tp/25" />
                            <input
                              type="text"
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              placeholder="Dupont"
                              className="w-full h-12 pl-11 pr-4 border border-tp/10 rounded-xl text-sm text-tp placeholder:text-tp/20 bg-white focus:outline-none focus:border-tp/30 focus:ring-2 focus:ring-tp/5 transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                          Email *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-tp/25" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jean.dupont@email.com"
                            className="w-full h-12 pl-11 pr-4 border border-tp/10 rounded-xl text-sm text-tp placeholder:text-tp/20 bg-white focus:outline-none focus:border-tp/30 focus:ring-2 focus:ring-tp/5 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                          Téléphone *
                        </label>
                        <PhoneInput
                          value={phone}
                          onChange={setPhone}
                        />
                      </div>
                      {/* Promo code */}
                      <div className="pt-2 border-t border-tp/5">
                        {!showPromo ? (
                          <button
                            onClick={() => setShowPromo(true)}
                            className="flex items-center gap-2 text-sm text-tp/40 hover:text-tp transition-colors"
                          >
                            <Tag className="h-4 w-4" />
                            J&apos;ai un code promo
                          </button>
                        ) : (
                          <div>
                            <label className="block text-xs font-medium text-tp/50 mb-2 uppercase tracking-wider">
                              Code promo
                            </label>
                            <div className="relative">
                              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-tp/25" />
                              <input
                                type="text"
                                value={promoCode}
                                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                placeholder="PROMO2026"
                                className="w-full h-12 pl-11 pr-4 border border-tp/10 rounded-xl text-sm text-tp placeholder:text-tp/20 bg-white focus:outline-none focus:border-tp/30 focus:ring-2 focus:ring-tp/5 transition-all uppercase"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                      <p className="text-sm text-red-600">{error}</p>
                    </div>
                  )}

                  {/* Step 2 footer */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => goToStep(1)}
                      className="h-12 px-6 border border-tp/10 text-tp/60 hover:text-tp hover:border-tp/20 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Retour
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={!canProceedStep2 || submitting}
                      className="flex-1 h-12 bg-tp hover:bg-th disabled:bg-tp/20 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md disabled:shadow-none"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Réservation en cours...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Confirmer la réservation
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}

            </div>

            {/* RIGHT: Sidebar (2 cols) — hidden on confirmation step */}
            <div className={`lg:col-span-2 ${step === 3 && bookingResult ? "hidden" : ""}`}>
              <div className="sticky top-28 space-y-5">
                {/* Room card */}
                <div className="bg-white rounded-2xl border border-tp/5 shadow-sm overflow-hidden">
                  {mainPhoto && (
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={mainPhoto}
                        alt={room.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3
                          className="text-white font-bold text-lg italic"
                          style={{ fontFamily: templateFont }}
                        >
                          {room.name}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dates recap */}
                  <div className="p-5 border-b border-tp/5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[10px] text-tp/30 uppercase tracking-wider mb-0.5">Arrivée</p>
                        <p className="text-xs font-medium text-tp flex items-center gap-1.5">
                          <Calendar className="h-3 w-3 text-tp/30" />
                          {formatDateDisplay(checkInDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-tp/30 uppercase tracking-wider mb-0.5">Départ</p>
                        <p className="text-xs font-medium text-tp flex items-center gap-1.5">
                          <Calendar className="h-3 w-3 text-tp/30" />
                          {formatDateDisplay(checkOutDate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Room specs */}
                  <div className="p-5 border-b border-tp/5">
                    <div className="flex flex-wrap gap-4 text-xs text-tp/40">
                      <span className="flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5" />
                        {totalBeds} Lit{totalBeds > 1 ? "s" : ""}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath className="h-3.5 w-3.5" />
                        1 Bain
                      </span>
                      {room.size && (
                        <span className="flex items-center gap-1.5">
                          <Maximize className="h-3.5 w-3.5" />
                          {room.size} m²
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        {guests} pers.
                      </span>
                    </div>
                  </div>

                  {/* Price breakdown */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-tp/40">
                        {formatPrice(nightlyRate, hotel.currency)} &times; {nights} nuit{nights > 1 ? "s" : ""}
                      </span>
                      <span className="text-tp/60 font-medium">
                        {formatPrice(totalPrice, hotel.currency)}
                      </span>
                    </div>

                    {promoCode && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-tp/50 flex items-center gap-1.5">
                          <Tag className="h-3.5 w-3.5" />
                          Code: {promoCode}
                        </span>
                        <span className="text-tp font-medium">Appliqué</span>
                      </div>
                    )}

                    <div className="h-px bg-tp/5" />

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-tp">Total à régler sur place</span>
                      <span className="text-xl font-bold text-tp">
                        {formatPrice(totalPrice, hotel.currency)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust signals */}
                <div className="bg-white rounded-2xl border border-tp/5 shadow-sm p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-tp/5 rounded-lg flex items-center justify-center shrink-0">
                      <Shield className="h-4 w-4 text-tp/50" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-tp">Réservation sécurisée</p>
                      <p className="text-xs text-tp/35">Vos informations sont protégées</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-tp/5 rounded-lg flex items-center justify-center shrink-0">
                      <Clock className="h-4 w-4 text-tp/50" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-tp">Annulation gratuite</p>
                      <p className="text-xs text-tp/35">
                        Jusqu&apos;à {hotel.policies?.cancellationHours || 48}h avant l&apos;arrivée
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact */}
                {hotel.phone && (
                  <div className="text-center">
                    <p className="text-xs text-tp/25 mb-1">Besoin d&apos;aide ?</p>
                    <a
                      href={`tel:${hotel.phone}`}
                      className="text-sm text-tp/50 hover:text-tp transition-colors font-medium"
                    >
                      {hotel.phone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* ═══ STEP 3: CONFIRMATION — full width centered ═══ */}
            {step === 3 && bookingResult && (
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-2xl">
                  <div className="bg-white rounded-3xl border border-tp/5 shadow-lg overflow-hidden">
                    {/* Top banner with room photo */}
                    <div className="relative h-48 md:h-56 overflow-hidden">
                      {mainPhoto && (
                        <img
                          src={mainPhoto}
                          alt={room.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-b from-tp/60 via-tp/40 to-tp/80" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 ring-2 ring-white/30">
                          <CheckCircle2 className="h-7 w-7 text-white" />
                        </div>
                        <h2
                          className="text-2xl md:text-3xl font-bold text-white mb-1.5"
                          style={{ fontFamily: templateFont }}
                        >
                          Réservation confirmée
                        </h2>
                        <p className="text-white/70 text-sm">
                          Un email de confirmation a été envoyé à{" "}
                          <span className="text-white/90 font-medium">{email}</span>
                        </p>
                      </div>
                    </div>

                    {/* Confirmation code */}
                    <div className="px-6 md:px-8 -mt-5 relative z-10">
                      <div className="bg-tp rounded-2xl p-5 text-center shadow-lg shadow-tp/20">
                        <p className="text-[10px] text-white/50 uppercase tracking-[0.2em] mb-1">Code de confirmation</p>
                        <p className="text-2xl font-bold text-white tracking-widest">{bookingResult.confirmationCode}</p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-6 md:p-8 space-y-5 mt-2">
                      <div className="bg-stone-50/80 rounded-2xl p-5 md:p-6 space-y-5">
                        {/* Room */}
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-tp/5 rounded-xl flex items-center justify-center">
                            <BedDouble className="h-4 w-4 text-tp/40" />
                          </div>
                          <div>
                            <p className="text-[10px] text-tp/30 uppercase tracking-wider">Chambre</p>
                            <p className="text-sm font-semibold text-tp">{room.name}</p>
                          </div>
                        </div>

                        <div className="h-px bg-tp/8" />

                        {/* Dates */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-tp/5 rounded-xl flex items-center justify-center">
                              <Calendar className="h-4 w-4 text-tp/40" />
                            </div>
                            <div>
                              <p className="text-[10px] text-tp/30 uppercase tracking-wider">Arrivée</p>
                              <p className="text-sm font-semibold text-tp">{formatDateDisplay(checkInDate)}</p>
                              <p className="text-[11px] text-tp/30 mt-0.5">à partir de {hotel.checkInTime}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-tp/5 rounded-xl flex items-center justify-center">
                              <Calendar className="h-4 w-4 text-tp/40" />
                            </div>
                            <div>
                              <p className="text-[10px] text-tp/30 uppercase tracking-wider">Départ</p>
                              <p className="text-sm font-semibold text-tp">{formatDateDisplay(checkOutDate)}</p>
                              <p className="text-[11px] text-tp/30 mt-0.5">avant {hotel.checkOutTime}</p>
                            </div>
                          </div>
                        </div>

                        <div className="h-px bg-tp/8" />

                        {/* Guest */}
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-tp/5 rounded-xl flex items-center justify-center">
                            <User className="h-4 w-4 text-tp/40" />
                          </div>
                          <div>
                            <p className="text-[10px] text-tp/30 uppercase tracking-wider">Client</p>
                            <p className="text-sm font-semibold text-tp">{firstName} {lastName}</p>
                            <p className="text-[11px] text-tp/30 mt-0.5">{email} · {phone}</p>
                          </div>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="flex items-center justify-between bg-tp/[0.03] rounded-2xl p-5">
                        <div>
                          <p className="text-[10px] text-tp/30 uppercase tracking-wider">Montant total à régler sur place</p>
                          <p className="text-xs text-tp/40 mt-0.5">
                            {formatPrice(nightlyRate, hotel.currency)} × {nights} nuit{nights > 1 ? "s" : ""}
                          </p>
                        </div>
                        <p className="text-2xl font-bold text-tp" style={{ fontFamily: templateFont }}>
                          {formatPrice(bookingResult.totalAmount, hotel.currency)}
                        </p>
                      </div>

                      {/* Reservation ID */}
                      <p className="text-center text-[10px] text-tp/20 uppercase tracking-wider">
                        Réf. {bookingResult.reservationId}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="px-6 md:px-8 pb-6 md:pb-8 flex flex-col sm:flex-row gap-3">
                      <Link
                        href="/"
                        className="flex-1 h-12 border border-tp/10 text-tp/60 hover:text-tp hover:border-tp/20 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
                      >
                        Retour à l&apos;accueil
                      </Link>
                      {hotel.whatsapp && (
                        <a
                          href={`https://wa.me/${hotel.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                            `Bonjour, je viens de réserver (code: ${bookingResult.confirmationCode}). Je souhaite confirmer ma réservation.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 h-12 bg-tp hover:bg-th text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                        >
                          <Phone className="h-4 w-4" />
                          Contacter l&apos;hôtel
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer hotel={hotel} />
    </>
  );
}
