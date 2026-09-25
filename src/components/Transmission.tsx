"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// visual "ratio" heights for gears 1..8 (taller = lower gear)
const GEARS = [100, 88, 76, 66, 57, 49, 42, 36];

export default function Transmission() {
  const root = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLDivElement | null)[]>([]);
  const nums = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top 70%",
        end: "bottom 60%",
        scrub: 0.6,
        onUpdate: (self) => {
          const active = Math.min(7, Math.floor(self.progress * 8));
          bars.current.forEach((b, i) => {
            if (!b) return;
            const on = i <= active;
            b.style.background = on
              ? "linear-gradient(180deg, var(--accent), var(--accent-deep))"
              : "rgba(255,255,255,0.06)";
            b.style.boxShadow = i === active ? "0 0 26px rgba(92,196,255,0.65)" : "none";
          });
          nums.current.forEach((n, i) => {
            if (n) n.style.color = i <= active ? "#fff" : "var(--muted-2)";
          });
        },
      });
      return () => st.kill();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="transmission" ref={root} className="relative z-10 border-t border-[var(--line)] bg-[var(--bg)] py-28 md:py-40">
      <div className="wrap grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div className="reveal">
          <span className="kicker">07 — Transmission</span>
          <h2 className="display clamp-xl mt-5">
            8-speed<br />PDK.
          </h2>
          <p className="mt-6 max-w-md text-[var(--muted)] text-lg leading-relaxed">
            Porsche Doppelkupplung — two clutches, no interruption. One gear drives while the
            next stands ready, so shifts land in milliseconds and torque never lets go.
          </p>
          <div className="mt-8 flex gap-10">
            <div>
              <div className="stat-num !text-5xl">8</div>
              <div className="eyebrow mt-2">Ratios</div>
            </div>
            <div>
              <div className="stat-num !text-5xl">2</div>
              <div className="eyebrow mt-2">Clutches</div>
            </div>
            <div>
              <div className="stat-num !text-5xl">450</div>
              <div className="eyebrow mt-2">Nm held</div>
            </div>
          </div>
        </div>

        <div className="reveal">
          <div className="flex h-[320px] items-end justify-between gap-2 md:gap-3">
            {GEARS.map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center justify-end">
                <div
                  ref={(el) => { bars.current[i] = el; }}
                  className="w-full rounded-t-md transition-all duration-150"
                  style={{ height: `${h}%`, background: "rgba(255,255,255,0.06)" }}
                />
                <span
                  ref={(el) => { nums.current[i] = el; }}
                  className="display mt-3 text-sm"
                  style={{ color: "var(--muted-2)" }}
                >
                  {i + 1}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-xs text-[var(--muted-2)]">
            <span>Launch</span>
            <span>Cruise · 294 km/h</span>
          </div>
        </div>
      </div>
    </section>
  );
}
