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
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full bg-mint px-4 py-3.5 font-semibold text-white shadow-[0_12px_30px_-6px_rgba(22,163,74,0.65)] transition hover:scale-105 hover:brightness-105 sm:bottom-5 sm:right-5 sm:px-5"
    >
      <WhatsApp className="w-6 h-6 sm:w-5 sm:h-5" />
      <span className="hidden text-sm sm:inline">Chat with us</span>
    </a>
  );
}
