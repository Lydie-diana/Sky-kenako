"use client";

import Link from "next/link";
import { Crown, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import type { HotelData } from "@/lib/api";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Chambres", href: "/rooms" },
  { label: "Galerie", href: "/gallery" },
  { label: "Services", href: "/services" },
  { label: "A propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer({ hotel }: { hotel: HotelData }) {
  return (
    <footer className="bg-tp text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Hotel Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-9 w-9 bg-white/10 rounded-lg flex items-center justify-center">
                <Crown className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                {hotel.name}
              </span>
            </div>
            {hotel.description && (
              <p className="text-white/50 text-sm mb-5 line-clamp-3 leading-relaxed max-w-sm">
                {hotel.description}
              </p>
            )}
            <div className="flex items-center gap-2 text-sm text-white/50">
              <MapPin className="h-4 w-4 text-white/40" />
              <span>
                {hotel.address?.street && `${hotel.address.street}, `}
                {hotel.address?.city},{" "}
                {hotel.address?.country === "CM"
                  ? "Cameroun"
                  : hotel.address?.country}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white/80">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white/80">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              {hotel.phone && (
                <li>
                  <a
                    href={`tel:${hotel.phone}`}
                    className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors duration-200"
                  >
                    <Phone className="h-4 w-4" />
                    {hotel.phone}
                  </a>
                </li>
              )}
              {hotel.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${hotel.whatsapp.replace(/\D/g, "")}`}
                    className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors duration-200"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </li>
              )}
              {hotel.email && (
                <li>
                  <a
                    href={`mailto:${hotel.email}`}
                    className="flex items-center gap-2.5 text-white/50 hover:text-white transition-colors duration-200"
                  >
                    <Mail className="h-4 w-4" />
                    {hotel.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} {hotel.name}. Tous droits
            réservés.
          </p>
          <p className="text-xs text-white/30">
            Propulsé par{" "}
            <a
              href="https://honelia.com"
              className="text-white/50 hover:text-white transition-colors duration-200"
            >
              Honelia
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
