import { Tag, Shield, Sparkle, Truck, Wallet, Star } from "./icons";

const points = [
  {
    icon: Tag,
    title: "Sahi Daam, Always",
    desc: "Factory-second pricing means up to 50% off MRP on the exact same Whirlpool models. Bilkul sahi price.",
  },
  {
    icon: Shield,
    title: "Full Brand Warranty",
    desc: "Every appliance carries valid Whirlpool manufacturer warranty — full peace of mind, no compromise.",
  },
  {
    icon: Sparkle,
    title: "Only Cosmetic Marks",
    desc: "Sirf a tiny scratch or dent on the outside. Performance, internals and features are 100% perfect.",
  },
  {
    icon: Wallet,
    title: "Easy EMI · UPI · Cash",
    desc: "Pay your way — no-cost EMI options, all UPI apps, cards and cash accepted. Aapki suvidha, aapka tareeka.",
  },
  {
    icon: Truck,
    title: "Free Delivery & Install",
    desc: "Free doorstep delivery across Raipur and nearby areas, plus professional installation and demo.",
  },
  {
    icon: Star,
    title: "Trusted by 5,000+ Homes",
    desc: "Thousands of happy families across Raipur and Chhattisgarh have furnished their homes with us.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-mint/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-soft">
            Why CAPS Right Price
          </span>
          <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
            Asli Whirlpool, sahi daam
          </h2>
          <p className="mt-4 text-white/60">
            We removed the showroom markup — not the quality. Genuine appliances, full
            warranty, easy EMI aur free delivery. That's the CAPS Right Price promise.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.title}
              className="group bg-ink p-6 transition hover:bg-ink-soft sm:p-8"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-amber-soft transition group-hover:bg-amber group-hover:text-ink">
                <p.icon className="w-6 h-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
