import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { AudioProvider } from "@/context/AudioContext";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ashiqa & Nihal — Wedding Invitation",
  description:
    "With the blessings of Allah, celebrating the wedding of Ashiqa N and Nihal Ahammed AT on Monday, 25 January 2027 at K-HILLS, Ramanatukara - Farook College Rd, Kozhikode.",
  openGraph: {
    title: "Ashiqa & Nihal — Wedding Invitation",
    description:
      "With the blessings of Allah, celebrating the wedding of Ashiqa N and Nihal Ahammed AT on Monday, 25 January 2027 at K-HILLS, Kozhikode.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashiqa & Nihal — Wedding Invitation",
    description:
      "Celebrating the wedding of Ashiqa N and Nihal Ahammed AT on Monday, 25 January 2027 at K-HILLS, Kozhikode.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${playfair.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-heritage-ivory text-on-surface antialiased overflow-x-hidden min-h-screen">
        <AudioProvider>{children}</AudioProvider>
        <Analytics />
      </body>
    </html>
  );
}
