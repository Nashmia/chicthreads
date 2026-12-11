import type { ReactNode } from "react";

/** Big Anton heading used on the inner pages, with an optional mono label above it. */
export default function PageTitle({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-t-2 border-ink pt-3">
      {label && <span className="font-mono text-[13px] font-bold uppercase tracking-[0.08em]">{label}</span>}
      <h1 className="m-0 font-display text-[clamp(56px,8vw,112px)] font-normal uppercase leading-[0.88]">{children}</h1>
    </div>
  );
}
