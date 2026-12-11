import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "About — Chic Threads" };

const TEAM = [
  {
    name: "John Doe",
    role: "Co-founder — product & sourcing",
    bio: "John manages product sourcing and business strategy, focused on finding fabrics that hold up to everyday wear.",
  },
  {
    name: "Jane Doe",
    role: "Co-founder — customers & operations",
    bio: "Jane leads customer experience and operations, and makes sure every order arrives right.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-28 sm:px-10">
      <PageTitle label="(About)">About us</PageTitle>
      <p className="mb-12 max-w-[640px] text-lg leading-[1.55] text-body">
        Welcome to Chic Threads. We create modern, versatile pieces designed for comfort, confidence and everyday style.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
        {TEAM.map((person) => (
          <article key={person.name} className="flex flex-col gap-3 border-2 border-ink bg-card p-7">
            <h2 className="m-0 font-display text-[36px] font-normal uppercase leading-none">{person.name}</h2>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-rust">{person.role}</span>
            <p className="m-0 text-[15px] leading-[1.5] text-body">{person.bio}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
