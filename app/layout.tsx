import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

// Brand type from the APi system: Telegraf for headlines, Heaven for body, Geist for UI and labels.
// Heaven is a trial cut and needs a license before launch.
const telegraf = localFont({
  src: [{ path: "./fonts/Telegraf-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-telegraf",
  display: "swap",
});

const heaven = localFont({
  src: [{ path: "./fonts/Heaven-Variable.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-heaven",
  display: "swap",
});

const geist = localFont({
  src: [{ path: "./fonts/Geist-Variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-geist",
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
  themeColor: "#0f122c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${telegraf.variable} ${heaven.variable} ${geist.variable} antialiased`}>
        <SiteHeader />
        <main id="main" className="min-h-[60dvh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
