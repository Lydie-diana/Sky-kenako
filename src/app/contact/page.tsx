"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Loader2,
  ChevronRight,
  ChevronDown,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getHotel, sendContact, type HotelData } from "@/lib/api";
import { HOTEL_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

const countries = [
  { code: "CM", name: "Cameroun", dial: "+237", flag: "🇨🇲" },
  { code: "FR", name: "France", dial: "+33", flag: "🇫🇷" },
  { code: "GA", name: "Gabon", dial: "+241", flag: "🇬🇦" },
  { code: "GQ", name: "Guinée Éq.", dial: "+240", flag: "🇬🇶" },
  { code: "CG", name: "Congo", dial: "+242", flag: "🇨🇬" },
  { code: "CD", name: "RD Congo", dial: "+243", flag: "🇨🇩" },
  { code: "TD", name: "Tchad", dial: "+235", flag: "🇹🇩" },
  { code: "CF", name: "Centrafrique", dial: "+236", flag: "🇨🇫" },
  { code: "NG", name: "Nigeria", dial: "+234", flag: "🇳🇬" },
  { code: "SN", name: "Sénégal", dial: "+221", flag: "🇸🇳" },
  { code: "CI", name: "Côte d'Ivoire", dial: "+225", flag: "🇨🇮" },
  { code: "BE", name: "Belgique", dial: "+32", flag: "🇧🇪" },
  { code: "CH", name: "Suisse", dial: "+41", flag: "🇨🇭" },
  { code: "CA", name: "Canada", dial: "+1", flag: "🇨🇦" },
  { code: "US", name: "États-Unis", dial: "+1", flag: "🇺🇸" },
  { code: "GB", name: "Royaume-Uni", dial: "+44", flag: "🇬🇧" },
  { code: "DE", name: "Allemagne", dial: "+49", flag: "🇩🇪" },
  { code: "MA", name: "Maroc", dial: "+212", flag: "🇲🇦" },
  { code: "TN", name: "Tunisie", dial: "+216", flag: "🇹🇳" },
  { code: "DZ", name: "Algérie", dial: "+213", flag: "🇩🇿" },
];

export default function ContactPage() {
  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getHotel()
      .then(setHotel)
      .catch(() => setHotel(HOTEL_FALLBACK));
  }, []);

  // Close country dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const coverImage =
    hotel.coverImage ||
    (hotel.photos && hotel.photos.length > 0
      ? hotel.photos[0].url
      : "/polygone.jpg");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSending(true);

    try {
      await sendContact({
        name,
        email,
        phone: phone ? `${selectedCountry.dial} ${phone}` : undefined,
        message,
      });
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(
        "Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone."
      );
    } finally {
      setSending(false);
    }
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

  return (
    <>
      <Navigation hotel={hotel} transparent />

      {/* ============================================ */}
      {/* 1. HERO — Titre centré + sous-titre + breadcrumb */}
      {/* ============================================ */}
      <section className="relative h-[40vh] min-h-[280px] max-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={coverImage}
            alt={hotel.name}
            className={`w-full h-full object-cover transition-all duration-[1.5s] ${heroLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.08]"}`}
            onLoad={() => setHeroLoaded(true)}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white italic leading-[1.1]"
            style={{ fontFamily: templateFont }}
          >
            Contactez-nous
          </h1>

          <p className="text-white/60 mt-4 text-sm md:text-base max-w-md leading-relaxed">
            Notre équipe est à votre disposition pour répondre à toutes vos
            questions
          </p>

          <div className="flex items-center gap-2 mt-5 text-[13px] text-white/50">
            <Link
              href="/"
              className="hover:text-white/80 transition-colors duration-300"
            >
              Accueil
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white/70">Contact</span>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 2. PRENEZ CONTACT — Infos (gauche) + Formulaire (droite) */}
      {/* ============================================ */}
      <section className="pt-8 pb-16 md:pb-24 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* ---- Colonne gauche : infos de contact ---- */}
            <div>
              <h2
                className="text-2xl md:text-3xl italic text-tp mb-4"
                style={{ fontFamily: templateFont }}
              >
                Prenez Contact
              </h2>
              <p className="text-sm text-tp/50 leading-relaxed mb-8">
                N&apos;hésitez pas à nous contacter pour toute question
                concernant votre séjour, une réservation ou un événement.
              </p>

              {/* 4 cartes en grille 2×2 */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {/* Carte Téléphone */}
                <a
                  href={`tel:${hotel.phone || "+237680437166"}`}
                  className="group bg-[#faf9f7] rounded-2xl p-5 border border-tp/[0.06] hover:border-tp/15 hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-11 w-11 rounded-xl bg-tp/5 group-hover:bg-tp flex items-center justify-center mb-3 transition-all duration-300">
                    <Phone className="h-5 w-5 text-tp group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-sm font-semibold text-tp mb-0.5">
                    {hotel.phone || "+237 680 43 71 66"}
                  </p>
                  <p className="text-xs text-tp/40">Disponible 24h/24</p>
                </a>

                {/* Carte Email */}
                <a
                  href={`mailto:${hotel.email || "hotellespolygones@gmail.com"}`}
                  className="group bg-[#faf9f7] rounded-2xl p-5 border border-tp/[0.06] hover:border-tp/15 hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-11 w-11 rounded-xl bg-tp/5 group-hover:bg-tp flex items-center justify-center mb-3 transition-all duration-300">
                    <Mail className="h-5 w-5 text-tp group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-sm font-semibold text-tp mb-0.5 truncate">
                    {hotel.email || "hotellespolygones@gmail.com"}
                  </p>
                  <p className="text-xs text-tp/40">Réponse sous 24h</p>
                </a>

                {/* Carte WhatsApp */}
                <a
                  href={`https://wa.me/${(hotel.whatsapp || "+237680437166").replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#faf9f7] rounded-2xl p-5 border border-tp/[0.06] hover:border-tp/15 hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-11 w-11 rounded-xl bg-tp/5 group-hover:bg-tp flex items-center justify-center mb-3 transition-all duration-300">
                    <MessageCircle className="h-5 w-5 text-tp group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-sm font-semibold text-tp mb-0.5">
                    {hotel.whatsapp || "+237 680 43 71 66"}
                  </p>
                  <p className="text-xs text-tp/40">Réponse rapide</p>
                </a>

                {/* Carte Adresse */}
                <div className="group bg-[#faf9f7] rounded-2xl p-5 border border-tp/[0.06]">
                  <div className="h-11 w-11 rounded-xl bg-tp/5 flex items-center justify-center mb-3">
                    <MapPin className="h-5 w-5 text-tp" />
                  </div>
                  <p className="text-sm font-semibold text-tp mb-0.5">
                    {hotel.address?.city || "Kribi"}, Cameroun
                  </p>
                  <p className="text-xs text-tp/40">
                    {hotel.address?.street || "Nnanga Django"}
                  </p>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div>
                <p className="text-sm font-semibold text-tp mb-3">
                  Réseaux sociaux :
                </p>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Instagram, label: "Instagram" },
                    { icon: Youtube, label: "YouTube" },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      aria-label={label}
                      className="h-10 w-10 rounded-full bg-tp/5 hover:bg-tp flex items-center justify-center transition-all duration-300 group"
                    >
                      <Icon className="h-4 w-4 text-tp group-hover:text-white transition-colors duration-300" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ---- Colonne droite : formulaire ---- */}
            <div>
              <div className="bg-[#faf9f7] rounded-3xl p-7 md:p-9 border border-tp/[0.06]">
                <h2
                  className="text-xl md:text-2xl italic text-tp mb-6"
                  style={{ fontFamily: templateFont }}
                >
                  Envoyez-nous un message
                </h2>

                {sent ? (
                  <div className="bg-tp/[0.04] border border-tp/10 rounded-2xl p-8 text-center">
                    <div className="h-14 w-14 rounded-full bg-tp/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-7 w-7 text-tp" />
                    </div>
                    <h3 className="text-lg font-semibold text-tp mb-2">
                      Message envoyé !
                    </h3>
                    <p className="text-sm text-tp/60 mb-2">
                      Nous avons bien reçu votre message et vous répondrons dans
                      les plus brefs délais.
                    </p>
                    <p className="text-sm text-tp/50 mb-6 flex items-center justify-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      Pensez à consulter vos e-mails pour notre réponse.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="text-sm font-medium text-tp underline underline-offset-2 hover:text-th"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-tp/40 font-medium mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="votre@email.com"
                        className="w-full border border-tp/10 bg-white rounded-xl px-4 py-3 text-sm text-tp placeholder:text-tp/25 focus:border-tp/30 focus:ring-2 focus:ring-tp/5 outline-none transition-all"
                      />
                    </div>

                    {/* Téléphone avec sélecteur de pays */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-tp/40 font-medium mb-1.5">
                        Téléphone
                      </label>
                      <div className="flex" ref={dropdownRef}>
                        <div className="relative shrink-0">
                          <button
                            type="button"
                            onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                            className="flex items-center gap-1.5 bg-white border border-tp/10 border-r-0 rounded-l-xl px-3 py-3 text-sm text-tp hover:bg-tp/[0.02] transition-colors h-full"
                          >
                            <span className="text-base leading-none">{selectedCountry.flag}</span>
                            <span className="text-tp/60 font-medium text-xs">{selectedCountry.dial}</span>
                            <ChevronDown className={`h-3 w-3 text-tp/30 transition-transform duration-200 ${countryDropdownOpen ? "rotate-180" : ""}`} />
                          </button>

                          {countryDropdownOpen && (
                            <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl border border-tp/10 shadow-xl shadow-black/10 z-50 max-h-60 overflow-y-auto">
                              {countries.map((country) => (
                                <button
                                  key={country.code}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCountry(country);
                                    setCountryDropdownOpen(false);
                                  }}
                                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm hover:bg-tp/[0.04] transition-colors ${
                                    selectedCountry.code === country.code ? "bg-tp/[0.06]" : ""
                                  }`}
                                >
                                  <span className="text-base leading-none">{country.flag}</span>
                                  <span className="text-tp/70 truncate flex-1 text-left">{country.name}</span>
                                  <span className="text-tp/40 text-xs font-medium">{country.dial}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="6XX XXX XXX"
                          className="w-full border border-tp/10 bg-white rounded-r-xl px-4 py-3 text-sm text-tp placeholder:text-tp/25 focus:border-tp/30 focus:ring-2 focus:ring-tp/5 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Nom complet */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-tp/40 font-medium mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Votre nom complet"
                        className="w-full border border-tp/10 bg-white rounded-xl px-4 py-3 text-sm text-tp placeholder:text-tp/25 focus:border-tp/30 focus:ring-2 focus:ring-tp/5 outline-none transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-tp/40 font-medium mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Écrivez votre message ici..."
                        className="w-full border border-tp/10 bg-white rounded-xl px-4 py-3 text-sm text-tp placeholder:text-tp/25 focus:border-tp/30 focus:ring-2 focus:ring-tp/5 outline-none transition-all resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full inline-flex items-center justify-center gap-2 bg-tp text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-th transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Envoyer
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 3. CARTE GOOGLE MAPS */}
      {/* ============================================ */}
      <section className="bg-[#faf9f7]">
        <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="aspect-[16/7] bg-white rounded-2xl overflow-hidden border border-tp/8">
            <iframe
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${mapQuery}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Localisation - ${hotel.name}`}
            />
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 4. HORAIRES D'OUVERTURE */}
      {/* ============================================ */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-3xl italic text-tp mb-3"
              style={{ fontFamily: templateFont }}
            >
              Horaires d&apos;ouverture
            </h2>
            <p className="text-tp/40 text-sm">
              Notre équipe vous accueille à tout moment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {/* Réception */}
            <div className="bg-[#faf9f7] rounded-2xl p-6 border border-tp/[0.06] text-center">
              <div className="h-12 w-12 rounded-xl bg-tp/5 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-5 w-5 text-tp" />
              </div>
              <h3 className="text-sm font-semibold text-tp mb-1">Réception</h3>
              <p className="text-sm text-tp/50">24h/24, 7j/7</p>
            </div>

            {/* Check-in */}
            <div className="bg-[#faf9f7] rounded-2xl p-6 border border-tp/[0.06] text-center">
              <div className="h-12 w-12 rounded-xl bg-tp/5 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-5 w-5 text-tp" />
              </div>
              <h3 className="text-sm font-semibold text-tp mb-1">Check-in</h3>
              <p className="text-sm text-tp/50">
                À partir de {hotel.checkInTime || "08:00"}
              </p>
            </div>

            {/* Check-out */}
            <div className="bg-[#faf9f7] rounded-2xl p-6 border border-tp/[0.06] text-center">
              <div className="h-12 w-12 rounded-xl bg-tp/5 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-5 w-5 text-tp" />
              </div>
              <h3 className="text-sm font-semibold text-tp mb-1">Check-out</h3>
              <p className="text-sm text-tp/50">
                Jusqu&apos;à {hotel.checkOutTime || "12:00"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer avant footer */}
      <div className="h-2" />

      <Footer hotel={hotel} />
    </>
  );
}
