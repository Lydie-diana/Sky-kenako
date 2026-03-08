// Données statiques de fallback pour Hotel Les Polygones
// Utilisées quand l'API n'est pas encore configurée

import type { HotelData, RoomTypeData, ReviewData } from "./api";

export const HOTEL_FALLBACK: HotelData = {
  id: "polygones",
  name: "Hotel Restaurant Les Polygones",
  slug: "hotel-les-polygones",
  description:
    "Entre plages dorées et forêt équatoriale, l'Hotel Restaurant Les Polygones vous accueille dans un cadre tropical exceptionnel face à l'océan Atlantique. Un havre de paix en bord de mer à Kribi, au sud du Cameroun.",
  email: "hotellespolygones@gmail.com",
  phone: "+237 680 43 71 66",
  whatsapp: "+237 680 43 71 66",
  address: {
    street: "Nnanga Django",
    city: "Kribi",
    region: "Sud",
    country: "CM",
  },
  stars: 3,
  currency: "XAF",
  timezone: "Africa/Douala",
  checkInTime: "08:00",
  checkOutTime: "12:00",
  amenities: [
    "wifi",
    "pool",
    "parking",
    "restaurant",
    "bar",
    "room_service",
    "garden",
    "ac",
    "tv",
    "reception_24h",
    "meeting_room",
    "laundry",
  ],
  policies: {
    cancellationHours: 48,
    cancellationPenalty: 0,
    childrenAllowed: true,
    petsAllowed: false,
    smokingAllowed: false,
  },
  photos: [],
  socialLinks: {
    facebook: "https://www.facebook.com/hotellespolygoneskribicameroun",
  },
};

export const ROOMS_FALLBACK: RoomTypeData[] = [
  {
    id: "rt_standard",
    name: "Chambre Standard",
    description:
      "Chambre confortable de 30m² avec climatisation, TV satellite et salle de bain privée. Idéale pour un séjour reposant à Kribi.",
    basePrice: 35000,
    baseOccupancy: 2,
    maxOccupancy: 2,
    beds: [{ type: "double", count: 1 }],
    size: 30,
    amenities: ["wifi", "ac", "tv", "private_bathroom", "safe", "hairdryer"],
    photos: [],
    totalRooms: 14,
    isActive: true,
  },
  {
    id: "rt_vue_mer",
    name: "Chambre Vue Mer",
    description:
      "Suite supérieure de 30m² avec balcon offrant une vue imprenable sur l'océan Atlantique. Profitez du lever de soleil depuis votre chambre.",
    basePrice: 45000,
    baseOccupancy: 2,
    maxOccupancy: 3,
    beds: [{ type: "king", count: 1 }],
    size: 30,
    amenities: ["wifi", "ac", "tv", "private_bathroom", "balcony", "safe", "minibar", "hairdryer"],
    photos: [],
    totalRooms: 7,
    isActive: true,
  },
];

export const REVIEWS_FALLBACK: ReviewData[] = [
  {
    guestName: "Sandrine M.",
    rating: 5,
    comment:
      "Un séjour merveilleux ! La vue sur l'océan depuis notre chambre était à couper le souffle. Le personnel est aux petits soins, vraiment l'âme de cet hôtel.",
    createdAt: "2026-02-15T10:00:00Z",
  },
  {
    guestName: "Thomas B.",
    rating: 4,
    comment:
      "Excellent rapport qualité-prix pour Kribi. La piscine est agréable et le restaurant propose de très bons plats locaux. Emplacement idéal près de la plage.",
    createdAt: "2026-01-28T14:00:00Z",
  },
  {
    guestName: "Françoise K.",
    rating: 5,
    comment:
      "Nous avons adoré notre séjour. L'hôtel est calme, le jardin tropical est magnifique et les Chutes de la Lobé sont à quelques minutes. On reviendra !",
    createdAt: "2026-01-10T09:00:00Z",
  },
];
