export default function EnvelopeSection() {
  return (
    <section className="min-h-[85vh] flex flex-col items-center justify-center text-center py-space-xl relative deckled-paper rounded-xl hairline-frame my-4 px-6">
      {/* Architectural Geometric Monogram */}
      <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 border border-primary-container rotate-45 rounded-sm" />
        <div className="absolute inset-0 border border-primary-container rotate-12 rounded-sm opacity-50" />
        <div className="absolute inset-1 border border-outline-variant/60 rounded-full" />
        <div className="flex flex-col items-center justify-center z-10 text-primary">
          <span className="font-title-editorial text-title-editorial tracking-widest">
            AH · M
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] text-secondary font-label-sm -mt-0.5">
            &amp;
          </span>
          <span className="font-title-editorial text-title-editorial tracking-widest">
            F · H
          </span>
        </div>
      </div>

      {/* Regal Overline */}
      <p className="font-label-regal text-label-regal text-secondary uppercase tracking-[0.22em] mb-3">
        Royal Matrimonial Announcement
      </p>

      {/* Headline */}
      <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-4">
        A Wedding Invitation
      </h1>

      <div className="w-16 h-[1px] bg-primary-container mx-auto mb-6" />

      {/* Couples in Union */}
      <div className="space-y-2 mb-6">
        <h2 className="font-headline-sm text-headline-sm text-primary tracking-wide">
          Abdul Hadi &amp; Manna
        </h2>
        <p className="font-label-sm text-label-sm text-outline tracking-widest uppercase">
          and
        </p>
        <h2 className="font-headline-sm text-headline-sm text-primary tracking-wide">
          Faseeh &amp; Hanna
        </h2>
      </div>

      {/* Date & Venue Seal */}
      <div className="bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant/40 mb-8 inline-block shadow-sm">
        <p className="font-body-sm text-body-sm text-on-surface font-medium">
          Tuesday, 20 October 2026 · 11:00 AM IST
        </p>
        <p className="font-label-regal text-label-regal text-secondary tracking-widest uppercase mt-0.5">
          Kozhikode, Kerala
        </p>
      </div>

      {/* CTA */}
      <a
        href="#two-couples"
        className="inline-flex items-center gap-2 px-6 py-3 btn-royal-gold rounded-lg font-label-regal text-label-regal tracking-widest transition-all duration-300 shadow-sm active:scale-95 cursor-pointer"
      >
        <span>OPEN INVITATION</span>
        <span className="material-symbols-outlined text-[16px]">
          arrow_downward
        </span>
      </a>

      {/* Corner flourishes */}
      <div className="absolute top-2 left-2 text-primary-container text-xs opacity-60">
        ✦
      </div>
      <div className="absolute top-2 right-2 text-primary-container text-xs opacity-60">
        ✦
      </div>
      <div className="absolute bottom-2 left-2 text-primary-container text-xs opacity-60">
        ✦
      </div>
      <div className="absolute bottom-2 right-2 text-primary-container text-xs opacity-60">
        ✦
      </div>
    </section>
  );
}
