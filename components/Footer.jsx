import { site } from "@/lib/site";
import { Phone, MapPin, Clock } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white font-display font-extrabold text-lg">
                C
              </span>
              <span className="font-display text-lg font-extrabold text-ink">
                CAPS <span className="text-brand">Right Price</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/55">
              {site.city}'s trusted Whirlpool Factory Second outlet. Genuine
              appliances, brand warranty, unbeatable prices. {site.tagline}.
            </p>
            <div className="mt-5 flex gap-3">
              <Social href={site.facebook} label="Facebook">f</Social>
              <Social href={site.instagram} label="Instagram">
                <span className="text-[15px]">◎</span>
              </Social>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/60">
              {[
                ["Categories", "#categories"],
                ["Why Us", "#why"],
                ["Today's Deals", "#deals"],
                ["How It Works", "#how"],
                ["Visit Store", "#visit"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="transition hover:text-brand">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ink/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 w-4 h-4 text-brand" /> {site.address}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-brand">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand" /> {site.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/5 pt-6 text-xs text-ink/45 sm:flex-row">
          <p>© {new Date().getFullYear()} CAPS Right Price, Raipur. All rights reserved.</p>
          <p>
            Whirlpool is a trademark of its owner. Factory-second products carry
            cosmetic marks only.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 font-display font-bold text-ink/70 transition hover:border-brand hover:bg-brand hover:text-white"
    >
      {children}
    </a>
  );
}
