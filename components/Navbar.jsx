"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Phone, ArrowRight } from "./icons";

const links = [
  { label: "Categories", href: "#categories" },
  { label: "Why Us", href: "#why" },
  { label: "Deals", href: "#deals" },
  { label: "How It Works", href: "#how" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(11,18,32,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white font-display font-extrabold text-lg shadow-lg shadow-brand/30">
            C
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-extrabold tracking-tight text-ink">
              CAPS <span className="text-brand">Right Price</span>
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink/50">
              {site.city} · Whirlpool Outlet
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink/70 transition hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneHref}`}
            className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:flex"
          >
            <Phone className="w-4 h-4" />
            Call Now
            <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-white/70 lg:hidden"
          >
            <span className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-ink/5 bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/5 py-3 text-sm font-medium text-ink/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${site.phoneHref}`}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-semibold text-white"
            >
              <Phone className="w-4 h-4" /> Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
