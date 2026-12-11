export default function Manifesto() {
  return (
    <section className="border-t border-line bg-ink text-paper">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 pt-[120px] pb-32 sm:px-10">
        <span className="font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-stone">(Manifesto)</span>
        <p className="m-0 max-w-[1300px] font-display text-[clamp(52px,7.4vw,108px)] uppercase leading-[0.98] text-balance">
          Great clothes are made through fabric and fit, <span className="text-orange">not trends.</span>
        </p>
        <div className="flex flex-wrap items-end justify-between gap-6 border-t-2 border-paper pt-6">
          <p className="m-0 max-w-[520px] text-lg leading-[1.55] text-sand">
            Every piece is designed to be worn often, layered freely and kept for years. From first sketch to final stitch.
          </p>
          <span className="font-mono text-[13px] font-bold uppercase tracking-[0.08em]">Season SS26 — Made to wear</span>
        </div>
      </div>
    </section>
  );
}
