import type { ApplicationSlug } from "./cinematic-content";

export const spanplafonds = {
  slug: "spanplafonds",
  status: process.env.NEXT_PUBLIC_SPANPLAFONDS_CASE === "preview" ? "preview" : "published",
  kind: "estimate",
  title: "Van aanvraag tot marge",
  organisation: "Vlaams spanplafondbedrijf",
  change: "Volg een aanvraag voor zeven ruimtes, van de eerste mail tot de offerte en de nacalculatie. Bekijk de geraamde tijdwinst voor één Vlaams spanplafondbedrijf.",
  href: "/cases/spanplafonds",
  poster: "/marketing/cases/spanplafonds/avond.jpg",
  shareImage: "/marketing/cases/spanplafonds/titelbeeld.png",
  movie: "/marketing/cases/spanplafonds/van-aanvraag-tot-marge.mp4",
  subtitles: "/marketing/cases/spanplafonds/nl.vtt",
} as const;

export function clock(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
}

export const chapters = [
  { id: "werkdag", start: 0, label: "De werkdag" },
  { id: "aanvraag", start: 45, label: "De aanvraag" },
  { id: "offerte", start: 75, label: "De offerte" },
  { id: "werfnota", start: 105, label: "De werfnota" },
  { id: "marge", start: 115, label: "De werfmarge" },
  { id: "tijdwinst", start: 133, label: "De raming" },
] as const;

export const caseTasks = ["aanvragen-verwerken", "offertes-voorbereiden", "werfmarges-bewaken"] as const satisfies readonly ApplicationSlug[];
