import { waLink, enquiry } from "@/lib/site";
import { Fridge, Washer, AirConditioner, Microwave, WhatsApp } from "./icons";

const deals = [
  {
    icon: Fridge,
    name: "Whirlpool 265L Frost-Free Fridge",
    tag: "Bestseller",
    price: "₹18,990",
    mrp: "₹31,500",
    off: "40%",
  },
  {
    icon: Washer,
    name: "Whirlpool 7kg Fully-Automatic Washer",
    tag: "Hot Deal",
    price: "₹13,490",
    mrp: "₹22,000",
    off: "38%",
  },
  {
    icon: AirConditioner,
    name: "Whirlpool 1.5 Ton 3-Star Split AC",
    tag: "Summer Pick",
    price: "₹26,990",
    mrp: "₹42,000",
    off: "36%",
  },
  {
    icon: Microwave,
    name: "Whirlpool 20L Convection Microwave",
    tag: "Limited",
    price: "₹6,490",
    mrp: "₹11,000",
    off: "41%",
  },
];

export default function Deals() {
  return (
    <section id="deals" className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand">
            This Week's Deals
          </span>
          <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            Aaj ke best deals
          </h2>
          <p className="mt-4 text-ink/60">
            Stock changes daily. Prices are indicative — WhatsApp us for live
            availability, EMI options aur the best price. Free Raipur delivery on all.
          </p>
        </div>
        <a
          href={waLink(
            "Hi CAPS Right Price 👋 Please share this week's live stock and best prices on Whirlpool factory-second appliances."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-mint/25 transition hover:brightness-95 sm:w-auto sm:py-3"
        >
          <WhatsApp className="w-4 h-4" /> Check Live Stock
        </a>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
        {deals.map((d) => (
          <div
            key={d.name}
            className="group flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white transition hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(10,75,212,0.3)]"
          >
            <div className="relative grid place-items-center bg-gradient-to-br from-brand/5 to-mint/5 py-8 text-brand sm:py-12">
              <span className="absolute left-3 top-3 rounded-full bg-amber px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white sm:left-4 sm:top-4 sm:px-2.5 sm:py-1 sm:text-[11px]">
                {d.tag}
              </span>
              <d.icon className="h-16 w-16 transition group-hover:scale-110 sm:h-20 sm:w-20" />
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold leading-snug text-ink sm:text-[15px]">
                {d.name}
              </h3>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-xl font-extrabold text-ink sm:text-2xl">{d.price}</span>
                <span className="text-xs text-ink/40 line-through sm:text-sm">{d.mrp}</span>
              </div>
              <span className="mt-1 text-xs font-bold text-mint">Save {d.off} today</span>
              <span className="mt-2 text-[11px] font-medium text-ink/50">
                Easy EMI · UPI · Cash
              </span>
              <a
                href={waLink(enquiry(`${d.name} (seen at ${d.price})`))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/12 py-2.5 text-sm font-semibold text-ink transition group-hover:border-mint group-hover:bg-mint group-hover:text-white"
              >
                <WhatsApp className="w-4 h-4" /> Enquire Now
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
