import { Stars } from "./icons";

const REVIEWS = [
  { bought: "Oversized Hoodie", dark: false },
  { bought: "Denim Jacket", dark: true },
  { bought: "Classic Black Tee", dark: false },
];

// Not rendered yet: needs real reviews in place of the [PLACEHOLDER] text.
export default function Reviews() {
  return (
    <section id="reviews" className="border-t-2 border-ink">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 pb-28 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 font-display text-[clamp(64px,9vw,136px)] font-normal uppercase leading-[0.88]">Worn &amp; rated</h2>
          <div className="flex flex-col items-end gap-3">
            <span className="font-mono text-[15px] font-bold uppercase">[X.X]/5 from [NUMBER] reviews</span>
            <a href="#all-reviews" className="inline-flex min-h-11 items-center font-mono text-[13px] font-bold uppercase">
              Read all reviews →
            </a>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
          {REVIEWS.map((review) => (
            <figure
              key={review.bought}
              className={`m-0 flex min-h-[340px] flex-col justify-between gap-10 border-2 border-ink p-7 ${review.dark ? "bg-ink text-paper" : "bg-card text-ink"}`}
            >
              <div className="flex flex-col gap-[22px]">
                <Stars label="[RATING] out of 5 stars" />
                <blockquote className="m-0 font-display text-[30px] uppercase leading-[1.08] text-pretty">
                  “[Real customer review: one or two lines on fit, fabric or how it wears.]”
                </blockquote>
              </div>
              <figcaption
                className={`flex items-end justify-between gap-3 border-t-2 pt-4 font-mono text-[13px] font-bold uppercase ${review.dark ? "border-paper" : "border-ink"}`}
              >
                <span className="flex flex-col gap-1">
                  <span>[Customer name]</span>
                  <span className={`font-normal ${review.dark ? "text-stone" : "text-mute"}`}>[City]</span>
                </span>
                <span className={`text-right ${review.dark ? "text-stone" : "text-mute"}`}>Bought: {review.bought}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
