import { waLink } from "@/lib/site";
import { WhatsApp } from "./icons";

export default function FloatingCTA() {
  return (
    <a
      href={waLink(
        "Hi CAPS Right Price 👋 I'd like to enquire about your Whirlpool factory-second appliances."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 hidden items-center gap-2.5 rounded-full bg-mint px-5 py-3.5 font-semibold text-white shadow-[0_12px_30px_-6px_rgba(22,163,74,0.65)] transition hover:scale-105 hover:brightness-105 sm:flex"
    >
      <WhatsApp className="w-5 h-5" />
      <span className="text-sm">Chat with us</span>
    </a>
  );
}
