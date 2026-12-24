"use client";

import { useAudio } from "@/context/AudioContext";
import { LuVolume2, LuVolumeX } from "react-icons/lu";

export default function TopAppBar() {
  const { isPlaying, toggleAudio } = useAudio();

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleAudio();
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-heritage-ivory/90 border-b border-sage-muted/20 transition-all duration-700 -translate-y-full shadow-sm"
      id="top-navbar"
    >
      <div className="flex justify-between items-center w-full px-4 sm:px-6 md:px-14 py-3 md:py-4 max-w-7xl mx-auto">
        <a
          className="flex items-center gap-2 sm:gap-3 active:scale-95 transition-transform min-w-0"
          href="#hero-interactive-stage"
        >
          <span className="w-2 h-2 rotate-45 border border-sage bg-sage/20 flex-shrink-0" />
          <span className="font-[var(--font-serif-display)] font-semibold tracking-[0.12em] sm:tracking-[0.15em] text-[11px] sm:text-xs md:text-sm text-forest-deep uppercase truncate">
            Ashiqa &amp; Nihal
          </span>
        </a>

        <nav className="hidden md:flex items-center space-x-7 text-[11px] tracking-[0.18em] font-medium uppercase text-forest-deep/80">
          <a
            className="hover:text-sage transition-colors"
            href="#duality"
          >
            Verse
          </a>
          <a
            className="hover:text-sage transition-colors"
            href="#covenant-times"
          >
            Countdown
          </a>
          <a
            className="hover:text-sage transition-colors"
            href="#itinerary"
          >
            Schedule
          </a>
          <a
            className="hover:text-sage transition-colors"
            href="#lineage"
          >
            Families
          </a>
          <a
            className="hover:text-sage transition-colors"
            href="#constellation"
          >
            Duas
          </a>
        </nav>

        <div className="flex items-center space-x-3">
          <button
            aria-label={isPlaying ? "Mute soundscape" : "Play soundscape"}
            title={isPlaying ? "Mute soundscape" : "Play soundscape"}
            className={`p-2 rounded-full border transition-all active:scale-95 flex items-center justify-center ${
              isPlaying
                ? "bg-sage text-white border-sage shadow-md shadow-sage/20"
                : "bg-white/80 text-forest-deep/70 border-sage-muted/40 hover:text-sage"
            }`}
            onClick={handleToggle}
          >
            {isPlaying ? (
              <LuVolume2 className="w-4 h-4" />
            ) : (
              <LuVolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
