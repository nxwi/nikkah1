"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { useAudio } from "@/context/AudioContext";
import { LuArrowDown } from "react-icons/lu";

// ── Petal Burst Effect ──
function spawnPetalBurst(parentElement: HTMLElement) {
  const petals = ["❀", "✿", "❁", "✤", "✦"];
  for (let i = 0; i < 25; i++) {
    const petal = document.createElement("div");
    petal.className =
      "fixed pointer-events-none text-warm-gold text-lg transition-all duration-1000 z-50 select-none";
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    const rect = parentElement.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    petal.style.left = `${startX}px`;
    petal.style.top = `${startY}px`;
    document.body.appendChild(petal);

    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 220;
    const targetX = startX + Math.cos(angle) * dist;
    const targetY = startY + Math.sin(angle) * dist;

    requestAnimationFrame(() => {
      petal.style.transform = `translate(${targetX - startX}px, ${targetY - startY}px) rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random()})`;
      petal.style.opacity = "0";
    });
    setTimeout(() => petal.remove(), 1200);
  }
}

export default function HeroInteractiveStage() {
  const [stage, setStage] = useState<"idle" | "revealing" | "revealed">("idle");
  const uruliRef = useRef<HTMLDivElement>(null);
  const { startAudio } = useAudio();

  const awakenInvitation = useCallback(() => {
    if (stage !== "idle") return;
    setStage("revealing");

    // Top navbar reveal
    const topNavbar = document.getElementById("top-navbar");

    startAudio();

    // Petal burst
    if (uruliRef.current) {
      spawnPetalBurst(uruliRef.current);
    }

    setTimeout(() => {
      setStage("revealed");
      topNavbar?.classList.remove("-translate-y-full");
    }, 700);
  }, [stage, startAudio]);

  return (
    <section
      className="min-h-screen relative isolate flex flex-col items-center justify-center px-6 py-16 overflow-hidden transition-all duration-1000"
      id="hero-interactive-stage"
    >
      {/* Background Architectural Artwork: Royal Twin Arches */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <Image
          src="/bgimages/hero-bg.png"
          alt="Royal Twin Arches Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        {/* Soft atmospheric gradient transitions for seamless flow */}
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-ivory/30 via-transparent to-heritage-ivory" />
      </div>

      {/* Ambient Background — Floating Botanical Leaves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-left botanical */}
        <div className="absolute -top-4 -left-4 w-40 h-40 md:w-56 md:h-56 opacity-[0.08] animate-float-botanical">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-sage w-full h-full">
            <path d="M100 10 C60 40, 20 80, 30 140 C40 180, 80 190, 100 190 C120 190, 160 180, 170 140 C180 80, 140 40, 100 10 Z" />
            <path d="M100 30 L100 170 M70 60 Q100 90 130 60 M60 100 Q100 130 140 100 M70 140 Q100 160 130 140" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          </svg>
        </div>
        {/* Top-right botanical */}
        <div className="absolute -top-6 -right-6 w-44 h-44 md:w-60 md:h-60 opacity-[0.07] animate-float-botanical-alt">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-sage w-full h-full transform scale-x-[-1]">
            <path d="M100 10 C60 40, 20 80, 30 140 C40 180, 80 190, 100 190 C120 190, 160 180, 170 140 C180 80, 140 40, 100 10 Z" />
            <path d="M100 30 L100 170 M70 60 Q100 90 130 60 M60 100 Q100 130 140 100 M70 140 Q100 160 130 140" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          </svg>
        </div>
        {/* Bottom-left botanical */}
        <div className="absolute -bottom-8 -left-8 w-48 h-48 md:w-64 md:h-64 opacity-[0.06] animate-float-botanical-alt rotate-180">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-sage w-full h-full">
            <path d="M100 10 C60 40, 20 80, 30 140 C40 180, 80 190, 100 190 C120 190, 160 180, 170 140 C180 80, 140 40, 100 10 Z" />
          </svg>
        </div>
        {/* Bottom-right botanical */}
        <div className="absolute -bottom-6 -right-6 w-44 h-44 md:w-56 md:h-56 opacity-[0.07] animate-float-botanical rotate-180 scale-x-[-1]">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-sage w-full h-full">
            <path d="M100 10 C60 40, 20 80, 30 140 C40 180, 80 190, 100 190 C120 190, 160 180, 170 140 C180 80, 140 40, 100 10 Z" />
          </svg>
        </div>
      </div>

      {/* Ambient Background Wave Circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
        <div className="absolute w-[320px] h-[320px] md:w-[600px] md:h-[600px] rounded-full border border-sage-muted/30 animate-ripple-expand" />
        <div className="absolute w-[450px] h-[450px] md:w-[780px] md:h-[780px] rounded-full border border-sage-light/20 animate-ripple-expand [animation-delay:1.5s]" />
        <div className="absolute w-[600px] h-[600px] md:w-[980px] md:h-[980px] rounded-full border border-sage/15 animate-ripple-expand [animation-delay:3s]" />
      </div>

      {/* Subtle Sacred Geometric Wheel */}
      <div className="absolute w-72 h-72 md:w-[420px] md:h-[420px] pointer-events-none opacity-[0.12] flex items-center justify-center">
        <svg
          className="w-full h-full animate-spin-very-slow text-sage-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 200 200"
        >
          <circle cx="100" cy="100" r="94" strokeDasharray="2 4" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="70" strokeDasharray="3 6" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="46" strokeDasharray="1 5" strokeWidth="0.5" />
        </svg>
      </div>

      {/* ── STAGE 1: THE INVITATION SEAL (Before Click) ── */}
      {stage !== "revealed" && (
        <div
          className={`relative z-20 flex flex-col items-center justify-center transition-all duration-700 transform cursor-pointer select-none ${stage === "revealing"
            ? "scale-125 opacity-0 pointer-events-none"
            : "opacity-100 scale-100"
            }`}
          ref={uruliRef}
          onClick={awakenInvitation}
          id="central-invitation-seal"
        >
          {/* Ethereal Glow */}
          <div className="absolute w-60 h-60 md:w-80 md:h-80 rounded-full bg-sage/10 blur-3xl pointer-events-none animate-pulse-subtle" />

          {/* Invitation Seal */}
          <div className="relative w-60 h-60 md:w-76 md:h-76 rounded-full p-2 bg-gradient-to-br from-heritage-warm via-white to-heritage-dim animate-float-slow group shadow-2xl transition-transform duration-700 hover:scale-105 animate-glow-pulse">
            {/* Inner Circle */}
            <div className="w-full h-full rounded-full bg-gradient-to-b from-white/98 to-heritage-ivory/98 relative overflow-hidden flex items-center justify-center border-2 border-sage-muted/40">
              {/* Concentric Ornamental Lines */}
              <div className="absolute inset-3 rounded-full border border-sage-muted/30" />
              <div className="absolute inset-8 rounded-full border border-warm-gold/20 border-dashed" />

              {/* Small decorative dots around the circle */}
              <div className="absolute inset-0">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-1.5 h-1.5 rounded-full bg-sage-muted/40"
                    style={{
                      top: `${50 + 45 * Math.sin((deg * Math.PI) / 180)}%`,
                      left: `${50 + 45 * Math.cos((deg * Math.PI) / 180)}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                ))}
              </div>

              {/* Central Content */}
              <div className="relative z-10 text-center flex flex-col items-center justify-center pointer-events-none p-4">
                <span className="font-[var(--font-quran)] text-lg md:text-2xl text-antique-brass tracking-wider leading-snug">
                  بِسْمِ اللَّهِ
                </span>
                <span className="font-[var(--font-quran)] text-xs md:text-sm text-antique-brass/70 mt-0.5">
                  الرَّحْمَنِ الرَّحِيمِ
                </span>
                <div className="w-8 h-px bg-gradient-to-r from-transparent via-warm-gold/60 to-transparent my-2" />
                <span className="text-[8px] md:text-[9px] font-[var(--font-sans-body)] uppercase tracking-[0.2em] text-sage font-semibold">
                  Open Invitation
                </span>
              </div>
            </div>
          </div>

          {/* Tap Callout Trigger */}
          <div className="mt-8 text-center transition-all duration-700 flex justify-center items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-sage animate-ping" />
            <p className="text-[10px] tracking-[0.15em] text-on-surface-variant/60 uppercase font-medium">
              A Tale of Two Unions
            </p>
          </div>
        </div>
      )}

      {/* ── STAGE 2: REVEALED WEDDING INVITATION ── */}
      {stage === "revealed" && (
        <div
          className="w-full max-w-5xl mx-auto relative z-20 mt-20"
          id="morphed-content-portal"
        >
          {/* Bismillah Header */}
          <div className="text-center mb-6 opacity-0 animate-fade-in-down stagger-1">
            <p className="font-[var(--font-quran)] text-xl md:text-3xl text-antique-brass leading-relaxed">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
          </div>

          {/* Invitation Text */}
          <div className="text-center mb-8 opacity-0 animate-fade-in-up stagger-2">
            <p className="text-xs md:text-sm font-[var(--font-sans-body)] text-on-surface-variant font-light tracking-wide leading-relaxed max-w-lg mx-auto">
              With the blessings of Allah, We cordially invite you to grace the Wedding Celebration of
            </p>
          </div>

          {/* Save the Date Heading
          <div className="text-center mb-10 opacity-0 animate-scale-in stagger-3">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-[var(--font-serif-display)] text-forest-deep tracking-tight font-medium leading-tight">
              Save <span className="font-[var(--font-serif-display)] italic text-sage">the</span> Date
            </h1>
          </div> */}

          {/* Twin Couple Cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch mb-10"
            id="awakened-couples"
          >


            {/* Couple 2: Manna & Abdul Hadi */}
            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl border border-sage-muted/40 p-7 md:p-9 heritage-shadow flex flex-col items-center text-center group hover:border-sage transition-all duration-500 opacity-0 animate-slide-in-right stagger-4">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-warm-gold/8 rounded-full blur-2xl pointer-events-none" />

              {/* Initials Medallion */}
              <div className="w-20 h-20 mx-auto mb-5 rounded-full border border-sage-muted/50 bg-heritage-ivory flex flex-col items-center justify-center shadow-inner">
                <span className="font-[var(--font-serif-display)] text-xl font-bold brass-foil-text">
                  H &amp; M
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-[var(--font-serif-display)] text-forest-deep mb-4">
                Abdul Hadi
              </h2>

              <p className="text-sm text-on-surface-variant font-light mb-1">&amp;</p>

              <h2 className="text-2xl md:text-3xl font-[var(--font-serif-display)] text-forest-deep mb-1">
                Manna
              </h2>
              <p className="text-xs md:text-sm font-light text-on-surface-variant italic leading-relaxed max-w-xs mt-2">
                &ldquo;May their union be blessed with peace, deep affection, and everlasting contentment.&rdquo;
              </p>
            </div>
            {/* Heart Connector (visible on md+) */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <div className="w-12 h-12 rounded-full bg-white border border-sage-muted/40 flex items-center justify-center shadow-md">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-sage" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>
            {/* Couple 1: Hanna & Faseeh Abdullah */}
            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl border border-sage-muted/40 p-7 md:p-9 heritage-shadow flex flex-col items-center text-center group hover:border-sage transition-all duration-500 opacity-0 animate-slide-in-left stagger-4">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-sage/8 rounded-full blur-2xl pointer-events-none" />

              {/* Initials Medallion */}
              <div className="w-20 h-20 mx-auto mb-5 rounded-full border border-sage-muted/50 bg-heritage-ivory flex flex-col items-center justify-center shadow-inner">
                <span className="font-[var(--font-serif-display)] text-xl font-bold brass-foil-text">
                  F &amp; H
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-[var(--font-serif-display)] text-forest-deep mb-4">
                Faseeh Abdullah
              </h2>

              <p className="text-sm text-on-surface-variant font-light mb-1">&amp;</p>
              <h2 className="text-2xl md:text-3xl font-[var(--font-serif-display)] text-forest-deep mb-1">
                Hanna
              </h2>

              <p className="text-xs md:text-sm font-light text-on-surface-variant italic leading-relaxed max-w-xs mt-2">
                &ldquo;May their journey together be filled with unwavering faith, barakah, and boundless joy.&rdquo;
              </p>
            </div>
          </div>

          {/* Date Display */}
          <div className="text-center mb-6 opacity-0 animate-fade-in-up stagger-5">
            <div className="inline-flex items-center gap-4 md:gap-6">
              <span className="font-[var(--font-serif-display)] text-lg md:text-2xl text-forest-deep font-medium tracking-wider uppercase">
                Oct
              </span>
              <div className="flex flex-col items-center px-4 md:px-6 py-2 border-x border-warm-gold/40">
                <span className="font-[var(--font-serif-display)] text-4xl md:text-6xl text-antique-brass font-bold leading-none">
                  20
                </span>
              </div>
              <span className="font-[var(--font-serif-display)] text-lg md:text-2xl text-forest-deep font-medium tracking-wider">
                2026
              </span>
            </div>
          </div>

          {/* Venue */}
          <div className="text-center mb-6 opacity-0 animate-fade-in-up stagger-6">
            <p className="font-[var(--font-serif-display)] text-sm md:text-base text-forest-deep font-semibold tracking-wider uppercase">
              Parappan Square Convention Center,
            </p>
            <p className="font-[var(--font-serif-display)] text-sm md:text-base text-forest-deep font-semibold tracking-wider uppercase">
              Venniyur
            </p>
          </div>

          {/* Sign Off */}
          <div className="text-center mb-10 opacity-0 animate-fade-in-up stagger-7">
            <p className="text-xs text-on-surface-variant font-light italic">With love,</p>
            <p className="font-[var(--font-serif-display)] text-base md:text-lg text-antique-brass italic">
              Dears &amp; Nears
            </p>
          </div>

          {/* Scroll Down CTA */}
          <div className="text-center opacity-0 animate-fade-in-up stagger-8">
            <a
              className="inline-flex flex-col items-center gap-2 text-sage hover:text-forest-deep transition-colors group"
              href="#duality"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium">
                Explore the Invitation
              </span>
              <LuArrowDown className="w-4 h-4 animate-bounce-gentle" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
