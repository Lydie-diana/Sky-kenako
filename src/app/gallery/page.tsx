"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Grid3X3,
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  getHotel,
  getRooms,
  type HotelData,
  type RoomTypeData,
} from "@/lib/api";
import { HOTEL_FALLBACK } from "@/lib/hotel-data";

const templateFont = "var(--font-playfair), 'Playfair Display', serif";

interface GalleryPhoto {
  url: string;
  category: string;
}

export default function GalleryPage() {
  const [hotel, setHotel] = useState<HotelData>(HOTEL_FALLBACK);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([
      getHotel().catch(() => HOTEL_FALLBACK),
      getRooms().catch(() => [] as RoomTypeData[]),
    ]).then(([hotelData, rooms]) => {
      setHotel(hotelData);

      const allPhotos: GalleryPhoto[] = [];

      // Hotel photos
      if (hotelData.photos) {
        hotelData.photos.forEach((p) => {
          allPhotos.push({ url: p.url, category: "hotel" });
        });
      }

      // Room photos
      rooms.forEach((room) => {
        const roomPhotos: string[] = [];
        if (room.photoUrl) roomPhotos.push(room.photoUrl);
        if (
          (room as unknown as { photoUrls?: { url: string }[] }).photoUrls
        ) {
          (
            room as unknown as { photoUrls: { url: string }[] }
          ).photoUrls.forEach((p) => {
            if (!roomPhotos.includes(p.url)) roomPhotos.push(p.url);
          });
        }
        roomPhotos.forEach((url) => {
          allPhotos.push({ url, category: "chambres" });
        });
      });

      setPhotos(allPhotos);
      setLoading(false);
    });
  }, []);

  const filtered = photos;

  // Lightbox
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (prev) => (prev! - 1 + filtered.length) % filtered.length
    );
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, goNext, goPrev]);

  const coverImage =
    hotel.coverImage ||
    (hotel.photos && hotel.photos.length > 0 ? hotel.photos[0].url : "/polygone.jpg");

  return (
    <>
      <Navigation hotel={hotel} transparent />

      {/* ============================================ */}
      {/* HERO SECTION */}
      {/* ============================================ */}
      <section className="relative h-[45vh] min-h-[320px] max-h-[480px] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={coverImage}
            alt={hotel.name}
            className={`w-full h-full object-cover transition-opacity duration-700 ${heroLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setHeroLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center px-4 md:px-12 lg:px-20">
          <div className="container mx-auto text-center">
            <div className="flex items-center justify-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center">
                <Grid3X3 className="h-4 w-4 text-white/80" />
              </div>
              <span className="text-white/60 text-xs uppercase tracking-[0.2em] font-medium">
                Galerie photos
              </span>
            </div>
            <h1
              className="text-3xl md:text-4xl font-bold text-white italic"
              style={{ fontFamily: templateFont }}
            >
              Galerie
            </h1>
            <p className="text-white/60 mt-3 text-sm md:text-base max-w-md mx-auto">
              Découvrez {hotel.name} en images — chaque espace, chaque détail.
            </p>
            <div className="mt-4 text-white/40 text-xs">
              {photos.length} photo{photos.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </section>


      {/* ============================================ */}
      {/* GALLERY GRID */}
      {/* ============================================ */}
      <div className="bg-white min-h-[60vh]">
        <div>
          {loading ? (
            /* Skeleton loading */
            <div className="columns-2 md:columns-3 lg:columns-4 gap-0">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="break-inside-avoid bg-tp/[0.04] animate-pulse"
                  style={{
                    height: `${180 + (i % 4) * 60 + (i % 3) * 40}px`,
                  }}
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 rounded-2xl bg-tp/[0.04] flex items-center justify-center mb-5">
                <Grid3X3 className="h-7 w-7 text-tp/15" />
              </div>
              <p className="text-tp/35 text-sm font-medium">
                Aucune photo dans cette catégorie
              </p>
              <p className="text-tp/20 text-xs mt-1">
                Essayez un autre filtre
              </p>
            </div>
          ) : (
            /* Grid — images collées, pas d'espaces, coins carrés */
            <div
              ref={gridRef}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
              {filtered.map((photo, index) => (
                <button
                  key={`${photo.url}-${index}`}
                  onClick={() => openLightbox(index)}
                  className="block w-full group relative overflow-hidden cursor-zoom-in aspect-square"
                >
                  <img
                    src={photo.url}
                    alt={`${hotel.name} - ${photo.category} ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Zoom icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                    <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg shadow-black/10">
                      <ZoomIn className="h-4 w-4 text-tp" />
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute bottom-2.5 left-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[10px] uppercase tracking-wider font-medium text-white/80 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-md">
                      {photo.category === "chambres"
                        ? "Chambre"
                        : "Hôtel"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ============================================ */}
      {/* LIGHTBOX */}
      {/* ============================================ */}
      {/* ============================================ */}
      {/* CTA SECTION */}
      {/* ============================================ */}
      <section className="bg-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4 md:px-12 lg:px-20">
          <h2
            className="text-3xl md:text-4xl font-bold text-tp italic mb-4"
            style={{ fontFamily: templateFont }}
          >
            Envie de découvrir nos chambres ?
          </h2>
          <p className="text-tp/50 text-sm md:text-base max-w-lg mx-auto mb-8">
            Consultez nos différentes catégories de chambres et réservez directement en ligne.
          </p>
          <a
            href="/rooms"
            className="inline-block bg-th text-white font-semibold px-8 py-3.5 text-sm hover:bg-tp transition-colors rounded-lg"
          >
            Voir nos chambres
          </a>
        </div>
      </section>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[9999] bg-black/95">
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 md:px-6 py-4">
            {/* Counter */}
            <div className="text-white/50 text-sm font-medium tabular-nums">
              <span className="text-white">{lightboxIndex + 1}</span>
              <span className="mx-1.5">/</span>
              <span>{filtered.length}</span>
            </div>

            {/* Category label */}
            <div className="text-white/30 text-xs uppercase tracking-wider hidden sm:block">
              {filtered[lightboxIndex].category === "chambres"
                ? "Chambre"
                : "Hôtel"}
            </div>

            {/* Close */}
            <button
              onClick={closeLightbox}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="h-5 w-5 text-white" />
            </button>
          </div>

          {/* Navigation arrows */}
          {filtered.length > 1 && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
              >
                <ChevronLeft className="h-5 w-5 text-white" />
              </button>
              <button
                onClick={goNext}
                className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
              >
                <ChevronRight className="h-5 w-5 text-white" />
              </button>
            </>
          )}

          {/* Image */}
          <div className="absolute inset-0 flex items-center justify-center px-14 md:px-20 py-16">
            <img
              src={filtered[lightboxIndex].url}
              alt={`Photo ${lightboxIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg select-none"
              draggable={false}
            />
          </div>

          {/* Thumbnail strip */}
          {filtered.length > 1 && (
            <div className="absolute bottom-0 left-0 right-0 z-10 py-3 px-4">
              <div className="flex justify-center gap-1.5 overflow-x-auto max-w-[90vw] mx-auto scrollbar-hide">
                {filtered.map((photo, i) => (
                  <button
                    key={`thumb-${i}`}
                    onClick={() => setLightboxIndex(i)}
                    className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden transition-all duration-200 ${
                      i === lightboxIndex
                        ? "ring-2 ring-white opacity-100 scale-105"
                        : "opacity-40 hover:opacity-70"
                    }`}
                  >
                    <img
                      src={photo.url}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Click backdrop to close */}
          <div className="absolute inset-0 -z-10" onClick={closeLightbox} />
        </div>
      )}

      <Footer hotel={hotel} />
    </>
  );
}
