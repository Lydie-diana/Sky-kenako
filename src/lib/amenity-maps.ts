import {
  Wifi, Car, Clock, Briefcase, ArrowUp, Accessibility, Wind, Tv, Wine, Lock,
  DoorOpen, Sun, Laptop, Shirt, Bath, Droplets, Sparkles, UtensilsCrossed, Coffee,
  Bell, ChefHat, Waves, Dumbbell, Thermometer, TreePine, Plane, Map, Users, Printer,
  BedSingle, BedDouble, Sofa,
} from "lucide-react";

export const amenityIcons: Record<string, React.ElementType> = {
  wifi: Wifi, parking: Car, parking_free: Car, reception_24h: Clock,
  luggage_storage: Briefcase, elevator: ArrowUp, wheelchair: Accessibility,
  ac: Wind, tv: Tv, minibar: Wine, safe: Lock, balcony: DoorOpen,
  terrace: Sun, desk: Laptop, ironing: Shirt,
  private_bathroom: Bath, shower: Droplets, bathtub: Bath, hairdryer: Wind,
  toiletries: Sparkles,
  restaurant: UtensilsCrossed, bar: Coffee, breakfast: Coffee,
  room_service: Bell, kitchen: ChefHat,
  pool: Waves, pool_indoor: Waves, gym: Dumbbell, spa: Sparkles,
  sauna: Thermometer, garden: TreePine,
  laundry: Shirt, dry_cleaning: Sparkles, shuttle: Plane,
  airport_shuttle: Plane, car_rental: Car, tour_desk: Map, concierge: Bell,
  meeting_room: Users, business_center: Briefcase, conference_room: Users, printer: Printer,
};

export const amenityLabels: Record<string, string> = {
  wifi: "WiFi gratuit", parking: "Parking", parking_free: "Parking gratuit",
  reception_24h: "Réception 24h/24", luggage_storage: "Consigne bagages",
  elevator: "Ascenseur", wheelchair: "Accessible PMR",
  ac: "Climatisation", tv: "TV satellite", minibar: "Minibar", safe: "Coffre-fort",
  balcony: "Balcon", terrace: "Terrasse", desk: "Bureau", ironing: "Fer à repasser",
  private_bathroom: "Salle de bain privée", shower: "Douche", bathtub: "Baignoire",
  hairdryer: "Sèche-cheveux", toiletries: "Articles de toilette",
  restaurant: "Restaurant", bar: "Bar", breakfast: "Petit-déjeuner",
  room_service: "Service en chambre", kitchen: "Cuisine",
  pool: "Piscine", pool_indoor: "Piscine intérieure", gym: "Salle de sport",
  spa: "Spa & Wellness", sauna: "Sauna", garden: "Jardin",
  laundry: "Blanchisserie", dry_cleaning: "Pressing", shuttle: "Navette aéroport",
  airport_shuttle: "Navette aéroport", car_rental: "Location voiture",
  tour_desk: "Bureau excursions", concierge: "Conciergerie",
  meeting_room: "Salle de réunion", business_center: "Centre d'affaires",
  conference_room: "Salle de conférence", printer: "Imprimante",
};

export const bedIcons: Record<string, React.ElementType> = {
  single: BedSingle, double: BedDouble, queen: BedDouble, king: BedDouble, sofa_bed: Sofa,
};

export const bedLabels: Record<string, string> = {
  single: "Lit simple", double: "Lit double", queen: "Lit Queen",
  king: "Lit King", sofa_bed: "Canapé-lit", bunk: "Lit superposé",
};
