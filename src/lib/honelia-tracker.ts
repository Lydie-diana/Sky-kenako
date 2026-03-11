const HONELIA_API = process.env.NEXT_PUBLIC_API_URL || "https://aromatic-lemming-394.eu-west-1.convex.site/api/v1";
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "";

export function trackPageView(page: string) {
  fetch(`${HONELIA_API}/track`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Api-Key": API_KEY,
    },
    body: JSON.stringify({ page }),
  }).catch(() => {});
}
