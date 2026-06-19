const items = [
  "Whirlpool Refrigerators",
  "Washing Machines",
  "Air Conditioners",
  "Microwave Ovens",
  "Dishwashers",
  "Smart TVs",
  "Brand Warranty",
  "Factory Second Prices",
];

export default function Marquee() {
  return (
    <div className="border-y border-ink/5 bg-ink py-4">
      <div className="relative flex overflow-hidden">
        <div className="marquee flex shrink-0 items-center gap-10 whitespace-nowrap pr-10">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-10 text-sm font-semibold uppercase tracking-wider text-white/60">
              {item}
              <span className="text-amber">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
