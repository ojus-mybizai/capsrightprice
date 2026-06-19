import { site, waLink, enquiry } from "@/lib/site";
import {
  ArrowRight,
  Star,
  Shield,
  Tag,
  Truck,
  WhatsApp,
  Fridge,
  Washer,
  AirConditioner,
  Tv,
} from "./icons";

const quickLinks = [
  { label: "Refrigerators", icon: Fridge },
  { label: "Washing Machines", icon: Washer },
  { label: "Air Conditioners", icon: AirConditioner },
  { label: "Smart TVs", icon: Tv },
];

const trust = [
  { icon: Tag, label: "Up to 50% off MRP" },
  { icon: Shield, label: "Full Brand Warranty" },
  { icon: Truck, label: "Free Raipur Delivery" },
  { icon: Star, label: "Easy EMI · UPI · Cash" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute top-40 -left-24 h-96 w-96 rounded-full bg-amber/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-ink) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8">
        {/* Copy */}
        <div className="animate-rise text-center lg:text-left">
          {/* Authorised credential — given equal billing with the brand */}
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand sm:text-xs">
            <Shield className="w-4 h-4" />
            Authorised Whirlpool · Factory Second Outlet
          </span>

          {/* Brand-forward headline */}
          <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-tight text-ink sm:text-6xl">
            CAPS <span className="text-gradient">Right Price</span>
          </h1>
          <p className="mt-3 font-display text-xl font-bold text-ink/80 sm:text-2xl">
            Asli Whirlpool. <span className="text-amber">Sahi Daam.</span>
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/65 sm:text-lg lg:mx-0">
            {site.city}'s trusted{" "}
            <span className="font-semibold text-ink">authorised Factory Second outlet</span>{" "}
            for Whirlpool. 100% genuine appliances with only minor cosmetic marks —
            full brand warranty, and savings up to 50% off MRP. {site.tagline}.
          </p>

          {/* CTAs — WhatsApp-led for the Indian audience */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={waLink(
                enquiry("Whirlpool factory-second appliances (saw your website)")
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-mint px-7 py-4 text-base font-semibold text-white shadow-lg shadow-mint/30 transition active:scale-[0.98] hover:brightness-105 sm:py-3.5 sm:text-sm"
            >
              <WhatsApp className="w-5 h-5" /> Enquire on WhatsApp
            </a>
            <a
              href="#deals"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-7 py-4 text-base font-semibold text-ink transition active:scale-[0.98] hover:border-brand hover:text-brand sm:py-3.5 sm:text-sm"
            >
              See Today's Deals
              <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
            </a>
          </div>

          {/* Quick category chips — fast, thumb-friendly navigation on mobile */}
          <div className="mt-7 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible lg:justify-start">
            {quickLinks.map((q) => (
              <a
                key={q.label}
                href="#categories"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3.5 py-2 text-xs font-semibold text-ink/70 transition hover:border-brand hover:text-brand"
              >
                <q.icon className="w-4 h-4 text-brand" />
                {q.label}
              </a>
            ))}
          </div>

          {/* Trust row */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3 lg:justify-start">
            {trust.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-2 text-sm font-medium text-ink/70"
              >
                <t.icon className="w-5 h-5 shrink-0 text-brand" />
                {t.label}
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="relative animate-rise [animation-delay:120ms]">
          <div className="relative mx-auto max-w-md">
            <div className="animate-floaty rounded-[2rem] border border-white bg-gradient-to-br from-white to-cloud p-6 shadow-[0_30px_80px_-20px_rgba(29,58,168,0.35)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-bold text-amber">
                  FACTORY SECOND
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-mint">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" /> In Stock
                </span>
              </div>

              <div className="mt-6 grid place-items-center rounded-2xl bg-brand/5 py-10 text-brand">
                <Fridge className="w-24 h-24" />
              </div>

              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-brand">
                <Shield className="w-4 h-4" /> Genuine · Brand Warranty
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">
                Whirlpool 265L Frost-Free Refrigerator
              </h3>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-3xl font-extrabold text-ink">₹18,990</span>
                <span className="text-base font-medium text-ink/40 line-through">₹31,500</span>
                <span className="rounded-md bg-mint/15 px-2 py-0.5 text-xs font-bold text-mint">
                  SAVE 40%
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-ink/55">
                EMI from <span className="font-bold text-ink">₹1,583/mo</span> · UPI & Cash accepted
              </p>
            </div>

            {/* Floating chips (desktop only) */}
            <div className="absolute -left-6 top-10 hidden rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="text-xs font-medium text-ink/50">Rated by buyers</p>
              <div className="mt-1 flex items-center gap-1 text-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4" />
                ))}
                <span className="ml-1 text-xs font-bold text-ink">4.8</span>
              </div>
            </div>

            <div className="absolute -right-4 bottom-8 hidden rounded-2xl border border-white bg-ink px-4 py-3 text-white shadow-xl sm:block">
              <p className="font-display text-2xl font-extrabold leading-none">5,000+</p>
              <p className="text-[11px] font-medium text-white/60">happy Raipur homes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
