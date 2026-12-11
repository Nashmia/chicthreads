import { Fragment } from "react";

const ITEMS = ["SS26 out now", "Free shipping over [AMOUNT]", "30-day free returns", "Made to last, worn daily"];

export default function Ticker() {
  return (
    <div className="flex h-10 items-center overflow-hidden border-b-2 border-ink bg-orange text-ink">
      {/* two identical copies, so sliding by -50% loops seamlessly */}
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-mono text-[13px] font-bold uppercase tracking-[0.08em] motion-reduce:animate-none">
        {[0, 1].map((copy) =>
          ITEMS.map((item) => (
            <Fragment key={`${copy}-${item}`}>
              <span aria-hidden={copy === 1 || undefined}>{item}</span>
              <span aria-hidden="true">✕</span>
            </Fragment>
          ))
        )}
      </div>
    </div>
  );
}
