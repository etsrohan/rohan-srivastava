import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "./portfolio-content";
import { siteUrl } from "./site-info";
import "./globals.css";

const jetBrainsMono = localFont({
  src: "./fonts/JetBrainsMono-latin.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

const oxanium = localFont({
  src: "./fonts/Oxanium-latin.woff2",
  variable: "--font-display",
  weight: "200 800",
  display: "swap",
});

const title = `${profile.name} | ${profile.title}`;
const description = "Rohan Srivastava builds Go APIs, cloud integrations, and distributed backend systems. Explore selected projects, experience, and technical writing.";
const shareImage = {
  url: "/images/share/portfolio-hero.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Rohan Srivastava’s portfolio homepage with gold lettering and a ceramic portrait lit against a dark landscape.",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: profile.name,
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@etsrohan",
    title,
    description,
    images: [shareImage],
  },
  robots: { googleBot: { "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#0d0d0f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jetBrainsMono.variable} ${oxanium.variable}`}>
      <body>{children}</body>
    </html>
  );
}
