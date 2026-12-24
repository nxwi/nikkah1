"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LuCalendar, LuClock, LuDownload } from "react-icons/lu";
import { SiGooglecalendar } from "react-icons/si";

const WEDDING_TARGET_DATE = new Date("2027-01-25T11:00:00Z");

function getTimeRemaining(targetDate: Date) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs };
}

export default function NikkahSection() {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setTime(getTimeRemaining(WEDDING_TARGET_DATE));
    }, 0);
    const interval = setInterval(() => {
      setTime(getTimeRemaining(WEDDING_TARGET_DATE));
    }, 1000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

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

  const downloadIcs = (e: React.MouseEvent) => {
    e.stopPropagation();
    const icsData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ashiqa and Nihal Wedding//EN",
      "BEGIN:VEVENT",
      "UID:wedding-20270125",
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
    <section className="py-16 px-6 max-w-6xl mx-auto" id="covenant-times">
      {/* Quranic Verse Showcase — Enhanced with Meaning */}
      <div className="rounded-3xl relative isolate overflow-hidden border border-sage-muted/40 p-8 md:p-12 text-center heritage-shadow verse-glow mb-12">
        {/* Background Botanical Watercolor Frame */}
        <div className="absolute inset-0 pointer-events-none z-0 select-none">
          <Image
            src="/bgimages/verse-countdown-bg.png"
            alt="Botanical Frame"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-white/50" />
        </div>

        {/* Subtle decorative corner accents */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-warm-gold/20 rounded-tl-2xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-warm-gold/20 rounded-tr-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-20 h-20 border-b border-l border-warm-gold/20 rounded-bl-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-warm-gold/20 rounded-br-2xl pointer-events-none" />

        <div className="relative z-10">
          <span className="text-[10px] tracking-[0.3em] uppercase text-sage font-semibold block mb-6">
            A VERSE OF LOVE
          </span>

          {/* Arabic Verse */}
          <div className="relative inline-block mb-6">
            <p className="font-[var(--font-quran)] text-xl md:text-3xl text-antique-brass max-w-2xl mx-auto leading-loose animate-shimmer">
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
              لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
            </p>
          </div>

          {/* Ornamental Divider */}
          <div className="ornamental-divider mb-5">
            <span className="text-warm-gold/60 text-xs">✦</span>
          </div>

          {/* English Meaning */}
          <p className="font-[var(--font-serif-display)] text-base md:text-lg italic text-forest-deep max-w-2xl mx-auto leading-relaxed mb-4">
            &ldquo;And among His signs is that He created for you mates from among yourselves, that you may dwell in peace and tranquility with them, and He has placed between you love and mercy.&rdquo;
          </p>

          {/* Transliteration */}
          <p className="text-[11px] md:text-xs text-on-surface-variant/70 font-light italic max-w-2xl mx-auto leading-relaxed mb-4">
            Wa min āyātihī an khalaqa lakum min anfusikum azwājan litaskunū ilayhā wa ja&apos;ala baynakum mawaddatan wa raḥmah
          </p>

          {/* Surah Reference */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-heritage-warm border border-sage-muted/30">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-sage">
              Surah Ar-Rum — 30:21
            </span>
          </div>
        </div>
      </div>

      {/* Sacred Date & Live Countdown */}
      <div className="rounded-3xl relative isolate overflow-hidden border border-sage-muted/40 p-8 md:p-12 text-center heritage-shadow">
        {/* Background Botanical Watercolor Frame */}
        <div className="absolute inset-0 pointer-events-none z-0 select-none">
          <Image
            src="/bgimages/story-bg.png"
            alt="Botanical Frame"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center opacity-75 rotate-180"
          />
          <div className="absolute inset-0 bg-white/50" />
        </div>
        <div className="relative z-10">
        <span className="text-[10px] tracking-[0.3em] uppercase text-sage font-semibold block mb-3">
          THE BLESSED DATE
        </span>

        {/* Date & Time Display */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 py-4 px-8 rounded-xl bg-white/90 backdrop-blur-md border border-sage-muted/40 shadow-sm mb-8">
          <div className="flex items-center gap-2 text-forest-deep">
            <LuCalendar className="w-4 h-4 text-sage" />
            <span className="font-[var(--font-serif-display)] font-bold text-base md:text-lg">
              MONDAY, 25 JANUARY 2027
            </span>
          </div>
          <span className="hidden sm:inline text-sage-muted">✦</span>
          <div className="flex items-center gap-2 text-forest-deep">
            <LuClock className="w-4 h-4 text-sage" />
            <span className="font-[var(--font-serif-display)] font-bold text-base md:text-lg">
              4:30 PM IST
            </span>
          </div>
        </div>

        {/* Live Countdown Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
          {[
            { value: pad(time.days), label: "DAYS" },
            { value: pad(time.hours), label: "HOURS" },
            { value: pad(time.mins), label: "MINUTES" },
            { value: pad(time.secs), label: "SECONDS" },
          ].map((unit) => (
            <div
              key={unit.label}
              className="p-4 rounded-xl bg-white/90 backdrop-blur-md border border-sage-muted/40 shadow-sm"
            >
              <span
                suppressHydrationWarning
                className="font-[var(--font-serif-display)] text-3xl md:text-4xl text-sage font-bold"
              >
                {unit.value}
              </span>
              <span className="block text-[9px] tracking-[0.2em] uppercase font-semibold text-on-surface-variant mt-1">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-sage-muted/50 bg-white hover:border-sage text-forest-deep text-[11px] tracking-widest uppercase font-semibold transition-all shadow-sm"
          >
            <SiGooglecalendar className="w-3.5 h-3.5 text-sage" />
            GOOGLE CALENDAR
          </a>
          <button
            onClick={downloadIcs}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-sage-muted/50 bg-white hover:border-sage text-forest-deep text-[11px] tracking-widest uppercase font-semibold transition-all shadow-sm"
          >
            <LuDownload className="w-3.5 h-3.5 text-sage" />
            DOWNLOAD (.ICS)
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}
