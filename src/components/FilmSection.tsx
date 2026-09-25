"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrameSequence } from "./useFrameSequence";

gsap.registerPlugin(ScrollTrigger);

type Cap = {
  in: number; a: number; b: number; out: number;
  box: CSSProperties;    // outer positioning
  num?: string;
  title: string;
  sub?: string;
  big?: boolean;
};

const centered: CSSProperties = {
  left: 0, right: 0, top: "50%", transform: "translateY(-50%)",
  alignItems: "center", textAlign: "center", padding: "0 6vw",
};
const bl: CSSProperties = { left: "6vw", bottom: "15vh", maxWidth: "34rem", alignItems: "flex-start", textAlign: "left" };
const br: CSSProperties = { right: "6vw", bottom: "15vh", maxWidth: "30rem", alignItems: "flex-end", textAlign: "right" };

const CAPS: Cap[] = [
  { in: -0.06, a: -0.02, b: 0.11, out: 0.15, box: centered, title: "911 CARRERA", sub: "Scroll to move around it.", big: true },
  { in: 0.175, a: 0.20, b: 0.30, out: 0.325, box: bl, num: "01", title: "Aerodynamics", sub: "Sculpted by air. Every surface earns its place in the wind." },
  { in: 0.345, a: 0.37, b: 0.49, out: 0.515, box: bl, num: "02", title: "Flat-six, out back", sub: "3.0-litre twin-turbo · 394 PS · 450 Nm. The rear-engine icon." },
  { in: 0.505, a: 0.523, b: 0.55, out: 0.575, box: br, num: "03", title: "Wheels & brakes", sub: "Forged alloys, planted stance, red calipers." },
  { in: 0.635, a: 0.66, b: 0.78, out: 0.805, box: bl, num: "04", title: "The cockpit", sub: "Driver-first. Analogue soul, digital clarity." },
  { in: 0.83, a: 0.855, b: 0.965, out: 0.996, box: centered, num: "05", title: "0–100 in 4.1s", sub: "Top speed 294 km/h.", big: true },
];

function winOpacity(p: number, c: Cap) {
  if (p <= c.in || p >= c.out) return 0;
  let o = 1;
  if (p < c.a) o = (p - c.in) / (c.a - c.in);
  else if (p > c.b) o = (c.out - p) / (c.out - c.b);
  return Math.max(0, Math.min(1, o));
}

export default function FilmSection() {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hintRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pRef = useRef(0);
  const { ready, draw } = useFrameSequence("master");

  useEffect(() => {
    if (!ready) return;
    draw(canvasRef.current, 0);
    const onResize = () => draw(canvasRef.current, pRef.current);
    window.addEventListener("resize", onResize);

    const applyCaptions = (p: number) => {
      innerRefs.current.forEach((el, i) => {
        if (!el) return;
        const o = winOpacity(p, CAPS[i]);
        el.style.opacity = String(o);
        el.style.transform = `translateY(${(1 - o) * 16}px)`;
      });
      if (hintRef.current) hintRef.current.style.opacity = String(Math.max(0, 1 - p * 22));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    applyCaptions(0); // initialise before first scroll

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
        onUpdate: (self) => {
          const p = self.progress;
          pRef.current = p;
          draw(canvasRef.current, p);
          applyCaptions(p);
        },
      });
      return () => st.kill();
    }, root);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [ready, draw]);

  return (
    <section ref={root} style={{ height: "660vh" }} className="relative z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[var(--bg)]">
        <div className="glow" style={{ width: 520, height: 520, left: "-8%", top: "10%", background: "rgba(43,155,224,0.22)" }} />
        <div className="glow" style={{ width: 420, height: 420, right: "-6%", bottom: "6%", background: "rgba(92,196,255,0.14)" }} />

        <canvas ref={canvasRef} className="film-canvas relative z-10" />

        {/* cinematic vignette */}
        <div className="pointer-events-none absolute inset-0 z-20"
          style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(3,4,7,0.85) 100%)" }} />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-40"
          style={{ background: "linear-gradient(180deg, rgba(4,5,8,0.9), transparent)" }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-52"
          style={{ background: "linear-gradient(0deg, rgba(4,5,8,0.95), transparent)" }} />

        {/* captions */}
        {CAPS.map((c, i) => (
          <div
            key={i}
            className="flex flex-col"
            style={{ position: "absolute", zIndex: 30, display: "flex", flexDirection: "column", ...c.box }}
          >
            <div ref={(el) => { innerRefs.current[i] = el; }} style={{ opacity: 0, textAlign: c.box.textAlign }} className="flex flex-col">
              {c.num && <span className="kicker mb-3">{c.num} — Detail</span>}
              <h2 className={`display ${c.big ? "clamp-hero" : "clamp-lg"}`}>{c.title}</h2>
              {c.sub && <p className="mt-4 max-w-xl text-[var(--muted)] text-base md:text-lg leading-relaxed">{c.sub}</p>}
            </div>
          </div>
        ))}

        {/* scroll hint */}
        <div ref={hintRef} className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-center">
          <div className="mx-auto mb-2 h-9 w-[22px] rounded-full border border-[var(--line)] relative">
            <span className="absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 rounded-full bg-[var(--accent)] animate-pulse" />
          </div>
          <span className="eyebrow">Scroll</span>
        </div>

        {/* progress bar */}
        <div className="absolute bottom-0 left-0 z-30 h-[3px] w-full bg-white/5">
          <div ref={barRef} className="h-full w-full origin-left" style={{ transform: "scaleX(0)", background: "linear-gradient(90deg, var(--accent-deep), var(--accent))" }} />
        </div>

        {!ready && (
          <div className="absolute inset-0 z-40 grid place-items-center bg-[var(--bg)]">
            <div className="text-center">
              <div className="kicker mb-3">911 Carrera</div>
              <div className="text-[var(--muted)] text-sm">Loading film…</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
