const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://aromatic-lemming-394.eu-west-1.convex.site/api/v1";
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "";

async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "X-Api-Key": API_KEY,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`API Error ${res.status}: ${res.statusText}`);
  }

  return res.json();
}

// ============ Types ============

export interface HotelData {
  id: string;
  name: string;
  description?: string;
  slug: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  address: {
    street?: string;
    city?: string;
    region?: string;
    country?: string;
    postalCode?: string;
  };
  stars?: number;
  currency: string;
  timezone: string;
  checkInTime: string;
  checkOutTime: string;
  amenities: string[];
  policies: {
    cancellationHours: number;
    cancellationPenalty: number;
    childrenAllowed: boolean;
    petsAllowed: boolean;
    smokingAllowed: boolean;
  };
  logo?: string;
  coverImage?: string;
  photos: { id: string; url: string; isCover: boolean }[];
  customTheme?: {
    primary?: string;
    hover?: string;
    light?: string;
    dark?: string;
    accent?: string;
    fontFamily?: string;
  };
  socialLinks?: { facebook?: string; instagram?: string; twitter?: string; youtube?: string };
  template?: string;
}

export interface RoomTypeData {
  id: string;
  _id?: string;
  name: string;
  description?: string;
  basePrice: number;
  baseOccupancy: number;
  maxOccupancy: number;
  beds: { type: string; count: number }[];
  size?: number;
  amenities: string[];
  photos: string[];
  photoUrl?: string;
  totalRooms: number;
  isActive: boolean;
}

export interface AvailabilityData {
  available: boolean;
  roomsAvailable: number;
  totalPrice: number;
  nightlyRate: number;
  nights: number;
}

export interface ReviewData {
  guestName: string;
  rating: number;
  comment: string;
  createdAt: string;
  response?: string | null;
}

export interface ReviewStatsData {
  averageRating: number;
  totalReviews: number;
  distribution: Record<string, number>;
}

export interface ServiceData {
  name: string;
  price: number;
  description?: string;
}

// ============ API Calls ============

export async function getHotel(): Promise<HotelData> {
  return apiFetch<HotelData>("/hotel");
}

export async function getRooms(): Promise<RoomTypeData[]> {
  return apiFetch<RoomTypeData[]>("/rooms");
}

export async function getRoom(id: string): Promise<RoomTypeData & { photoUrls?: { url: string }[] }> {
  return apiFetch(`/rooms/${id}`);
}

export async function checkAvailability(
  roomTypeId: string,
  checkIn: string,
  checkOut: string,
  rooms: number = 1
): Promise<AvailabilityData> {
  const params = new URLSearchParams({
    roomTypeId,
    checkIn,
    checkOut,
    rooms: rooms.toString(),
  });
  return apiFetch(`/availability?${params}`);
}

export async function createBooking(data: {
  roomTypeId: string;
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children?: number;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  promoCode?: string;
}): Promise<{ reservationId: string; status: string; totalAmount: number; confirmationCode: string }> {
  return apiFetch("/bookings", { method: "POST", body: JSON.stringify(data) });
}

export async function getReviews(limit: number = 20): Promise<ReviewData[]> {
  return apiFetch(`/reviews?limit=${limit}`);
}

export async function getReviewsStats(): Promise<ReviewStatsData> {
  return apiFetch("/reviews/stats");
}

export async function sendContact(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}): Promise<{ success: boolean; messageId: string }> {
  return apiFetch("/contact", { method: "POST", body: JSON.stringify(data) });
}

export async function getServices(): Promise<ServiceData[]> {
  return apiFetch("/services");
}
