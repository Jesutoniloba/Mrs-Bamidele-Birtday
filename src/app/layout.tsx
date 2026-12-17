import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const description =
  "A warm 50th birthday celebration for Mrs Abidemi Bamidele. Leave a wish, browse memories, and celebrate the big day.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mrs Abidemi Bamidele's 50th Birthday Celebration",
  description,
  openGraph: {
    title: "Mrs Abidemi Bamidele's 50th Birthday Celebration",
    description,
    type: "website",
    locale: "en_NG",
    siteName: "Mrs Abidemi Bamidele at 50",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrs Abidemi Bamidele's 50th Birthday Celebration",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
