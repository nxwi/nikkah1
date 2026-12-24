"use client";

import { useEffect, useState } from "react";

export default function BottomNav() {
  const [activeSection, setActiveSection] = useState("prelude");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      const unionEl = document.getElementById("two-couples");
      const nikkahEl = document.getElementById("sacred-nikkah");
      const feastEl = document.getElementById("ceremonial-timeline");
      const rsvpEl = document.getElementById("rsvp-section");

      if (rsvpEl && scrollPos >= rsvpEl.offsetTop) {
        setActiveSection("rsvp");
      } else if (feastEl && scrollPos >= feastEl.offsetTop) {
        setActiveSection("feast");
      } else if (nikkahEl && scrollPos >= nikkahEl.offsetTop) {
        setActiveSection("nikkah");
      } else if (unionEl && scrollPos >= unionEl.offsetTop) {
        setActiveSection("union");
      } else {
        setActiveSection("prelude");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-3 py-1.5 bg-surface/95 backdrop-blur-lg border-t border-outline-variant/30 shadow-2xl">
      {/* Item 1: Prelude */}
      <a
        href="#"
        className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 active:scale-95 ${
          activeSection === "prelude"
            ? "text-primary font-bold border-t-2 border-primary -mt-[2px]"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">
          temple_hindu
        </span>
        <span className="font-label-sm text-[10px] mt-0.5">Prelude</span>
      </a>

      {/* Item 2: Union */}
      <a
        href="#two-couples"
        className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 active:scale-95 ${
          activeSection === "union"
            ? "text-primary font-bold border-t-2 border-primary -mt-[2px]"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">
          auto_stories
        </span>
        <span className="font-label-sm text-[10px] mt-0.5">Union</span>
      </a>

      {/* Item 3: Nikkah */}
      <a
        href="#sacred-nikkah"
        className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 active:scale-95 ${
          activeSection === "nikkah"
            ? "text-primary font-bold border-t-2 border-primary -mt-[2px]"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={
            activeSection === "nikkah"
              ? { fontVariationSettings: "'FILL' 1" }
              : {}
          }
        >
          favorite
        </span>
        <span className="font-label-sm text-[10px] mt-0.5">Nikkah</span>
      </a>

      {/* Item 4: Feast */}
      <a
        href="#ceremonial-timeline"
        className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 active:scale-95 ${
          activeSection === "feast"
            ? "text-primary font-bold border-t-2 border-primary -mt-[2px]"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">
          restaurant
        </span>
        <span className="font-label-sm text-[10px] mt-0.5">Feast</span>
      </a>

      {/* Item 5: RSVP */}
      <a
        href="#rsvp-section"
        className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 active:scale-95 ${
          activeSection === "rsvp"
            ? "text-primary font-bold border-t-2 border-primary -mt-[2px]"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">
          mail
        </span>
        <span className="font-label-sm text-[10px] mt-0.5">RSVP</span>
      </a>
    </nav>
  );
}
