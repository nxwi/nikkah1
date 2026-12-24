"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  LuSparkles,
  LuStar,
  LuCheck,
  LuLoader,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";

interface DuaEntry {
  id: string;
  message: string;
  author: string;
  status: string;
  createdAt?: string;
}

export default function GuestBookSection() {
  const [duas, setDuas] = useState<DuaEntry[]>([]);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const isCarouselPausedRef = useRef(false);

  const scrollCarousel = (direction: "prev" | "next") => {
    const container = carouselRef.current;
    if (!container) return;
    const firstCard = container.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : container.clientWidth * 0.85;
    if (
      direction === "next" &&
      container.scrollLeft + container.clientWidth >= container.scrollWidth - 8
    ) {
      container.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    container.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (duas.length <= 1) return;
    const interval = setInterval(() => {
      if (isCarouselPausedRef.current) return;
      const container = carouselRef.current;
      if (!container) return;
      if (container.scrollWidth <= container.clientWidth + 4) return;

      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 8) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const firstCard = container.firstElementChild as HTMLElement | null;
        const step = firstCard ? firstCard.offsetWidth + 20 : container.clientWidth * 0.85;
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [duas.length]);

  // Fetch duas from database on mount (page 1)
  useEffect(() => {
    let isMounted = true;
    async function loadDuas() {
      try {
        const res = await fetch("/api/duas?page=1");
        if (res.ok) {
          const data = await res.json();
          if (data.duas && Array.isArray(data.duas) && isMounted) {
            setDuas(data.duas);
            setCurrentPage(data.page || 1);
            setTotalPages(data.totalPages || 1);
            setTotalCount(data.totalCount ?? data.duas.length);
          }
        }
      } catch (err) {
        console.error("Failed to load duas:", err);
      }
    }
    loadDuas();
    return () => {
      isMounted = false;
    };
  }, []);

  // Load more duas (next page)
  const loadMoreDuas = async () => {
    if (isLoadingMore || currentPage >= totalPages) return;
    setIsLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      const res = await fetch(`/api/duas?page=${nextPage}`);
      if (res.ok) {
        const data = await res.json();
        if (data.duas && Array.isArray(data.duas)) {
          setDuas((prev) => [...prev, ...data.duas]);
          setCurrentPage(nextPage);
          setTotalPages(data.totalPages || totalPages);
          setTotalCount(data.totalCount || totalCount);
        }
      }
    } catch (err) {
      console.error("Failed to load more duas:", err);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const playChimeSound = () => {
    if (typeof window !== "undefined") {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AC) {
        try {
          const ctx = new AC();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(528, ctx.currentTime);
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.2);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 2.7);
        } catch {
          // ignore audio context restrictions
        }
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    const newAuthor = author.trim();
    const newMessage = message.trim();

    // Optimistic entry
    const optimisticDua: DuaEntry = {
      id: Date.now().toString(),
      message: newMessage,
      author: newAuthor,
      status: "JUST ADDED",
    };

    setDuas((prev) => [optimisticDua, ...prev]);
    setAuthor("");
    setMessage("");
    setSubmittedSuccess(true);
    playChimeSound();

    try {
      const clientInfo =
        typeof window !== "undefined"
          ? {
              screen: `${window.screen.width}x${window.screen.height}`,
              viewport: `${window.innerWidth}x${window.innerHeight}`,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
              language: navigator.language,
            }
          : undefined;

      const res = await fetch("/api/duas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: newAuthor,
          message: newMessage,
          clientInfo,
        }),
      });

      if (res.ok) {
        const result = await res.json();
        if (result.dua && result.dua.id) {
          setDuas((prev) =>
            prev.map((d) =>
              d.id === optimisticDua.id ? { ...d, id: result.dua.id } : d
            )
          );
        }
      } else {
        // Handle rate limit or validation errors
        const errorData = await res.json().catch(() => null);
        const errorMsg =
          errorData?.error || "Something went wrong. Please try again.";
        setSubmitError(errorMsg);
        // Roll back optimistic entry
        setDuas((prev) => prev.filter((d) => d.id !== optimisticDua.id));
        setSubmittedSuccess(false);
      }
    } catch (err) {
      console.error("Failed to post dua to database:", err);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmittedSuccess(false);
        setSubmitError("");
      }, 6000);
    }
  };

  return (
    <section className="py-12 md:py-14 px-4 sm:px-6 max-w-6xl mx-auto" id="constellation">
      <div className="text-center space-y-3 mb-10">
        <span className="text-[10px] tracking-[0.3em] uppercase text-sage font-semibold">
          BLESSINGS &amp; PRAYERS
        </span>
        <h2 className="text-3xl md:text-4xl font-[var(--font-serif-display)] text-forest-deep">
          Send Your Duas
        </h2>
        <p className="text-xs md:text-sm font-light text-on-surface-variant max-w-xl mx-auto">
          Share a heartfelt prayer or blessing for the couple. Every dua is a light in their journey together.
        </p>
      </div>

      {/* Prayer Submission Form */}
      <div className="max-w-2xl mx-auto relative isolate p-6 sm:p-8 rounded-3xl border border-sage-muted/40 heritage-shadow mb-10 overflow-hidden">
        {/* Background Botanical Stationery Frame */}
        <div className="absolute inset-0 pointer-events-none z-0 select-none">
          <Image
            src="/bgimages/verse-countdown-bg.png"
            alt="Botanical Stationery Frame"
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-white/50" />
        </div>
        <form className="relative z-10 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-forest-deep mb-1">
              YOUR NAME
            </label>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Dr. Salman & Family"
              className="w-full bg-heritage-warm/60 border border-sage-muted/40 focus:border-sage focus:ring-0 rounded px-3 py-2.5 text-xs text-forest-deep font-medium outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-forest-deep mb-1">
              YOUR BLESSING OR DUA
            </label>
            <textarea
              required
              rows={3}
              maxLength={280}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="May Allah bestow His unceasing blessings upon Ashiqa & Nihal..."
              className="w-full bg-heritage-warm/60 border border-sage-muted/40 focus:border-sage focus:ring-0 rounded px-3 py-2.5 text-xs text-forest-deep font-medium outline-none transition-colors resize-none"
            />
          </div>

          {submittedSuccess && (
            <div className="p-3 rounded-lg bg-sage/10 border border-sage/30 flex items-center gap-2 text-forest-deep text-xs">
              <LuCheck className="w-4 h-4 text-sage flex-shrink-0" />
              <span>Jazakallahu Khair! Your Dua has been recorded.</span>
            </div>
          )}

          {submitError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-red-700 text-xs">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{submitError}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] text-on-surface-variant font-medium">
              {message.length} / 280
            </span>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded bg-forest-tint hover:bg-forest-deep disabled:opacity-50 text-white text-[10px] tracking-[0.2em] uppercase font-semibold transition-all inline-flex items-center gap-2 active:scale-95 shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <LuLoader className="w-3.5 h-3.5 animate-spin" />
                  SAVING...
                </>
              ) : (
                <>
                  <LuSparkles className="w-3.5 h-3.5" />
                  SEND BLESSING
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Carousel of Duas */}
      {duas.length > 0 && (
        <div
          className="relative"
          onMouseEnter={() => {
            isCarouselPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isCarouselPausedRef.current = false;
          }}
          onTouchStart={() => {
            isCarouselPausedRef.current = true;
          }}
          onTouchEnd={() => {
            isCarouselPausedRef.current = false;
          }}
        >
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              aria-label="Previous blessings"
              className="w-9 h-9 rounded-full border border-sage-muted/50 bg-white/90 hover:border-sage text-forest-deep flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <LuChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="Next blessings"
              className="w-9 h-9 rounded-full border border-sage-muted/50 bg-white/90 hover:border-sage text-forest-deep flex items-center justify-center transition-all shadow-sm active:scale-95"
            >
              <LuChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={carouselRef}
            id="constellation-grid"
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {duas.map((dua) => (
              <div
                key={dua.id}
                className="flex-shrink-0 w-[85%] sm:w-[60%] md:w-[calc((100%-2.5rem)/3)] snap-start p-6 rounded-2xl bg-white/90 border border-sage-muted/30 heritage-shadow flex flex-col justify-between transition-all duration-500 hover:border-sage"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <LuStar className="w-3.5 h-3.5 text-warm-gold" />
                    <span className="text-[9px] tracking-widest text-sage uppercase font-semibold">
                      {dua.status}
                    </span>
                  </div>
                  <p className="text-xs italic text-forest-deep leading-relaxed mb-4">
                    &ldquo;{dua.message}&rdquo;
                  </p>
                </div>
                <div className="border-t border-sage-muted/20 pt-2 text-[10px] tracking-widest uppercase font-semibold text-sage">
                  {dua.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Load More Button */}
      {currentPage < totalPages && (
        <div className="text-center mt-10">
          <button
            onClick={loadMoreDuas}
            disabled={isLoadingMore}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-sage-muted/40 hover:border-sage bg-white/80 hover:bg-white text-forest-deep text-[10px] tracking-[0.2em] uppercase font-semibold transition-all shadow-sm active:scale-95 disabled:opacity-50"
          >
            {isLoadingMore ? (
              <>
                <LuLoader className="w-3.5 h-3.5 animate-spin text-sage" />
                Loading More Blessings...
              </>
            ) : (
              <>
                View More Blessings ({totalCount - duas.length} remaining)
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
