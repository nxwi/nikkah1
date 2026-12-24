"use client";

import { useState } from "react";

export default function RSVPSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    attendees: "2 Guests",
  });
  const [digitalPass, setDigitalPass] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setDigitalPass(formData.name.trim());

    // Play celestial chime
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
          osc.frequency.setValueAtTime(648, ctx.currentTime);
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.0);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 3.2);
        } catch {
          // ignore
        }
      }
    }
  };

  return (
    <section className="py-16 px-6 max-w-4xl mx-auto" id="rsvp">
      <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-warm-gold/50 p-8 md:p-12 heritage-shadow">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] tracking-[0.3em] uppercase text-antique-brass font-semibold">
            CEREMONIAL PROTOCOL
          </span>
          <h2 className="text-3xl md:text-4xl font-[var(--font-serif-display)] text-forest-deep">
            The Sovereign RSVP
          </h2>
          <p className="text-xs md:text-sm font-light text-on-surface-variant max-w-md mx-auto">
            Kindly grace our royal registry with your formal confirmation by 15 September 2026 to receive your personalized digital pass.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-forest-deep mb-1">
              HONORED GUEST FULL NAME *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. Sayed Alawi &amp; Family"
              className="w-full bg-heritage-warm/60 border border-warm-gold/40 focus:border-antique-brass focus:ring-0 rounded px-3 py-2.5 text-xs text-forest-deep font-medium outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-forest-deep mb-1">
                EMAIL FOR DIGITAL PASS *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="name@domain.com"
                className="w-full bg-heritage-warm/60 border border-warm-gold/40 focus:border-antique-brass focus:ring-0 rounded px-3 py-2.5 text-xs text-forest-deep font-medium outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-forest-deep mb-1">
                TELEPHONE / WHATSAPP *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 98460 00000"
                className="w-full bg-heritage-warm/60 border border-warm-gold/40 focus:border-antique-brass focus:ring-0 rounded px-3 py-2.5 text-xs text-forest-deep font-medium outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-forest-deep mb-2">
              NUMBER OF ATTENDEES
            </label>
            <div className="grid grid-cols-4 gap-3">
              {["1 Guest", "2 Guests", "3 Guests", "4+ Family"].map((count) => (
                <label key={count} className="cursor-pointer">
                  <input
                    type="radio"
                    name="attendees"
                    value={count}
                    checked={formData.attendees === count}
                    onChange={() =>
                      setFormData({ ...formData, attendees: count })
                    }
                    className="peer sr-only"
                  />
                  <div className="py-2 text-center rounded border border-warm-gold/40 bg-heritage-warm peer-checked:bg-forest-tint peer-checked:text-white transition-all text-[11px] font-semibold">
                    {count.includes("+") ? count : count.split(" ")[0]}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded bg-forest-tint hover:bg-forest-deep text-white text-[11px] tracking-[0.25em] uppercase font-bold transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">verified</span>
            DISPATCH PROTOCOL &amp; GENERATE PASS
          </button>
        </form>

        {/* Instant Generated Digital Gate Pass Card */}
        {digitalPass && (
          <div className="mt-10 p-6 rounded-xl border-2 border-dashed border-warm-gold/60 bg-heritage-warm transition-all duration-500">
            <div className="flex items-center justify-between border-b border-antique-brass/20 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rotate-45 bg-antique-brass" />
                <span className="font-[var(--font-serif-display)] font-bold text-sm tracking-widest text-forest-deep">
                  ROYAL NIKAH ENTRANCE CREST
                </span>
              </div>
              <span className="text-[9px] tracking-widest bg-forest-tint text-white px-2 py-0.5 rounded font-semibold uppercase">
                VERIFIED ENTRY
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-[9px] text-on-surface-variant uppercase tracking-wider block">
                  GUEST NAME
                </span>
                <p className="font-[var(--font-serif-display)] font-semibold text-forest-deep">
                  {digitalPass}
                </p>
              </div>
              <div>
                <span className="text-[9px] text-on-surface-variant uppercase tracking-wider block">
                  DATE &amp; TIME
                </span>
                <p className="font-[var(--font-serif-display)] font-semibold text-forest-deep">
                  20 OCT 2026 // 11 AM
                </p>
              </div>
              <div>
                <span className="text-[9px] text-on-surface-variant uppercase tracking-wider block">
                  VENUE ACCESS
                </span>
                <p className="font-[var(--font-serif-display)] font-semibold text-forest-deep">
                  GRAND DIWAN &amp; PAVILION
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
