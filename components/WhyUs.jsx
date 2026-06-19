import { Tag, Shield, Sparkle, Truck, Wrench, Star } from "./icons";

const points = [
  {
    icon: Tag,
    title: "Genuinely Lower Prices",
    desc: "Factory-second pricing means you save up to 50% off MRP on the exact same Whirlpool models.",
  },
  {
    icon: Shield,
    title: "Brand Warranty Included",
    desc: "Every appliance carries valid manufacturer warranty — full peace of mind, no compromises.",
  },
  {
    icon: Sparkle,
    title: "Only Cosmetic Marks",
    desc: "Tiny scratches or dents on the outside. Performance, internals and features are 100% perfect.",
  },
  {
    icon: Truck,
    title: "Doorstep Delivery",
    desc: "Fast, safe delivery across Raipur and nearby areas — we bring your savings right home.",
  },
  {
    icon: Wrench,
    title: "Installation Support",
    desc: "Professional installation and demo so your new appliance is ready to use from day one.",
  },
  {
    icon: Star,
    title: "Trusted by Thousands",
    desc: "5,000+ happy families across Chhattisgarh have furnished their homes with us.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-mint/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-soft">
            Why CAPS Right Price
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Exceptional appliances, honestly priced
          </h2>
          <p className="mt-4 text-white/60">
            We removed the showroom markup — not the quality. Here's what makes us
            Raipur's smartest place to buy appliances.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.title}
              className="group bg-ink p-8 transition hover:bg-ink-soft"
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
