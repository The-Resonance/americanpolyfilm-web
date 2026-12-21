import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Placeholders } from "@/components/wireframe/placeholders";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { ReviewBar } from "@/components/wireframe/review-bar";
import { ReviewStrip } from "@/components/review/review-strip";
import { Comments } from "@/components/wireframe/comments";
import { REVIEW } from "@/lib/review";
import { SiteFooter } from "@/components/site/site-footer";
import { ClosingCta } from "@/components/site/closing-cta";

// Brand type from the Final Design Study in Figma: PP Telegraf for display and
// text, IBM Plex Mono for labels and spec data.
const telegraf = localFont({
  src: [
    { path: "./fonts/Telegraf-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Telegraf-Ultrabold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-telegraf",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/PlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/PlexMono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.americanpolyfilm.com"),
  title: {
    default: "TPU film, made to order | American Polyfilm, Branford CT",
    template: "%s | American Polyfilm",
  },
  description:
    "American Polyfilm extrudes TPU film to order in Branford, Connecticut. Samples in days, production runs that make sense, and people who pick up the phone.",
  openGraph: {
    siteName: "American Polyfilm",
    type: "website",
    images: ["/media/film-navy.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#020e1d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${telegraf.variable} ${plexMono.variable} antialiased wireframe`}>
        <ReviewBar />
        <ReviewStrip />
        <SiteHeader />
        <main id="main" className="min-h-[60dvh]">
          {/* A plain crossfade between pages (the browser's View Transitions, no extra DOM). */}
          <ViewTransition>{children}</ViewTransition>
        </main>
        <ClosingCta />
        <SiteFooter />
        <Placeholders />
        {REVIEW ? <Comments /> : null}
      </body>
    </html>
  );
}
