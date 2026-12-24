export default function LetterpressSection() {
  return (
    <section className="py-space-lg text-center" id="ceremonial-invitation">
      <span className="font-label-regal text-label-regal text-secondary tracking-[0.2em] uppercase">
        Chapter VII
      </span>
      <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mt-1">
        The Formal Letterpress
      </h2>
      <div className="w-12 h-[1px] bg-primary-container mx-auto mt-3 mb-6" />

      {/* Letterpress Plate Card */}
      <div className="deckled-paper hairline-frame p-8 rounded-lg shadow-md relative text-center">
        {/* Gold Seal Stamp */}
        <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-primary-container flex items-center justify-center bg-surface-container-low shadow-inner">
          <span className="material-symbols-outlined text-primary text-xl">
            workspace_premium
          </span>
        </div>

        <p className="font-label-regal text-label-regal text-secondary uppercase tracking-[0.22em] mb-4">
          Cordial Summons
        </p>

        <p className="font-title-editorial text-base text-on-surface italic leading-relaxed mb-4">
          &ldquo;Together with their esteemed families, request the honor of
          your benevolent presence and prayers at the solemn wedding ceremonies
          uniting their beloved children.&rdquo;
        </p>

        <div className="space-y-3 py-3 border-y border-outline-variant/40 my-4">
          <div>
            <h3 className="font-headline-sm text-lg text-primary">
              Abdul Hadi &amp; Manna
            </h3>
            <span className="font-label-sm text-[10px] tracking-widest text-outline uppercase">
              Solemnization Ceremony
            </span>
          </div>
          <div className="text-xs text-primary-container">✧ &amp; ✧</div>
          <div>
            <h3 className="font-headline-sm text-lg text-primary">
              Faseeh Abdulla &amp; Hanna
            </h3>
            <span className="font-label-sm text-[10px] tracking-widest text-outline uppercase">
              Solemnization Ceremony
            </span>
          </div>
        </div>

        <p className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">
          Compliments from All Near &amp; Dear
        </p>
      </div>
    </section>
  );
}
