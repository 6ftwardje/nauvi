import { spanplafonds } from "./case-links";

export type CustomerCase = {
  kind: "demo" | "measured";
  slug: string;
  status: "preview" | "published";
  organisation: string;
  process: string;
  title: string;
  change: string;
  previousWorkflow: string;
  solution: string;
  dailyWorkflow: string;
  result: {
    description: string;
    basis: string;
    source?: { href: string; label: string };
  };
  nextStep: string;
  image?: string;
  testimonial?: { quote: string; attribution: string };
};

// Set a case to published only after Nauvi approves its copy, assets and supporting evidence.
const cases: (CustomerCase | typeof spanplafonds)[] = [
  spanplafonds,
];

export const publishedCases = cases.filter(item => item.status === "published" && item.kind !== "demo");

export function getVisibleCases() {
  return process.env.NODE_ENV === "development" ? cases : publishedCases;
}
