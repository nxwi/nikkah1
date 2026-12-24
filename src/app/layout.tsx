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

export const metadata: Metadata = {
  title: "A Tale of Two Unions — Hanna & Faseeh | Manna & Abdul Hadi",
  description:
    "With the blessings of Allah, celebrating the wedding of Manna & Abdul Hadi and Hanna & Faseeh Abdullah on 20 October 2026 at Parappan Square Convention Center, Venniyur.",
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
