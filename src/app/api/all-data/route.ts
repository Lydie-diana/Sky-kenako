import { NextResponse } from "next/server";
import {
  getHotel,
  getRooms,
  getReviews,
  getReviewsStats,
  getServices,
} from "@/lib/api";

export async function GET() {
  const results = await Promise.allSettled([
    getHotel(),
    getRooms(),
    getReviews(),
    getReviewsStats(),
    getServices(),
  ]);

  const [hotel, rooms, reviews, reviewsStats, services] = results;

  return NextResponse.json({
    hotel: hotel.status === "fulfilled" ? hotel.value : { error: hotel.reason?.message },
    rooms: rooms.status === "fulfilled" ? rooms.value : { error: rooms.reason?.message },
    reviews: reviews.status === "fulfilled" ? reviews.value : { error: reviews.reason?.message },
    reviewsStats: reviewsStats.status === "fulfilled" ? reviewsStats.value : { error: reviewsStats.reason?.message },
    services: services.status === "fulfilled" ? services.value : { error: services.reason?.message },
  });
}
