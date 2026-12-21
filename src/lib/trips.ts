import { cacheLife } from "next/cache";
import { siteConfig } from "@/lib/site";
import { createShortDescription, formatTimeFrom } from "@/lib/format";
import type { ApiTrip, ApiTripsResponse, Trip } from "@/types/trip";

const DESTINATION_NAMES: Record<number, string> = {
  2: "Hurghada",
  3: "Giza",
  4: "Aswan",
  5: "Cairo",
  6: "Luxor",
  7: "El Gouna",
};

function resolveImageUrl(imageUrl: string | null | undefined): string {
  if (!imageUrl) return "";
  if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
  return new URL(imageUrl.replace(/^\//, ""), siteConfig.apiBaseUrl).toString();
}

function normalizeCategory(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return "Excursions";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function normalizeTrip(raw: ApiTrip): Trip {
  const destId = raw.destinationInfo?.id;
  const destination =
    raw.destinationInfo?.name?.trim() ||
    (destId ? DESTINATION_NAMES[destId] : undefined) ||
    raw.destination?.trim() ||
    "Hurghada";

  const sortedImages = [...(raw.images ?? [])]
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary))
    .map((img) => resolveImageUrl(img.imageUrl))
    .filter(Boolean);

  const descriptionParagraphs = (raw.description ?? "")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    id: raw.id,
    markerID: raw.markerID,
    title: raw.name.trim(),
    category: normalizeCategory(raw.tripTypeName),
    destination,
    shortDescription: createShortDescription(raw.description ?? ""),
    descriptionParagraphs:
      descriptionParagraphs.length > 0 ? descriptionParagraphs : [raw.description ?? ""],
    adultPrice: Number(raw.adultPrice) || 0,
    childPrice: Number(raw.childPrice) || 0,
    currency: (raw.currencyName || "EUR").trim(),
    startTime: formatTimeFrom(raw.timeFrom),
    durationValue: Number(raw.durationValue) || 1,
    durationUnit: (raw.durationTypeName || "Hours").trim(),
    images: sortedImages.length > 0 ? sortedImages : ["/images/sections/hero.webp"],
    highlights: (raw.highlights ?? []).map((x) => x.trim()).filter(Boolean),
    includes: (raw.includes ?? []).map((x) => x.trim()).filter(Boolean),
    excludes: (raw.excludes ?? []).map((x) => x.trim()).filter(Boolean),
    whatToBring: (raw.whatToBring ?? []).map((x) => x.trim()).filter(Boolean),
    availableDays: (raw.availableDays ?? []).map((x) => x.trim()).filter(Boolean),
  };
}

export async function getTrips(): Promise<Trip[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const url = new URL("api/Trips?PageSize=50&PageNumber=1", siteConfig.apiBaseUrl);
    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        "Accept-Language": "en",
      },
    });

    if (!response.ok) {
      console.error(`Failed to fetch Safari Hurghada trips: ${response.status}`);
      return [];
    }

    const json = (await response.json()) as ApiTripsResponse;
    if (!json?.success || !Array.isArray(json.data)) {
      return [];
    }

    return json.data.filter((item) => item.isActive).map(normalizeTrip);
  } catch (error) {
    console.error("Error fetching Safari Hurghada trips:", error);
    return [];
  }
}

export function extractCategories(trips: Trip[]): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];
  for (const trip of trips) {
    if (!seen.has(trip.category)) {
      seen.add(trip.category);
      categories.push(trip.category);
    }
  }
  return categories;
}
