"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackPageView } from "@/lib/honelia-tracker";

const PAGE_MAP: Record<string, string> = {
  "": "home",
  rooms: "rooms",
  book: "book",
  gallery: "gallery",
  contact: "contact",
  about: "about",
  services: "services",
};

export function HoneliaTracker() {
  const pathname = usePathname();
  const lastPage = useRef<string | null>(null);

  useEffect(() => {
    const segment = pathname === "/" ? "" : pathname.split("/")[1];
    const page = PAGE_MAP[segment] || segment;

    // Handle rooms/[id] as "rooms/detail"
    const fullPage = segment === "rooms" && pathname.split("/").length > 2
      ? "rooms/detail"
      : page;

    if (fullPage !== lastPage.current) {
      lastPage.current = fullPage;
      trackPageView(fullPage);
    }
  }, [pathname]);

  return null;
}
