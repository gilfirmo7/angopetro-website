import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SITE } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description = "ANGOPETRO TRADE & ENERGY — consultoria, licenciamento, energia, aviação e apoio contratual em Angola.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "ANGOPETRO | Trade & Energy", template: "%s | ANGOPETRO" },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_AO", siteName: SITE.name, title: "ANGOPETRO | Trade & Energy", description, images: [{ url: "/hero.webp", width: 1672, height: 941 }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#202a30", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.tel,
  address: { "@type": "PostalAddress", streetAddress: "Av. 21 de Janeiro, Casa 112, Morro Bento", addressLocality: "Luanda", addressCountry: "AO" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-AO" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
