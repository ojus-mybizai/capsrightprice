import { Star } from "./icons";

const reviews = [
  {
    quote:
      "Bought a Whirlpool fridge for nearly half the showroom price. The scratch is on the side wall — you can't even see it against the kitchen. Works flawlessly.",
    name: "Priya Sharma",
    role: "Shankar Nagar, Raipur",
  },
  {
    quote:
      "Honest people. They showed me exactly what the 'second' mark was before I paid. Warranty card was genuine and delivery was next day. Highly recommend.",
    name: "Amit Verma",
    role: "Telibandha, Raipur",
  },
  {
    quote:
      "Furnished our whole new flat — washing machine, AC and microwave — and saved over ₹30,000. Best decision. Will buy my TV from here too.",
    name: "Neha & Rahul",
    role: "Pachpedi Naka, Raipur",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand">
          Loved Locally
        </span>
        <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          Raipur shops smart with us
        </h2>
      </div>

      <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col rounded-3xl border border-ink/8 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
          >
            <div className="flex gap-1 text-amber">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4" />
              ))}
            </div>
            <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/75">
              "{r.quote}"
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 font-display font-bold text-brand">
                {r.name.charAt(0)}
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{r.name}</span>
                <span className="block text-xs text-ink/50">{r.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
