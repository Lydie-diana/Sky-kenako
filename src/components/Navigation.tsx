"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Crown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  User,
} from "lucide-react";
import type { HotelData } from "@/lib/api";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Chambres", href: "/rooms" },
  { label: "Galerie", href: "/gallery" },
  { label: "Services", href: "/services" },
  { label: "A propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navigation({ hotel, transparent = false }: { hotel: HotelData; transparent?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!transparent) return;
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  const isTransparent = transparent && !scrolled;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-tp/10"
      }`}>
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className={`h-9 w-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
              isTransparent ? "bg-white/20 backdrop-blur-sm" : "bg-tp"
            }`}>
              <Crown className="h-4 w-4 text-white" />
            </div>
            <span className={`font-bold text-lg tracking-tight hidden sm:inline ${
              isTransparent ? "text-white" : "text-tp"
            }`}>
              {hotel.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                  isTransparent
                    ? isActive(item.href)
                      ? "text-white bg-white/15"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                    : isActive(item.href)
                      ? "text-tp bg-tp/8"
                      : "text-tp/50 hover:text-tp hover:bg-tl"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/rooms"
              className={`text-sm px-5 h-9 hidden sm:flex items-center transition-all duration-300 rounded-lg font-medium ${
                isTransparent
                  ? "bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30"
                  : "bg-tp hover:bg-th text-white"
              }`}
            >
              Réserver
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden rounded-lg p-2 transition-colors ${
                isTransparent ? "text-white hover:bg-white/10" : "text-tp hover:bg-tl"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden">
          <div className="pt-20 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-6 py-4 text-sm font-medium transition-all duration-200 border-b border-tl ${
                  isActive(item.href)
                    ? "text-tp bg-tp/5"
                    : "text-tp/60 hover:text-tp hover:bg-tl/50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-6 pt-6">
              <Link
                href="/rooms"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-tp hover:bg-th text-white rounded-xl h-12 font-medium flex items-center justify-center"
              >
                Réserver maintenant
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Floating Button */}
      {hotel.whatsapp && (
        <a
          href={`https://wa.me/${hotel.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 h-14 w-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105"
        >
          <MessageCircle className="h-6 w-6 text-white fill-white" />
        </a>
      )}
    </>
  );
}
