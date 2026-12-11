import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "./portfolio-content";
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

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: "Portfolio of Rohan Srivastava, Lead Golang Developer. Selected work in Go APIs, cloud integrations, distributed systems, and developer education.",
};

export const viewport: Viewport = { themeColor: "#0d0d0f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jetBrainsMono.variable} ${oxanium.variable}`}>
      <body>{children}</body>
    </html>
  );
}
