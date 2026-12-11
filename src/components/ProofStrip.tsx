const label = "font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-stone";

export default function ProofStrip() {
  return (
    <section aria-label="Customer proof" className="mt-20 bg-ink text-paper">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10 px-5 py-14 sm:px-10">
        <div className="flex flex-col gap-2">
          <span className="font-display text-[88px] leading-[0.9] text-orange">[NUMBER]+</span>
          <span className={label}>Wardrobes dressed</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-display text-[88px] leading-[0.9] text-orange">[X.X]/5</span>
          <span className={label}>Average review rating</span>
        </div>
        <div className="flex flex-col justify-end gap-3.5">
          <span className={label}>Stocked by / featured in</span>
          <div className="flex flex-wrap gap-2.5">
            {["[PARTNER 1]", "[PARTNER 2]", "[PARTNER 3]"].map((partner) => (
              <span key={partner} className="border-2 border-paper px-3.5 py-2.5 font-mono text-[13px] font-bold">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
