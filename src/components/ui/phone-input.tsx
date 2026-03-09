"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const COUNTRIES = [
  { code: "CM", dial: "+237", flag: "🇨🇲", name: "Cameroun" },
  { code: "FR", dial: "+33", flag: "🇫🇷", name: "France" },
  { code: "CI", dial: "+225", flag: "🇨🇮", name: "Côte d'Ivoire" },
  { code: "SN", dial: "+221", flag: "🇸🇳", name: "Sénégal" },
  { code: "GA", dial: "+241", flag: "🇬🇦", name: "Gabon" },
  { code: "CG", dial: "+242", flag: "🇨🇬", name: "Congo" },
  { code: "CD", dial: "+243", flag: "🇨🇩", name: "RD Congo" },
  { code: "TD", dial: "+235", flag: "🇹🇩", name: "Tchad" },
  { code: "CF", dial: "+236", flag: "🇨🇫", name: "Centrafrique" },
  { code: "GQ", dial: "+240", flag: "🇬🇶", name: "Guinée équatoriale" },
  { code: "BJ", dial: "+229", flag: "🇧🇯", name: "Bénin" },
  { code: "TG", dial: "+228", flag: "🇹🇬", name: "Togo" },
  { code: "BF", dial: "+226", flag: "🇧🇫", name: "Burkina Faso" },
  { code: "ML", dial: "+223", flag: "🇲🇱", name: "Mali" },
  { code: "GN", dial: "+224", flag: "🇬🇳", name: "Guinée" },
  { code: "NE", dial: "+227", flag: "🇳🇪", name: "Niger" },
  { code: "MG", dial: "+261", flag: "🇲🇬", name: "Madagascar" },
  { code: "MA", dial: "+212", flag: "🇲🇦", name: "Maroc" },
  { code: "TN", dial: "+216", flag: "🇹🇳", name: "Tunisie" },
  { code: "DZ", dial: "+213", flag: "🇩🇿", name: "Algérie" },
  { code: "NG", dial: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "GH", dial: "+233", flag: "🇬🇭", name: "Ghana" },
  { code: "BE", dial: "+32", flag: "🇧🇪", name: "Belgique" },
  { code: "CH", dial: "+41", flag: "🇨🇭", name: "Suisse" },
  { code: "CA", dial: "+1", flag: "🇨🇦", name: "Canada" },
  { code: "US", dial: "+1", flag: "🇺🇸", name: "États-Unis" },
  { code: "GB", dial: "+44", flag: "🇬🇧", name: "Royaume-Uni" },
  { code: "DE", dial: "+49", flag: "🇩🇪", name: "Allemagne" },
  { code: "ES", dial: "+34", flag: "🇪🇸", name: "Espagne" },
  { code: "IT", dial: "+39", flag: "🇮🇹", name: "Italie" },
];

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function PhoneInput({ value, onChange, className }: PhoneInputProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(COUNTRIES[0]);
  const [search, setSearch] = useState("");
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Extract phone number without country code
  const phoneNumber = value.startsWith(selected.dial)
    ? value.slice(selected.dial.length).trim()
    : value.replace(/^\+\d{1,3}\s?/, "");

  const updatePosition = useCallback(() => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    updatePosition();
    setTimeout(() => searchRef.current?.focus(), 50);

    const handleClickOutside = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    };

    const handleScroll = () => updatePosition();

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, updatePosition]);

  const filtered = search
    ? COUNTRIES.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.dial.includes(search) ||
          c.code.toLowerCase().includes(search.toLowerCase())
      )
    : COUNTRIES;

  const handleSelect = (country: (typeof COUNTRIES)[0]) => {
    setSelected(country);
    onChange(country.dial + " " + phoneNumber);
    setOpen(false);
    setSearch("");
  };

  const handlePhoneChange = (val: string) => {
    onChange(selected.dial + " " + val);
  };

  return (
    <div ref={triggerRef} className={cn("relative", className)}>
      <div className="flex h-12 border border-tp/10 rounded-xl bg-white focus-within:border-tp/30 focus-within:ring-2 focus-within:ring-tp/5 transition-all">
        {/* Country selector */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1.5 px-3 border-r border-tp/10 hover:bg-tp/[0.02] transition-colors shrink-0 rounded-l-xl"
        >
          <span className="text-lg leading-none">{selected.flag}</span>
          <span className="text-xs text-tp/50 font-medium">{selected.dial}</span>
          <ChevronDown className={cn("h-3 w-3 text-tp/25 transition-transform", open && "rotate-180")} />
        </button>

        {/* Phone input */}
        <input
          type="tel"
          value={phoneNumber}
          onChange={(e) => handlePhoneChange(e.target.value)}
          placeholder="6XX XXX XXX"
          className="flex-1 px-3 text-sm text-tp placeholder:text-tp/20 bg-transparent focus:outline-none rounded-r-xl"
        />
      </div>

      {/* Dropdown via portal */}
      {open &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "fixed",
              top: dropdownPos.top,
              left: dropdownPos.left,
              width: dropdownPos.width,
              zIndex: 9999,
            }}
            className="bg-white rounded-xl shadow-2xl border border-tp/10 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
          >
            {/* Search */}
            <div className="p-2.5 border-b border-tp/5">
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un pays..."
                className="w-full h-9 px-3 text-sm text-tp placeholder:text-tp/25 bg-stone-50 rounded-lg focus:outline-none"
              />
            </div>

            {/* List */}
            <div className="overflow-y-auto max-h-56">
              {filtered.map((c) => (
                <button
                  key={c.code + c.dial}
                  type="button"
                  onClick={() => handleSelect(c)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3.5 py-2.5 text-sm hover:bg-tp/[0.03] transition-colors text-left",
                    selected.code === c.code && "bg-tp/5"
                  )}
                >
                  <span className="text-lg leading-none">{c.flag}</span>
                  <span className="text-tp flex-1">{c.name}</span>
                  <span className="text-tp/35 text-xs font-medium">{c.dial}</span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="text-center text-tp/25 text-xs py-4">Aucun résultat</p>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
