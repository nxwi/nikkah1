"use client";

import { LuMapPin } from "react-icons/lu";
import { SiGooglecalendar } from "react-icons/si";

const MAPS_URL =
  "https://maps.google.com/?q=K-HILLS+Ramanatukara+Farook+College+Rd+Kozhikode";

const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" +
  encodeURIComponent("Wedding of Ashiqa N & Nihal Ahammed AT") +
  "&dates=20270125T110000Z/20270125T153000Z" +
  "&details=" +
  encodeURIComponent(
    "Nikkah ceremony at 4:30 PM followed by Reception at 6:00 PM at K-HILLS, Ramanatukara - Farook College Rd, Kozhikode."
  ) +
  "&location=" +
  encodeURIComponent(
    "K-HILLS, Ramanatukara - Farook College Rd, Kozhikode, Kerala"
  );

export default function BottomNav() {
  return (
    <nav
      id="mobile-bottom-nav"
      className="md:hidden fixed bottom-0 left-0 w-full z-50 backdrop-blur-md bg-heritage-ivory/95 border-t border-sage-muted/30 shadow-[0_-4px_20px_rgba(27,36,28,0.08)] px-3 sm:px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-all duration-700 translate-y-full"
    >
      <div className="grid grid-cols-2 gap-2 sm:gap-3 max-w-md mx-auto">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 min-h-[42px] rounded-lg bg-forest-tint hover:bg-forest-deep text-white text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.14em] uppercase font-semibold whitespace-nowrap transition-all shadow-sm active:scale-95"
        >
          <LuMapPin className="w-3.5 h-3.5 text-warm-gold flex-shrink-0" />
          <span>Get Directions</span>
        </a>

        <a
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 min-h-[42px] rounded-lg border border-sage-muted/60 bg-white hover:border-sage text-forest-deep text-[10px] sm:text-[11px] tracking-[0.08em] sm:tracking-[0.14em] uppercase font-semibold whitespace-nowrap transition-all shadow-sm active:scale-95"
        >
          <SiGooglecalendar className="w-3.5 h-3.5 text-sage flex-shrink-0" />
          <span>Add to Calendar</span>
        </a>
      </div>
    </nav>
  );
}
