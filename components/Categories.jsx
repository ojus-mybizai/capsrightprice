import { waLink, enquiry } from "@/lib/site";
import {
  Fridge,
  Washer,
  AirConditioner,
  Microwave,
  Tv,
  Dishwasher,
  WhatsApp,
} from "./icons";

const categories = [
  { name: "Refrigerators", desc: "Single & double door, frost-free", icon: Fridge },
  { name: "Washing Machines", desc: "Front load, top load & semi-auto", icon: Washer },
  { name: "Air Conditioners", desc: "Split & window, 3–5 star", icon: AirConditioner },
  { name: "Microwave Ovens", desc: "Solo, grill & convection", icon: Microwave },
  { name: "Smart TVs", desc: "HD, Full HD & 4K panels", icon: Tv },
  { name: "Dishwashers", desc: "Compact & full-size loaders", icon: Dishwasher },
];

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand">
          Shop by Category
        </span>
        <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          Everything for your home, for less
        </h2>
        <p className="mt-4 text-ink/60">
          Tap any category to enquire on WhatsApp — we'll share live stock and the
          best price instantly.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {categories.map((c) => (
          <a
            key={c.name}
            href={waLink(enquiry(c.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-ink/8 bg-white p-5 transition duration-300 active:scale-[0.99] sm:flex-col sm:items-start sm:p-7 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-[0_24px_50px_-20px_rgba(29,58,168,0.3)]"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand/5 transition group-hover:scale-150" />
            <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
              <c.icon className="w-7 h-7" />
            </div>
            <div className="relative flex-1 sm:mt-5">
              <h3 className="font-display text-lg font-bold text-ink">{c.name}</h3>
              <p className="mt-1 text-sm text-ink/55">{c.desc}</p>
              <span className="mt-3 hidden items-center gap-1.5 text-sm font-semibold text-mint sm:inline-flex">
                <WhatsApp className="w-4 h-4" /> Enquire on WhatsApp
              </span>
            </div>
            <WhatsApp className="relative w-6 h-6 shrink-0 text-mint sm:hidden" />
          </a>
        ))}
      </div>
    </section>
  );
}
