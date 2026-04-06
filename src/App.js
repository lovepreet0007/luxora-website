import { SpeedInsights } from '@vercel/speed-insights/react';

export default function LuxoraWebsite() {
  const packages = [
    {
      name: "Exterior Detail",
      price: "$79",
      note: "Sedan",
      desc: "Foam wash, wheels & tires cleaned, tire shine, streak-free hand dry, exterior glass cleaned.",
      accent: "from-white/20 via-white/10 to-transparent",
      glow: "shadow-white/10",
    },
    {
      name: "Interior Detail",
      price: "$89",
      note: "Sedan",
      desc: "Full vacuum, dashboard & console cleaned, interior wipe-down, interior glass cleaned.",
      accent: "from-white/20 via-white/10 to-transparent",
      glow: "shadow-white/10",
    },
    {
      name: "Signature Detail",
      price: "$149",
      note: "Most Popular",
      desc: "Complete interior + exterior refresh with deep vacuum, foam wash, trims, windows, and full wipe-down.",
      featured: true,
      accent: "from-white/35 via-white/15 to-transparent",
      glow: "shadow-white/20",
    },
    {
      name: "Elite Detail",
      price: "$279",
      note: "Deep Clean",
      desc: "Seat & carpet shampoo, stain treatment, steam cleaning, odor removal, premium restoration and finish.",
      accent: "from-white/20 via-white/10 to-transparent",
      glow: "shadow-white/10",
    },
  ];

  const addOns = [
    "Pet Hair Removal · $40–$60",
    "Seat / Carpet Shampoo · $60–$90",
    "Steam Cleaning · $50–$80",
    "Engine Bay Detail · $50–$80",
    "Odor Removal · $50–$80",
  ];

  const floatingButtons = [
    {
      label: "Call Now",
      href: "tel:+15062629226",
      primary: true,
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/15062629226",
      primary: false,
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        src="https://cdn.coverr.co/videos/coverr-car-wash-9716/1080p.mp4"
      />

      <div className="absolute inset-0 bg-black/75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.25),rgba(0,0,0,0.92))]" />

      <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
        {floatingButtons.map((button) => (
          <a
            key={button.label}
            href={button.href}
            className={`group relative overflow-hidden rounded-full px-5 py-3 text-sm font-semibold shadow-2xl backdrop-blur-xl transition duration-300 hover:scale-105 ${
              button.primary
                ? "bg-white text-black"
                : "border border-white/25 bg-white/10 text-white"
            }`}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
            <span className="relative z-10">{button.label}</span>
          </a>
        ))}
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-8 md:px-10 lg:px-12">
        <header className="rounded-[2rem] border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-xl md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-3xl font-semibold tracking-[0.35em] md:text-4xl">LUXORA</div>
              <div className="mt-2 text-sm text-white/65 md:text-base">Your Car. Our Passion.</div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#pricing" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/10">
                View Packages
              </a>
              <a href="#contact" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90">
                Reserve Your Spot
              </a>
            </div>
          </div>
        </header>

        <section className="flex min-h-[78vh] items-center justify-center py-14 text-center md:py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/70 backdrop-blur-xl">
              Premium Mobile Detailing · Fredericton & Nearby
            </div>
            <h1 className="mt-8 text-5xl font-semibold leading-[0.95] md:text-7xl lg:text-8xl">
              Luxury Detailing.
              <br />
              <span className="text-white">Refined to Impress.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
              A premium interior and exterior detailing experience designed to elevate your vehicle’s presence with precision, care, and a finish that stands out.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="#pricing" className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-white/90">
                Explore Packages
              </a>
              <a href="https://wa.me/15062629226" className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-white/40 hover:bg-white/10">
                Start on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-8 md:py-14">
          <div className="mb-8 text-center">
            <div className="text-sm uppercase tracking-[0.3em] text-white/45">Packages</div>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Clear pricing. Premium presentation.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`group relative overflow-hidden rounded-[2rem] border p-[1px] shadow-2xl transition duration-500 hover:-translate-y-3 ${pkg.glow} ${
                  pkg.featured ? "scale-[1.01]" : ""
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${pkg.accent} opacity-90`} />
                <div className="absolute -inset-[1px] rounded-[2rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.3),rgba(255,255,255,0.02),rgba(255,255,255,0.15))] opacity-40" />
                <div className="relative h-full rounded-[2rem] border border-white/10 bg-black/70 p-6 backdrop-blur-2xl">
                  {pkg.featured && (
                    <div className="absolute right-4 top-4 rotate-6 rounded-full border border-white/20 bg-white px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-black shadow-lg">
                      Most Popular
                    </div>
                  )}

                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-70" />
                  <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60" />

                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-xl font-semibold tracking-tight">{pkg.name}</div>
                        <div className="mt-3 flex items-end gap-2">
                          <div className="text-4xl font-semibold tracking-tight">{pkg.price}</div>
                          <div className="pb-1 text-xs uppercase tracking-[0.22em] text-white/45">starting</div>
                        </div>
                      </div>
                      {!pkg.featured && (
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/65">
                          {pkg.note}
                        </span>
                      )}
                    </div>

                    <p className="mt-5 text-sm leading-6 text-white/72">{pkg.desc}</p>

                    <div className="mt-6 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4">
                      <div className="text-[11px] uppercase tracking-[0.24em] text-white/40">Ideal For</div>
                      <div className="mt-2 text-sm text-white/80">
                        {pkg.name === "Exterior Detail" && "Quick premium exterior refresh and glossy presentation."}
                        {pkg.name === "Interior Detail" && "Freshening up your cabin with a clean refined finish."}
                        {pkg.name === "Signature Detail" && "Clients wanting the best value full interior and exterior transformation."}
                        {pkg.name === "Elite Detail" && "Vehicles needing stain treatment, shampoo, steam, and deeper restoration."}
                      </div>
                    </div>

                    <a href="#contact" className={`mt-7 inline-flex w-fit rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      pkg.featured
                        ? "bg-white text-black hover:bg-white/90"
                        : "border border-white/15 text-white hover:border-white/35 hover:bg-white/10"
                    }`}>
                      Select Package
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 py-10 md:grid-cols-[1.1fr_0.9fr] md:py-14">
          <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-xl md:p-10">
            <div className="text-sm uppercase tracking-[0.3em] text-white/45">What’s Included</div>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Designed for different levels of care.</h2>
            <div className="mt-8 space-y-5">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="text-lg font-semibold">Exterior Detail</div>
                <p className="mt-2 text-sm leading-6 text-white/72">Foam wash, wheels and tires cleaned, tire shine, streak-free hand dry, and exterior glass cleaned.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="text-lg font-semibold">Interior Detail</div>
                <p className="mt-2 text-sm leading-6 text-white/72">Full vacuum, dashboard and console cleaned, interior wipe-down, and interior glass cleaned.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="text-lg font-semibold">Signature Detail</div>
                <p className="mt-2 text-sm leading-6 text-white/72">Complete interior and exterior refresh with deep vacuum, foam wash, trims, windows, and a more refined finish.</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="text-lg font-semibold">Elite Detail</div>
                <p className="mt-2 text-sm leading-6 text-white/72">Advanced deep clean with shampoo, stain treatment, steam cleaning, odor removal, and premium restoration.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-xl md:p-10">
            <div className="text-sm uppercase tracking-[0.3em] text-white/45">Add-Ons</div>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Enhance the finish.</h2>
            <div className="mt-8 grid gap-3">
              {addOns.map((item) => (
                <div key={item} className="rounded-[1.25rem] border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/80 backdrop-blur-xl transition hover:border-white/25 hover:bg-white/10">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-10 md:py-16">
          <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 text-center backdrop-blur-xl md:p-12">
            <div className="text-sm uppercase tracking-[0.3em] text-white/45">Contact</div>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Ready to elevate your vehicle?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/72 md:text-lg">
              Share your vehicle type, location, and what level of care you’re looking for. We’ll guide you to the right package.
            </p>
            <div className="mt-8 text-2xl font-semibold">+1 506 262 9226</div>
            <div className="mt-2 text-white/60">Fredericton & Nearby</div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="tel:+15062629226" className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-white/90">
                Call Now
              </a>
              <a href="https://wa.me/15062629226" className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-white/40 hover:bg-white/10">
                WhatsApp Booking
              </a>
            </div>
          </div>
        </section>
      </main>
      <SpeedInsights />
    </div>
  );
}