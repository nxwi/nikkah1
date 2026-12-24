"use client";

import Image from "next/image";
import { LuMapPin, LuClock, LuCalendar, LuDownload } from "react-icons/lu";
import { SiGooglecalendar } from "react-icons/si";

export default function TimelineSection() {
  const googleCalendarUrl =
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

  const downloadIcs = () => {
    const icsData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ashiqa and Nihal Wedding//EN",
      "BEGIN:VEVENT",
      "UID:wedding-timeline-20270125",
      "DTSTAMP:20261224T000000Z",
      "DTSTART:20270125T110000Z",
      "DTEND:20270125T153000Z",
      "SUMMARY:Wedding of Ashiqa N & Nihal Ahammed AT",
      "DESCRIPTION:Nikkah ceremony at 4:30 PM followed by Reception at 6:00 PM at K-HILLS, Ramanatukara - Farook College Rd, Kozhikode.",
      "LOCATION:K-HILLS, Ramanatukara - Farook College Rd, Kozhikode, Kerala",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsData], {
      type: "text/calendar;charset=utf-8",
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "Wedding_Ashiqa_Nihal_Jan2027.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative isolate py-20 px-6 overflow-hidden" id="itinerary">
      {/* Background Artwork: Celebration Floral Arches */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <Image
          src="/bgimages/timeline-bg.jpg"
          alt="Timeline Celebration Backdrop"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        {/* Soft atmospheric gradient transitions */}
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-ivory/50 via-transparent to-heritage-ivory/80" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-3 mb-14">
          <span className="text-[10px] tracking-[0.3em] uppercase text-sage font-semibold">
            ORDER OF CELEBRATION
          </span>
        <h2 className="text-3xl md:text-4xl font-[var(--font-serif-display)] text-forest-deep">
          The Blessed Day
        </h2>
        <p className="text-xs md:text-sm font-light text-on-surface-variant max-w-xl mx-auto">
          Join us on Monday, 25 January 2027 as we celebrate the sacred union of Ashiqa N &amp; Nihal Ahammed AT.
        </p>
      </div>

      {/* Timeline — 2 Events */}
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Event 1: Nikah Ceremony */}
        <div className="relative p-6 md:p-8 rounded-2xl bg-white/95 border border-sage-muted/40 heritage-shadow flex flex-col md:flex-row md:items-start gap-6 group hover:border-sage transition-all duration-500">
          {/* Time Badge */}
          <div className="flex-shrink-0 flex flex-row md:flex-col items-center justify-center gap-2 md:gap-0 w-full md:w-24 h-14 md:h-24 rounded-xl bg-forest-tint text-white">
            <LuClock className="w-4 h-4 md:mb-1 opacity-70" />
            <span className="font-[var(--font-serif-display)] text-xl font-bold leading-none">
              4:30
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold md:mt-0.5 opacity-80">
              PM
            </span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-sage animate-ping" />
              <span className="text-[10px] tracking-[0.2em] text-sage uppercase font-bold">
                THE SACRED NIKKAH
              </span>
            </div>
            <h3 className="font-[var(--font-serif-display)] text-xl md:text-2xl text-forest-deep mb-2">
              Nikkah Ceremony
            </h3>
            <p className="text-xs md:text-sm text-on-surface-variant font-light leading-relaxed mb-4">
              The sacred Nikkah ceremony of Ashiqa N &amp; Nihal Ahammed AT, solemnized with blessings, khutbah, and prayers.
            </p>
            <div className="flex items-center gap-2 text-[10px] tracking-widest text-sage uppercase font-semibold">
              <LuMapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>K-HILLS, Ramanatukara - Farook College Rd, Kozhikode</span>
            </div>
          </div>
        </div>

        {/* Connector Line */}
        <div className="flex justify-center">
          <div className="w-px h-8 bg-gradient-to-b from-sage-muted/60 to-sage-muted/20" />
        </div>

        {/* Event 2: Wedding Reception */}
        <div className="relative p-6 md:p-8 rounded-2xl bg-white/95 border border-sage-muted/40 heritage-shadow flex flex-col md:flex-row md:items-start gap-6 group hover:border-sage transition-all duration-500">
          {/* Time Badge */}
          <div className="flex-shrink-0 flex flex-row md:flex-col items-center justify-center gap-2 md:gap-0 w-full md:w-24 h-14 md:h-24 rounded-xl bg-antique-brass text-white">
            <LuClock className="w-4 h-4 md:mb-1 opacity-70" />
            <span className="font-[var(--font-serif-display)] text-xl font-bold leading-none">
              6:00
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold md:mt-0.5 opacity-80">
              PM
            </span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-antique-brass" />
              <span className="text-[10px] tracking-[0.2em] text-antique-brass uppercase font-bold">
                GRAND CELEBRATION
              </span>
            </div>
            <h3 className="font-[var(--font-serif-display)] text-xl md:text-2xl text-forest-deep mb-2">
              Wedding Reception &amp; Feast
            </h3>
            <p className="text-xs md:text-sm text-on-surface-variant font-light leading-relaxed mb-4">
              Following the Nikkah, join us for the wedding reception and celebratory feast. Share in the joy, blessings, and warm hospitality as we honor the newlywed couple.
            </p>
            <div className="flex items-center gap-2 text-[10px] tracking-widest text-antique-brass uppercase font-semibold">
              <LuMapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>K-HILLS, Ramanatukara - Farook College Rd, Kozhikode</span>
            </div>
          </div>
        </div>
      </div>

      {/* Venue Highlight & Calendar Actions */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://maps.google.com/?q=K-HILLS+Ramanatukara+Farook+College+Rd+Kozhikode"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-forest-tint hover:bg-forest-deep text-white text-[11px] tracking-[0.18em] uppercase font-semibold transition-all shadow-md active:scale-95"
        >
          <LuMapPin className="w-4 h-4 text-warm-gold" />
          Get Directions on Google Maps
        </a>

        <a
          href={googleCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-sage-muted/60 bg-white hover:border-sage text-forest-deep text-[11px] tracking-[0.18em] uppercase font-semibold transition-all shadow-sm active:scale-95"
        >
          <SiGooglecalendar className="w-3.5 h-3.5 text-sage" />
          Add to Google Calendar
        </a>
        </div>
      </div>
    </section>
  );
}
