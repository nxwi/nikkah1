import { LuHeart } from "react-icons/lu";

export default function FooterSection() {
  return (
    <footer className="bg-white/95 border-t border-sage-muted/30 pt-12 pb-24 md:pb-12 px-6 text-center text-forest-deep">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <LuHeart className="w-4 h-4 text-sage" />
        </div>
        <div className="font-[var(--font-serif-display)] text-sm md:text-base font-semibold tracking-[0.2em] uppercase text-sage">
          Ashiqa N &amp; Nihal Ahammed AT
        </div>
        <p className="text-xs text-on-surface-variant max-w-xl mx-auto font-light">
          Celebrating the wedding of Ashiqa N &amp; Nihal Ahammed AT.
          <br />
          K-HILLS, Ramanatukara - Farook College Rd, Kozhikode — Monday, 25 January 2027.
        </p>
        <div className="w-16 h-px bg-sage-muted/40 mx-auto my-4" />
        <p className="text-[10px] tracking-widest text-on-surface-variant uppercase">
          With love, Dears &amp; Nears &middot; © 2027
        </p>
      </div>
    </footer>
  );
}
