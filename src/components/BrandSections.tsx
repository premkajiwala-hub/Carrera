/* eslint-disable @next/next/no-img-element */

function Stat({ n, unit, label }: { n: string; unit?: string; label: string }) {
  return (
    <div className="reveal">
      <div className="stat-num">
        {n}
        {unit && <span className="ml-1 text-2xl align-top text-[var(--accent)]">{unit}</span>}
      </div>
      <div className="eyebrow mt-3">{label}</div>
    </div>
  );
}

const SPECS: [string, string][] = [
  ["Engine", "3.0 L twin-turbo flat-six"],
  ["Power", "394 PS"],
  ["Torque", "450 Nm"],
  ["0–100 km/h", "4.1 s"],
  ["Top speed", "294 km/h"],
  ["Transmission", "8-speed PDK"],
  ["Layout", "Rear-engine · RWD"],
  ["Aspiration", "Twin-turbocharged"],
];

export default function BrandSections() {
  return (
    <>
      {/* MANIFESTO */}
      <section className="relative z-10 bg-[var(--bg)] py-40 md:py-56">
        <div className="wrap text-center">
          <span className="kicker reveal">The idea</span>
          <h2 className="display clamp-xl reveal mx-auto mt-6 max-w-5xl">
            The engine sits behind you.
            <br />
            So does everything <span className="text-[var(--accent)]">ordinary</span>.
          </h2>
        </div>
      </section>

      {/* ORIGIN — split */}
      <section className="relative z-10 border-t border-[var(--line)] bg-[var(--bg-2)] py-28 md:py-36">
        <div className="wrap grid items-center gap-14 md:grid-cols-2">
          <div className="reveal">
            <span className="kicker">Origin</span>
            <h3 className="display clamp-lg mt-5">Six decades, one silhouette.</h3>
            <p className="mt-6 text-[var(--muted)] text-lg leading-relaxed">
              The formula never blinked: a flat-six hung out back, a roofline you could draw
              from memory, and steering that tells you everything. Each generation refines it
              rather than replaces it.
            </p>
            <p className="mt-4 text-[var(--muted)] text-lg leading-relaxed">
              This is that idea, studied surface by surface.
            </p>
          </div>
          <div className="reveal relative">
            <img src="img/g_side.webp" alt="911 Carrera profile" className="img-blend w-full rounded-xl" />
          </div>
        </div>
      </section>

      {/* CRAFT 1 — engine (image right) */}
      <section id="engine" className="relative z-10 bg-[var(--bg)] py-28 md:py-36">
        <div className="wrap grid items-center gap-14 md:grid-cols-2">
          <div className="reveal order-2 md:order-1 relative">
            <img src="img/g_engine.webp" alt="Flat-six engine bay" className="img-blend w-full rounded-xl" />
          </div>
          <div className="reveal order-1 md:order-2">
            <span className="kicker">Craft — Powertrain</span>
            <h3 className="display clamp-lg mt-5">A flat-six that revs to feel.</h3>
            <p className="mt-6 text-[var(--muted)] text-lg leading-relaxed">
              Two turbos wake 394 PS and 450 Nm without smothering the boxer&apos;s voice.
              Lift the decklid and the hardware is the design — no covers, no apology.
            </p>
          </div>
        </div>
      </section>

      {/* CRAFT 2 — chassis (image left) */}
      <section id="chassis" className="relative z-10 border-t border-[var(--line)] bg-[var(--bg-2)] py-28 md:py-36">
        <div className="wrap grid items-center gap-14 md:grid-cols-2">
          <div className="reveal">
            <span className="kicker">Craft — Chassis</span>
            <h3 className="display clamp-lg mt-5">Air, wheels, brakes — in balance.</h3>
            <p className="mt-6 text-[var(--muted)] text-lg leading-relaxed">
              Aerodynamics that manage lift, forged wheels that plant the stance, and brakes
              that shed speed as calmly as the engine builds it. Composure is the point.
            </p>
          </div>
          <div className="reveal relative">
            <img src="img/g_wheel.webp" alt="Wheel and brake caliper" className="img-blend w-full rounded-xl" />
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="relative z-10 bg-[var(--bg)] py-24 md:py-32">
        <div className="wrap grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4">
          <Stat n="394" unit="PS" label="Power" />
          <Stat n="450" unit="Nm" label="Torque" />
          <Stat n="4.1" unit="s" label="0–100 km/h" />
          <Stat n="294" unit="km/h" label="Top speed" />
        </div>
      </section>

      {/* SPECS */}
      <section id="specs" className="relative z-10 border-t border-[var(--line)] bg-[var(--bg-2)] py-28 md:py-36">
        <div className="wrap grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal">
            <span className="kicker">Specifications</span>
            <h3 className="display clamp-lg mt-5">The numbers behind the shape.</h3>
            <p className="mt-6 max-w-sm text-[var(--muted)] leading-relaxed">
              Reference figures for the 911 Carrera, presented for study.
            </p>
          </div>
          <div className="reveal">
            {SPECS.map(([k, v]) => (
              <div className="spec-row" key={k}>
                <span className="k">{k}</span>
                <span className="v">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VOICES */}
      <section className="relative z-10 bg-[var(--bg)] py-28 md:py-36">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {[
            ["“It reads the road back to you.”", "Track day notes"],
            ["“Fast in a way that feels unhurried.”", "Coastal drive"],
            ["“Every surface looks inevitable.”", "Design study"],
          ].map(([q, a]) => (
            <blockquote key={a} className="reveal border-l-2 border-[var(--accent)] pl-6">
              <p className="display text-2xl leading-snug">{q}</p>
              <footer className="eyebrow mt-4">{a}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="relative z-10 border-t border-[var(--line)] bg-[var(--bg-2)] py-28 md:py-36">
        <div className="wrap">
          <span className="kicker reveal">Gallery</span>
          <h3 className="display clamp-lg reveal mt-5 mb-12">Studied from every angle.</h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
            <img src="img/g_exterior.webp" alt="Exterior" className="reveal col-span-2 row-span-2 h-full w-full rounded-xl object-cover" />
            <img src="img/g_interior.webp" alt="Interior" className="reveal h-full w-full rounded-xl object-cover" />
            <img src="img/g_perf.webp" alt="Performance" className="reveal h-full w-full rounded-xl object-cover" />
            <img src="img/poster.webp" alt="Front" className="reveal h-full w-full rounded-xl object-cover" />
            <img src="img/g_aero.webp" alt="Aero detail" className="reveal h-full w-full rounded-xl object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="relative z-10 overflow-hidden bg-[var(--bg)] py-40 md:py-56">
        <div className="glow" style={{ width: 700, height: 700, left: "50%", top: "50%", transform: "translate(-50%,-50%)", background: "rgba(43,155,224,0.18)" }} />
        <div className="wrap relative text-center">
          <h2 className="display clamp-xl reveal mx-auto max-w-4xl">Engineered to move you.</h2>
          <p className="reveal mx-auto mt-6 max-w-lg text-[var(--muted)] text-lg">
            A concept showcase — built to celebrate a shape that never needed reinventing.
          </p>
          <div className="reveal mt-10 flex justify-center gap-4">
            <a href="#top" className="btn btn-primary">Back to top</a>
            <a href="#specs" className="btn btn-ghost">View specs</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--bg-2)] pt-16 pb-10">
        <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="display text-xl">911<span className="text-[var(--accent)]">·</span>Carrera</div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted-2)]">
              An unofficial, fan-made concept showcase created for educational and design study.
              Not affiliated with, endorsed by, or sponsored by Porsche.
            </p>
          </div>
          {[
            ["Model", ["Exterior", "Engine", "Chassis", "Interior"]],
            ["Explore", ["Specs", "Transmission", "Gallery", "Performance"]],
            ["More", ["Concept notes", "Design study", "Credits", "Back to top"]],
          ].map(([title, items]) => (
            <div key={title as string}>
              <div className="eyebrow mb-4">{title as string}</div>
              <ul className="space-y-2 text-sm text-[var(--muted)]">
                {(items as string[]).map((it) => (
                  <li key={it}><a href="#top" className="transition-colors hover:text-white">{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="wrap mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted-2)] md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} · Concept showcase. All marks belong to their respective owners.</span>
          <span>Made as a scroll-driven design study.</span>
        </div>
      </footer>
    </>
  );
}
