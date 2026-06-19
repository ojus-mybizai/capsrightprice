import { site, waLink } from "@/lib/site";
import { ArrowRight, Star, Fridge, Shield, Tag, WhatsApp } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute top-40 -left-24 h-96 w-96 rounded-full bg-mint/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--color-ink) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        {/* Copy */}
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
            <Star className="w-3.5 h-3.5" />
            Authorised {site.brand}
          </span>

          <h1 className="mt-6 font-display text-[2.7rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Genuine Whirlpool.
            <br />
            <span className="text-gradient">Unreal Prices.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
            {site.name} is {site.city}'s trusted{" "}
            <span className="font-semibold text-ink">Factory Second outlet</span> — the
            same trusted Whirlpool appliances you love, with tiny cosmetic marks and
            big savings. {site.tagline}.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(
                "Hi CAPS Right Price 👋 I'd like to enquire about your Whirlpool factory-second appliances. Please share stock and prices."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-mint px-7 py-4 text-base font-semibold text-white shadow-lg shadow-mint/30 transition hover:brightness-105 sm:py-3.5 sm:text-sm"
            >
              <WhatsApp className="w-5 h-5" /> Enquire on WhatsApp
            </a>
            <a
              href="#deals"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-7 py-4 text-base font-semibold text-ink transition hover:border-brand hover:text-brand sm:py-3.5 sm:text-sm"
            >
              Explore Today's Deals
              <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
            </a>
          </div>

          {/* Trust row */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {[
              { icon: <Tag className="w-5 h-5" />, label: "Up to 50% off MRP" },
              { icon: <Shield className="w-5 h-5" />, label: "Brand Warranty" },
              { icon: <Star className="w-5 h-5" />, label: "100% Genuine" },
            ].map((t) => (
              <div key={t.label} className="flex items-center gap-2 text-sm font-medium text-ink/70">
                <span className="text-brand">{t.icon}</span>
                {t.label}
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="relative animate-rise [animation-delay:120ms]">
          <div className="relative mx-auto max-w-md">
            <div className="animate-floaty rounded-[2rem] border border-white bg-gradient-to-br from-white to-cloud p-8 shadow-[0_30px_80px_-20px_rgba(10,75,212,0.35)]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-bold text-amber">
                  FACTORY SECOND
                </span>
                <span className="text-xs font-semibold text-mint">In Stock</span>
              </div>

              <div className="mt-6 grid place-items-center rounded-2xl bg-brand/5 py-10 text-brand">
                <Fridge className="w-24 h-24" />
              </div>

              <h3 className="mt-6 font-display text-lg font-bold text-ink">
                Whirlpool 265L Frost-Free Refrigerator
              </h3>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-ink">₹18,990</span>
                <span className="text-base font-medium text-ink/40 line-through">₹31,500</span>
                <span className="rounded-md bg-mint/15 px-2 py-0.5 text-xs font-bold text-mint">
                  SAVE 40%
                </span>
              </div>
            </div>

            {/* Floating chips */}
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
              <p className="text-2xl font-display font-extrabold leading-none">5,000+</p>
              <p className="text-[11px] font-medium text-white/60">happy homes served</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
