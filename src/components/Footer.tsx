"use client";

import Link from "next/link";

const colTitle = "text-xs";
const col = "flex flex-col gap-2.5 font-mono text-sm font-bold uppercase";
// links sit on the orange footer, so hover to paper instead of orange
const link = "no-underline hover:text-paper";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-orange">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 pt-[72px] pb-8 sm:px-10">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-10">
          {/* not connected to an email service yet: submitting does nothing */}
          <form className="flex flex-col gap-3.5" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="ct-email" className="font-display text-[40px] uppercase leading-none">
              First dibs on drops
            </label>
            <div className="flex border-2 border-ink bg-paper">
              <input
                id="ct-email"
                type="email"
                placeholder="your@email.com"
                className="min-h-[52px] min-w-0 flex-1 border-0 bg-transparent px-4 font-mono text-sm text-ink outline-none"
              />
              <button
                type="submit"
                className="min-h-[52px] cursor-pointer border-l-2 border-ink bg-ink px-[22px] font-mono text-[13px] font-bold uppercase text-paper"
              >
                Join
              </button>
            </div>
          </form>
          <div className={col}>
            <span className={colTitle}>(Shop)</span>
            <Link href="/#edit" className={link}>The SS26 Edit</Link>
            <Link href="/#reviews" className={link}>Reviews</Link>
          </div>
          <div className={col}>
            <span className={colTitle}>(Help)</span>
            <a href="#shipping" className={link}>Shipping &amp; returns</a>
            <a href="#sizing" className={link}>Size guide</a>
            <a href="#contact" className={link}>Contact</a>
            <a href="#instagram" className={link}>Instagram</a>
          </div>
        </div>
        <div className="whitespace-nowrap border-t-2 border-ink pt-6 font-display text-[clamp(64px,14.2vw,204px)] uppercase leading-[0.84]">
          Chic Threads
        </div>
        <div className="flex flex-wrap justify-between gap-3 font-mono text-xs font-bold uppercase">
          <span>© 2026 Chic Threads</span>
          <span>Made to wear — SS26</span>
        </div>
      </div>
    </footer>
  );
}
