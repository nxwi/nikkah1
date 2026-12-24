"use client";

import Image from "next/image";
import { LuMapPin, LuClock, LuCalendar, LuDownload } from "react-icons/lu";
import { SiGooglecalendar } from "react-icons/si";

export default function TimelineSection() {
  const googleCalendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent(
      "Wedding of Manna & Abdul Hadi | Hanna & Faseeh Abdullah"
    ) +
    "&dates=20261020T053000Z/20261020T153000Z" +
    "&details=" +
    encodeURIComponent(
      "Nikah ceremony at 11:00 AM followed by Wedding Reception at Parappan Square Convention Center, Venniyur."
    ) +
    "&location=" +
    encodeURIComponent(
      "Parappan Square Convention Center, Venniyur, Kerala"
    );

  const downloadIcs = () => {
    const icsData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//A Tale of Two Unions//EN",
      "BEGIN:VEVENT",
      "UID:wedding-timeline-20261020",
      "DTSTAMP:20260101T000000Z",
      "DTSTART:20261020T053000Z",
      "DTEND:20261020T153000Z",
      "SUMMARY:Wedding of Manna & Abdul Hadi | Hanna & Faseeh Abdullah",
      "DESCRIPTION:Nikah ceremony at 11:00 AM followed by Wedding Reception at Parappan Square Convention Center, Venniyur.",
      "LOCATION:Parappan Square Convention Center, Venniyur, Kerala",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsData], {
      type: "text/calendar;charset=utf-8",
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "Wedding_Hanna_Manna_Oct2026.ics");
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
          Join us as we celebrate the sacred union of two couples in one joyous occasion.
        </p>
      </div>

      {/* Timeline — 2 Events */}
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Event 1: Nikah Ceremony */}
        <div className="relative p-6 md:p-8 rounded-2xl bg-white/95 border border-sage-muted/40 heritage-shadow flex flex-col md:flex-row md:items-start gap-6 group hover:border-sage transition-all duration-500">
          {/* Time Badge */}
          <div className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 rounded-xl bg-forest-tint text-white">
            <LuClock className="w-4 h-4 mb-1 opacity-70" />
            <span className="font-[var(--font-serif-display)] text-xl font-bold leading-none">
              11:00
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold mt-0.5 opacity-80">
              AM
            </span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-sage animate-ping" />
              <span className="text-[10px] tracking-[0.2em] text-sage uppercase font-bold">
                THE SACRED NIKAH
              </span>
            </div>
            <h3 className="font-[var(--font-serif-display)] text-xl md:text-2xl text-forest-deep mb-2">
              Nikah Ceremony
            </h3>
            <p className="text-xs md:text-sm text-on-surface-variant font-light leading-relaxed mb-4">
              The sacred Nikah ceremony for both couples — Hanna &amp; Faseeh Abdullah and Manna &amp; Abdul Hadi — solemnized with blessings, khutbah, and prayers.
            </p>
            <div className="flex items-center gap-2 text-[10px] tracking-widest text-sage uppercase font-semibold">
              <LuMapPin className="w-3.5 h-3.5" />
              <span>Parappan Square Convention Center, Venniyur</span>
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
          <div className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 rounded-xl bg-antique-brass text-white">
            <LuClock className="w-4 h-4 mb-1 opacity-70" />
            <span className="font-[var(--font-serif-display)] text-xl font-bold leading-none">
              12:00
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold mt-0.5 opacity-80">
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
              Following the Nikah, join us for a grand wedding reception and celebratory feast. Share in the joy, blessings, and warm hospitality as we honor the newlywed couples.
            </p>
            <div className="flex items-center gap-2 text-[10px] tracking-widest text-antique-brass uppercase font-semibold">
              <LuMapPin className="w-3.5 h-3.5" />
              <span>Parappan Square Convention Center, Venniyur</span>
            </div>
          </div>
        </div>
      </div>

      {/* Venue Highlight & Calendar Actions */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://maps.google.com/?q=Parappan+Square+Convention+Center+Venniyur"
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
