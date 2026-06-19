import { site, waLink, enquiry } from "@/lib/site";
import { Phone, WhatsApp } from "./icons";

// Sticky bottom action bar — shown only on mobile, where it's the fastest
// way for a local shopper to reach the store.
export default function MobileCTABar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-white/95 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] sm:hidden">
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <a
          href={`tel:${site.phoneHref}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand/25 bg-brand/5 py-3 text-sm font-bold text-brand active:scale-[0.98]"
        >
          <Phone className="w-4 h-4" /> Call Now
        </a>
        <a
          href={waLink(enquiry("Whirlpool factory-second appliances"))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-mint py-3 text-sm font-bold text-white shadow-md shadow-mint/30 active:scale-[0.98]"
        >
          <WhatsApp className="w-4 h-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
