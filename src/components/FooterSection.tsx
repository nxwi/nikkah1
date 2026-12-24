import { LuHeart } from "react-icons/lu";

export default function FooterSection() {
  return (
    <footer className="bg-white/95 border-t border-sage-muted/30 py-12 px-6 text-center text-forest-deep">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <LuHeart className="w-4 h-4 text-sage" />
        </div>
        <div className="font-[var(--font-serif-display)] text-sm md:text-base font-semibold tracking-[0.2em] uppercase text-sage">
          A Tale of Two Unions
        </div>
        <p className="text-xs text-on-surface-variant max-w-xl mx-auto font-light">
          Celebrating the wedding of Hanna &amp; Faseeh Abdullah and Manna &amp; Abdul Hadi.
          <br />
          Parappan Square Convention Center, Venniyur — 20 October 2026.
        </p>
        <div className="w-16 h-px bg-sage-muted/40 mx-auto my-4" />
        <p className="text-[10px] tracking-widest text-on-surface-variant uppercase">
          With love, Dears &amp; Nears &middot; © 2026
        </p>
      </div>
    </footer>
  );
}
