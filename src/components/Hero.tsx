import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight } from "./icons";

export default function Hero({ children }: { children?: ReactNode }) {
  return (
    <section id="top" className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] items-stretch gap-10">
        <div className="flex flex-col justify-between gap-10">
          <div className="flex justify-between gap-4 border-t-2 border-ink pt-3 font-mono text-[13px] font-bold uppercase tracking-[0.08em]">
            <span>Collection 01 / SS26</span>
            <span>Spring / Summer</span>
          </div>
          <h1 className="m-0 font-display text-[clamp(84px,12vw,184px)] font-normal uppercase leading-[0.86] tracking-[-0.01em]">
            Chic
            <br />
            Threads<span className="text-orange">.</span>
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="m-0 max-w-[360px] text-lg leading-normal text-pretty text-body">
              Heavyweight essentials and boxy silhouettes, cut to be worn hard, washed often and kept for years.
            </p>
            <a href="#edit" className="btn-ink gap-3.5 px-7 py-5 text-[15px] tracking-[0.06em]">
              Shop the edit
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[1/1.08] w-full border-2 border-ink bg-sand">
            <Image
              src="/images/hero.jpg"
              alt="Model with long wavy hair in a black top, seen from behind at a city crosswalk"
              fill
              priority
              sizes="(min-width: 1120px) 50vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <div className="absolute top-5 -left-3 -rotate-4 sm:-left-7 border-2 border-ink bg-orange px-[18px] py-3.5 font-display text-[30px] uppercase leading-[0.95]">
            New season
            <br />
            out now
          </div>
          <div className="absolute right-0 bottom-0 bg-ink px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.08em] text-paper">
            Look 01 — SS26 Street
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
