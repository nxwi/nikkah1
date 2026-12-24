import { LuHeart, LuHouse, LuPhone, LuUsers } from "react-icons/lu";
import { familyData, FamilyData } from "@/data/familyData";

export default function FamilyBlessingsSection() {
  const hasSiblings = familyData.some((fam) => fam.siblings.length > 0);

  return (
    <section className="py-12 md:py-14 px-4 sm:px-6 max-w-6xl mx-auto" id="lineage">
      <div className="text-center space-y-3 mb-10">
        <span className="text-[10px] tracking-[0.3em] uppercase text-sage font-semibold">
          OUR FAMILIES
        </span>
        <h2 className="text-3xl md:text-4xl font-[var(--font-serif-display)] text-forest-deep">
          Blessed By Our Families
        </h2>
        <p className="text-xs md:text-sm font-light text-on-surface-variant max-w-xl mx-auto">
          In the name of Allah, the Most Gracious and the Most Merciful — honoring the families who bless and celebrate this joyous union.
        </p>
      </div>

      {/* Parents Cards — 2 Columns */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto ${hasSiblings ? "mb-8" : ""}`}>
        {familyData.map((fam: FamilyData) => {
          const isSage = fam.accent === "sage";
          return (
            <div
              key={fam.id}
              className="p-6 md:p-8 rounded-2xl bg-white/95 border border-sage-muted/40 heritage-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      isSage ? "bg-sage/10" : "bg-antique-brass/10"
                    }`}
                  >
                    <LuHeart
                      className={`w-4 h-4 ${
                        isSage ? "text-sage" : "text-antique-brass"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[10px] tracking-[0.2em] uppercase font-bold ${
                      isSage ? "text-sage" : "text-antique-brass"
                    }`}
                  >
                    {fam.badge}
                  </span>
                </div>

                <h3 className="font-[var(--font-serif-display)] text-xl text-forest-deep mb-1">
                  {fam.title}
                </h3>
                <div className="w-10 h-px bg-warm-gold/40 my-3" />

                <div className="space-y-3">
                  <div>
                    <span className="block text-[9px] tracking-widest text-on-surface-variant uppercase font-semibold mb-0.5">
                      Father
                    </span>
                    <p className="font-[var(--font-serif-display)] text-base text-forest-deep font-semibold">
                      {fam.parents.father.name}{" "}
                      {fam.parents.father.note && (
                        <span className="text-xs font-normal text-on-surface-variant">
                          {fam.parents.father.note}
                        </span>
                      )}
                    </p>
                    {fam.parents.father.designation && (
                      <p className="text-[10px] text-on-surface-variant/80 mt-1 leading-snug">
                        ({fam.parents.father.designation})
                      </p>
                    )}
                  </div>
                  <div>
                    <span className="block text-[9px] tracking-widest text-on-surface-variant uppercase font-semibold mb-0.5">
                      Mother
                    </span>
                    <p className="font-[var(--font-serif-display)] text-base text-forest-deep font-semibold">
                      {fam.parents.mother.name}{" "}
                      {fam.parents.mother.note && (
                        <span className="text-xs font-normal text-on-surface-variant">
                          {fam.parents.mother.note}
                        </span>
                      )}
                    </p>
                    {fam.parents.mother.designation && (
                      <p className="text-[10px] text-on-surface-variant/80 mt-1 leading-snug">
                        ({fam.parents.mother.designation})
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-sage-muted/20 space-y-2">
                <div className="flex items-start gap-2 text-xs text-on-surface-variant">
                  <LuHouse
                    className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
                      isSage ? "text-sage" : "text-antique-brass"
                    }`}
                  />
                  <span>{fam.address}</span>
                </div>
                {fam.phone && (
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <LuPhone className="w-3.5 h-3.5 text-sage flex-shrink-0" />
                    <a
                      href={`tel:${fam.phone.replace(/\s+/g, "")}`}
                      className="hover:text-sage transition-colors font-medium"
                    >
                      {fam.phone}
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Siblings & Wishers Section */}
      {familyData.some((fam) => fam.siblings.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {familyData.map((fam: FamilyData) => {
            const isSage = fam.accent === "sage";
            return (
              <div
                key={`siblings-${fam.id}`}
                className="rounded-2xl bg-white/90 border border-sage-muted/30 p-6 heritage-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <LuUsers
                      className={`w-4 h-4 ${
                        isSage ? "text-sage" : "text-antique-brass"
                      }`}
                    />
                    <span
                      className={`text-[10px] tracking-[0.18em] uppercase font-bold ${
                        isSage ? "text-sage" : "text-antique-brass"
                      }`}
                    >
                      {fam.siblingsTitle}
                    </span>
                  </div>

                  {fam.siblings.length > 0 ? (
                    <div className="space-y-2.5 py-1">
                      {fam.siblings.map((member, idx) => (
                        <div key={idx} className="flex items-baseline justify-between gap-2">
                          <span className="text-xs text-forest-deep font-semibold">
                            {member.name}
                          </span>
                          <span className="text-[10px] text-on-surface-variant/70 font-medium">
                            ({member.relation})
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-on-surface-variant/60 italic py-2">
                      Details space reserved
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
