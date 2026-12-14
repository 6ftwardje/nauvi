import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nauvi — Je bedrijf klaar voor AI-agents",
  description:
    "Jij deelt hoe je bedrijf werkt. Wij brengen je kennis samen in je Company Brain en bouwen agents die taken overnemen.",
  icons: {
    icon: [
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
      ...[16, 32, 48].flatMap(size => [
        { url: `/icons/favicon-${size}.png`, sizes: `${size}x${size}`, type: "image/png", media: "(prefers-color-scheme: light)" },
        { url: `/icons/favicon-${size}-dark.png`, sizes: `${size}x${size}`, type: "image/png", media: "(prefers-color-scheme: dark)" },
      ]),
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl-BE">
      <body>{children}</body>
    </html>
  );
}
