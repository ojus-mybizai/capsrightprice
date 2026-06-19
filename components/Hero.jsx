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
    <section
      id="top"
      className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28"
    >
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

      {/* Mobile: single centered column (Headline → Card → Actions).
          Desktop: two columns — copy left, card right. */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-x-14 lg:px-8">
        {/* 1 — Headline block */}
        <div className="animate-rise flex w-full flex-col items-center text-center lg:col-start-1 lg:row-start-1 lg:items-start lg:text-left">
          <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3.5 py-1.5 text-center text-[10px] font-semibold uppercase leading-tight tracking-wide text-brand sm:px-4 sm:text-xs">
            <Shield className="h-4 w-4 shrink-0" />
            <span>Authorised Whirlpool · Factory Second Outlet</span>
          </span>

          <h1 className="mt-5 font-display text-[1.95rem] font-extrabold leading-[1.05] tracking-tight text-ink min-[380px]:text-[2.2rem] sm:text-5xl lg:text-6xl">
            CAPS <span className="text-gradient">Right Price</span>
          </h1>
          <p className="mt-2.5 font-display text-lg font-bold text-ink/80 sm:text-2xl">
            Asli Whirlpool. <span className="text-amber">Sahi Daam.</span>
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/65 sm:text-lg">
            {site.city}'s trusted{" "}
            <span className="font-semibold text-ink">authorised Factory Second outlet</span>{" "}
            for Whirlpool. 100% genuine appliances with only minor cosmetic marks —
            full brand warranty, and savings up to 50% off MRP.
          </p>
        </div>

        {/* 2 — Product card (sits in the middle on mobile, right column on desktop) */}
        <div className="relative w-full max-w-sm animate-rise [animation-delay:120ms] sm:max-w-md lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
          <div className="animate-floaty rounded-[1.75rem] border border-white bg-gradient-to-br from-white to-cloud p-5 shadow-[0_30px_80px_-20px_rgba(29,58,168,0.35)] sm:rounded-[2rem] sm:p-8">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-amber/10 px-3 py-1 text-[11px] font-bold text-amber sm:text-xs">
                FACTORY SECOND
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-mint sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" /> In Stock
              </span>
            </div>

            <div className="mt-5 grid place-items-center rounded-2xl bg-brand/5 py-8 text-brand sm:mt-6 sm:py-10">
              <Fridge className="h-20 w-20 sm:h-24 sm:w-24" />
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-brand sm:mt-5">
              <Shield className="h-4 w-4" /> Genuine · Brand Warranty
            </div>
            <h3 className="mt-1.5 font-display text-base font-bold text-ink sm:text-lg">
              Whirlpool 265L Frost-Free Refrigerator
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                ₹18,990
              </span>
              <span className="text-sm font-medium text-ink/40 line-through sm:text-base">
                ₹31,500
              </span>
              <span className="rounded-md bg-mint/15 px-2 py-0.5 text-xs font-bold text-mint">
                SAVE 40%
              </span>
            </div>
            <p className="mt-1.5 text-xs font-medium text-ink/55">
              EMI from <span className="font-bold text-ink">₹1,583/mo</span> · UPI & Cash
            </p>
          </div>

          {/* Floating chips (desktop only) */}
          <div className="absolute -left-6 top-10 hidden rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-xl backdrop-blur lg:block">
            <p className="text-xs font-medium text-ink/50">Rated by buyers</p>
            <div className="mt-1 flex items-center gap-1 text-amber">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" />
              ))}
              <span className="ml-1 text-xs font-bold text-ink">4.8</span>
            </div>
          </div>

          <div className="absolute -right-4 bottom-8 hidden rounded-2xl border border-white bg-ink px-4 py-3 text-white shadow-xl lg:block">
            <p className="font-display text-2xl font-extrabold leading-none">5,000+</p>
            <p className="text-[11px] font-medium text-white/60">happy Raipur homes</p>
          </div>
        </div>

        {/* 3 — Actions block */}
        <div className="flex w-full flex-col items-center lg:col-start-1 lg:row-start-2 lg:items-start">
          {/* CTAs */}
          <div className="flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:max-w-none lg:justify-start">
            <a
              href={waLink(
                enquiry("Whirlpool factory-second appliances (saw your website)")
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-mint px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-mint/30 transition active:scale-[0.98] hover:brightness-105 sm:text-sm"
            >
              <WhatsApp className="h-5 w-5" /> Enquire on WhatsApp
            </a>
            <a
              href="#deals"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-7 py-3.5 text-base font-semibold text-ink transition active:scale-[0.98] hover:border-brand hover:text-brand sm:text-sm"
            >
              See Today's Deals
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>

          {/* Quick category chips — centered, wrap on mobile */}
          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {quickLinks.map((q) => (
              <a
                key={q.label}
                href="#categories"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-semibold text-ink/70 transition hover:border-brand hover:text-brand"
              >
                <q.icon className="h-4 w-4 text-brand" />
                {q.label}
              </a>
            ))}
          </div>

          {/* Trust row — centered, wraps cleanly */}
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2.5 lg:justify-start">
            {trust.map((t) => (
              <div
                key={t.label}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-ink/70 sm:text-sm"
              >
                <t.icon className="h-5 w-5 shrink-0 text-brand" />
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
