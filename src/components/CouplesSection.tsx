export default function CouplesSection() {
  return (
    <div
      className="w-full max-w-6xl mx-auto transition-all duration-1000 opacity-0 translate-y-12 pointer-events-none hidden"
      id="morphed-content-portal"
    >
      {/* Grand Title */}
      <div className="text-center space-y-3 mb-12">
        <span className="text-[11px] font-[var(--font-sans-body)] tracking-[0.3em] uppercase text-antique-brass font-semibold">
         THE ROYAL CONJUNCTION
        </span>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-[var(--font-serif-display)] text-forest-deep tracking-tight font-medium">
          Two Orbits, One Constellation.
        </h1>
        <p className="text-sm md:text-base font-[var(--font-sans-body)] text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed pt-2">
          By solemn imperial decree and hereditary grace, we proclaim the
          bilateral union of twin sisters beneath the sovereign Malabar canopy.
        </p>
      </div>

      {/* Twin Ceremonial Archways */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        id="awakened-couples"
      >
        {/* Archway Alpha: Solar Dawn */}
        <div className="relative rounded-2xl bg-white/90 backdrop-blur-xl border border-warm-gold/50 p-8 md:p-10 heritage-shadow flex flex-col justify-between group hover:border-antique-brass transition-all duration-500">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-warm-gold/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-center justify-between border-b border-antique-brass/20 pb-4 mb-6">
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-antique-brass">
                COVENANT ALPHA // SOLAR DAWN
              </span>
              <span className="px-2.5 py-1 rounded text-[9px] tracking-widest bg-heritage-warm border border-warm-gold/40 text-forest-deep font-semibold">
                AL-SHAMS
              </span>
            </div>
            {/* Medallion Seal */}
            <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-warm-gold/60 bg-heritage-ivory flex flex-col items-center justify-center shadow-inner relative">
              <span className="font-[var(--font-serif-display)] text-2xl font-bold brass-foil-text">
                H &amp; M
              </span>
              <span className="text-[8px] tracking-[0.25em] text-antique-brass uppercase font-semibold mt-0.5">
                MALABAR
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-[var(--font-serif-display)] text-forest-deep text-center mb-1">
              Sayed Abdul Hadi &amp; Manna
            </h2>
            <p className="text-xs tracking-[0.2em] uppercase text-antique-brass text-center font-medium mb-4">
              THE SOLAR CONVERGENCE
            </p>
            <p className="text-xs md:text-sm font-light text-on-surface-variant text-center italic mb-6 leading-relaxed">
              &ldquo;May their journey together illuminate like the sovereign
              sun, filling their home with unwavering faith, barakah, and
              boundless joy.&rdquo;
            </p>
          </div>
          <div className="pt-4 border-t border-antique-brass/20 flex items-center justify-between text-[10px] tracking-widest text-on-surface-variant uppercase font-semibold">
            <span>PARENTS: MUSTHAFA HAJI &amp; SUHARA</span>
            <span className="text-antique-brass">ARCH NO. 01</span>
          </div>
        </div>

        {/* Archway Beta: Lunar Sakinah */}
        <div className="relative rounded-2xl bg-white/90 backdrop-blur-xl border border-warm-gold/50 p-8 md:p-10 heritage-shadow flex flex-col justify-between group hover:border-antique-brass transition-all duration-500">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-antique-brass/15 rounded-full blur-2xl pointer-events-none" />
          <div>
            <div className="flex items-center justify-between border-b border-antique-brass/20 pb-4 mb-6">
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-antique-brass">
                COVENANT BETA // LUNAR SAKINAH
              </span>
              <span className="px-2.5 py-1 rounded text-[9px] tracking-widest bg-heritage-warm border border-warm-gold/40 text-forest-deep font-semibold">
                AL-QAMAR
              </span>
            </div>
            {/* Medallion Seal */}
            <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-warm-gold/60 bg-heritage-ivory flex flex-col items-center justify-center shadow-inner relative">
              <span className="font-[var(--font-serif-display)] text-2xl font-bold brass-foil-text">
                F &amp; H
              </span>
              <span className="text-[8px] tracking-[0.25em] text-antique-brass uppercase font-semibold mt-0.5">
                MALABAR
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-[var(--font-serif-display)] text-forest-deep text-center mb-1">
              Sayed Faseeh &amp; Hanna
            </h2>
            <p className="text-xs tracking-[0.2em] uppercase text-antique-brass text-center font-medium mb-4">
              THE LUNAR HARMONY
            </p>
            <p className="text-xs md:text-sm font-light text-on-surface-variant text-center italic mb-6 leading-relaxed">
              &ldquo;May their union mirror the cool peace of the evening star,
              grounding their hearts in affection, mutual reverence, and
              contentment.&rdquo;
            </p>
          </div>
          <div className="pt-4 border-t border-antique-brass/20 flex items-center justify-between text-[10px] tracking-widest text-on-surface-variant uppercase font-semibold">
            <span>PARENTS: MUSTHAFA HAJI &amp; SUHARA</span>
            <span className="text-antique-brass">ARCH NO. 02</span>
          </div>
        </div>
      </div>

      {/* CTA to Scroll Deeper */}
      <div className="text-center pt-10">
        <a
          className="inline-flex items-center gap-2 px-8 py-3 rounded-md bg-forest-tint hover:bg-forest-deep text-white text-xs tracking-[0.24em] uppercase transition-all shadow-md active:scale-95"
          href="#covenant-times"
        >
          <span>ENTER THE SANCTUARY REGISTRY</span>
          <span className="material-symbols-outlined text-sm">
            arrow_downward
          </span>
        </a>
      </div>
    </div>
  );
}
