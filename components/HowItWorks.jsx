const steps = [
  {
    n: "01",
    title: "Visit or Message Us",
    desc: "Drop by our Raipur showroom or send us a WhatsApp to see what's in stock today.",
  },
  {
    n: "02",
    title: "Inspect & Choose",
    desc: "See the appliance in person. We'll show you the minor cosmetic mark and prove it works perfectly.",
  },
  {
    n: "03",
    title: "Pay the Right Price",
    desc: "Lock in your factory-second discount with full brand warranty paperwork in hand.",
  },
  {
    n: "04",
    title: "Delivered & Installed",
    desc: "We deliver to your door and set it up — you start enjoying your savings the same week.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-cloud py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            What is a "Factory Second"?
          </h2>
          <p className="mt-4 text-ink/60">
            A factory second is a brand-new appliance with a small cosmetic
            imperfection — a scratch or dent that happened in transit or packing.
            The machine is fully functional and warrantied. You just pay less.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="rounded-3xl border border-ink/8 bg-white p-7 transition hover:shadow-lg">
                <span className="font-display text-4xl font-extrabold text-brand/15">
                  {s.n}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-brand/30 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
