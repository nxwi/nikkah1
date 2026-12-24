import Image from "next/image";

export default function StorySection() {
  return (
    <section className="relative isolate py-24 px-6 overflow-hidden" id="duality">
      {/* Background Artwork: Sacred Garden Sanctuary */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        {/* <Image
          src="/bgimages/story-bg.png"
          alt="Sacred Garden Sanctuary"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        /> */}
        {/* Soft atmospheric gradient fades top and bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-ivory/50 via-transparent to-heritage-ivory/70" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-5 p-8 md:p-14 rounded-3xl bg-white/90 backdrop-blur-xl border border-sage-muted/40 heritage-shadow">
        <span className="text-[10px] tracking-[0.3em] font-[var(--font-sans-body)] uppercase text-antique-brass font-semibold">
          SACRED EQUILIBRIUM
        </span>
        <p className="font-[var(--font-quran)] text-3xl md:text-5xl text-antique-brass leading-relaxed">
          وَخَلَقْنَاكُمْ أَزْوَاجًا
        </p>
        <div className="ornamental-divider my-2">
          <span className="text-warm-gold/60 text-xs">✦</span>
        </div>
        <p className="text-[11px] tracking-widest uppercase font-semibold text-on-surface-variant">
          SURAH AN-NABA 78:8
        </p>
        <p className="font-[var(--font-serif-display)] text-lg md:text-2xl italic text-forest-deep max-w-xl mx-auto">
          &ldquo;And We created you in pairs.&rdquo;
        </p>
        <p className="text-xs md:text-sm font-light text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          In eternal wisdom, two souls are brought together in harmony, love, and mercy.
          Nurtured within the cherished traditions of Calicut, Ashiqa and Nihal now
          cross the threshold of marriage in sacred union.
        </p>
      </div>
    </section>
  );
}
