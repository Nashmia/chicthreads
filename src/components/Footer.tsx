import Link from "next/link";

// links sit on the orange footer, so hover to paper instead of orange
const link = "no-underline hover:text-paper";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-orange">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 pt-[72px] pb-8 sm:px-10">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-10 gap-y-3 font-mono text-sm font-bold uppercase">
          <Link href="/#edit" className={link}>The SS26 Edit</Link>
          <Link href="/about" className={link}>About</Link>
          <Link href="/checkout" className={link}>Cart</Link>
        </nav>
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
