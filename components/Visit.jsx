import { site, waLink } from "@/lib/site";
import { Phone, MapPin, Clock, WhatsApp, ArrowRight, Truck, Wallet } from "./icons";

const perks = [
  { icon: Truck, label: "Free Raipur Delivery" },
  { icon: Wallet, label: "Easy EMI · UPI · Cash" },
];

export default function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
      <div className="overflow-hidden rounded-[1.75rem] bg-brand text-white shadow-[0_40px_80px_-30px_rgba(10,75,212,0.6)] sm:rounded-[2.5rem]">
        <div className="grid lg:grid-cols-2">
          {/* Left: CTA */}
          <div className="relative p-7 sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-soft">
              Visit the Store
            </span>
            <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
              Aaiye, dekhiye, le jaiye
            </h2>
            <p className="mt-4 max-w-md text-white/75">
              Walk in today, inspect any appliance in person, and take home a deal
              worth bragging about. Our team is ready to help you find the perfect fit.
            </p>

            {/* India-focused perks */}
            <div className="mt-6 flex flex-wrap gap-2">
              {perks.map((p) => (
                <span
                  key={p.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <p.icon className="w-4 h-4 text-amber-soft" /> {p.label}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-5">
              <ContactRow icon={<MapPin className="w-5 h-5" />} label="Address" value={site.address} />
              <ContactRow icon={<Phone className="w-5 h-5" />} label="Call" value={site.phoneDisplay} />
              <ContactRow icon={<Clock className="w-5 h-5" />} label="Open" value={site.hours} />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <a
                href={waLink(
                  "Hi CAPS Right Price 👋 I'd like to know what's in stock and the best prices. Please help me."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand transition hover:bg-cloud"
              >
                <WhatsApp className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <a
                href={`https://www.google.com/maps/search/${site.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Get Directions
                <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right: Map */}
          <div className="relative min-h-[240px] bg-brand-dark sm:min-h-[320px] lg:min-h-full">
            <iframe
              title="CAPS Right Price location"
              src={`https://maps.google.com/maps?q=${site.mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 h-full w-full"
              style={{ border: 0, filter: "grayscale(0.2) contrast(1.05)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-amber-soft">
        {icon}
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">
          {label}
        </span>
        <span className="block text-[15px] font-medium text-white">{value}</span>
      </span>
    </div>
  );
}
