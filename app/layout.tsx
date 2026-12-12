import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

// Self hosted: Archivo variable with the width axis (62 to 125) and weight 100 to 900.
const archivo = localFont({
  src: [{ path: "./fonts/Archivo-Variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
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
    images: ["/media/rolls.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1222",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${plexMono.variable} antialiased`}>
        <SiteHeader />
        <main id="main" className="min-h-[60dvh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
