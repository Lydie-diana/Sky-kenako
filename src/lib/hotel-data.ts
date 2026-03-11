// Données statiques de fallback pour Sky Kenako Hôtel
// Utilisées quand l'API n'est pas encore configurée

import type { HotelData, RoomTypeData, ReviewData } from "./api";

export const HOTEL_FALLBACK: HotelData = {
  id: "sky-kenako",
  name: "Sky Kenako Hôtel",
  slug: "sky-kenako-hotel",
  description:
    "Situé à Kribi dans la région du Sud Cameroun, le Sky Kenako Hôtel se trouve à 1 km du centre-ville, sur le tronçon des chutes de la Lobé. À seulement 5 minutes des célèbres chutes et à 2 minutes à pied des plages, notre établissement 3 étoiles vous offre 56 chambres luxueuses, un restaurant panoramique au 6e étage avec vue sur la mer et une salle de conférence modulable de 200 places. On y revient par satisfaction.",
  email: "reservation@skykenako.com",
  phone: "+237 697 991 632",
  whatsapp: "+237 697 991 632",
  address: {
    street: "200m rond-point EBOME",
    city: "Kribi",
    region: "Sud",
    country: "CM",
  },
  stars: 3,
  currency: "XAF",
  timezone: "Africa/Douala",
  checkInTime: "13:00",
  checkOutTime: "12:00",
  amenities: [
    "wifi",
    "parking_free",
    "restaurant",
    "bar",
    "room_service",
    "ac",
    "tv",
    "reception_24h",
    "meeting_room",
    "laundry",
    "elevator",
    "gym",
    "terrace",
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
    facebook: "https://www.facebook.com/profile.php?id=61561776027060",
  },
};

export const ROOMS_FALLBACK: RoomTypeData[] = [
  {
    id: "rt_standard",
    name: "Chambre Standard",
    description:
      "Chambre confortable avec climatisation, Smart TV avec plus de 75 chaînes satellites et salle de bain privée avec eau chaude. Un espace calme et accueillant pour un séjour reposant à quelques pas des plages de Kribi.",
    basePrice: 60000,
    baseOccupancy: 2,
    maxOccupancy: 2,
    beds: [{ type: "double", count: 1 }],
    size: 20,
    amenities: ["wifi", "ac", "tv", "private_bathroom", "desk"],
    photos: [],
    totalRooms: 20,
    isActive: true,
  },
  {
    id: "rt_executive",
    name: "Chambre Executive",
    description:
      "Chambre d'une superficie de 24 m² avec un grand lit double, offrant un espace calme et convivial. Équipée d'une Smart TV, de la climatisation et d'une salle de bain privée avec eau chaude. Idéale pour un séjour confortable à Kribi.",
    basePrice: 77000,
    baseOccupancy: 2,
    maxOccupancy: 2,
    beds: [{ type: "double", count: 1 }],
    size: 24,
    amenities: ["wifi", "ac", "tv", "private_bathroom", "desk", "balcony"],
    photos: [],
    totalRooms: 20,
    isActive: true,
  },
  {
    id: "rt_suite_junior",
    name: "Suite Junior",
    description:
      "Suite élégante avec salon séparé et grand espace de travail. Aménagement raffiné, Smart TV, climatisation et salle de bain privée avec eau chaude. Un cadre idéal pour allier détente et productivité lors de votre séjour à Kribi.",
    basePrice: 90000,
    baseOccupancy: 2,
    maxOccupancy: 2,
    beds: [{ type: "king", count: 1 }],
    size: 30,
    amenities: ["wifi", "ac", "tv", "private_bathroom", "desk", "balcony", "minibar"],
    photos: [],
    totalRooms: 10,
    isActive: true,
  },
  {
    id: "rt_suite_senior",
    name: "Suite Senior",
    description:
      "Notre suite la plus spacieuse avec grand salon séparé, deux chambres et deux salles de bain. Un confort suprême pour les séjours en famille ou les voyageurs exigeants. Vue imprenable, Smart TV, climatisation et service en chambre 24h/24.",
    basePrice: 150000,
    baseOccupancy: 2,
    maxOccupancy: 4,
    beds: [{ type: "king", count: 2 }],
    size: 45,
    amenities: ["wifi", "ac", "tv", "private_bathroom", "desk", "balcony", "minibar", "room_service"],
    photos: [],
    totalRooms: 6,
    isActive: true,
  },
];

export const REVIEWS_FALLBACK: ReviewData[] = [
  {
    guestName: "Mireille A.",
    rating: 5,
    comment:
      "Un hôtel exceptionnel à Kribi ! Le personnel est d'une politesse et d'une attention remarquables. Le restaurant au 6e étage offre une vue magnifique sur la mer. Les chambres sont spacieuses et très propres. On y revient par satisfaction, c'est bien vrai !",
    createdAt: "2026-02-15T10:00:00Z",
  },
  {
    guestName: "Patrick M.",
    rating: 5,
    comment:
      "L'un des meilleurs hôtels que j'ai visités au Cameroun. Les chambres sont confortables, le WiFi fonctionne bien et le parking est gratuit. La proximité avec les chutes de la Lobé est un vrai plus. Je recommande vivement le Sky Kenako.",
    createdAt: "2026-01-28T14:00:00Z",
  },
  {
    guestName: "Sandrine O.",
    rating: 5,
    comment:
      "Séjour en couple parfait. L'hôtel est calme, bien sécurisé et la plage est à deux minutes à pied. Le petit-déjeuner est varié avec des options buffet et à la carte. L'équipe est aux petits soins. Nous reviendrons sans hésiter !",
    createdAt: "2026-01-10T09:00:00Z",
  },
  {
    guestName: "Thierry N.",
    rating: 4,
    comment:
      "Très bon rapport qualité-prix. La salle de conférence est parfaitement équipée pour les séminaires. Le restaurant propose une excellente cuisine africaine et française. Seul bémol : pas encore de piscine, mais l'hôtel a tout le reste.",
    createdAt: "2025-12-20T16:00:00Z",
  },
];
