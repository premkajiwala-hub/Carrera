"use client";

import { useEffect, useRef } from "react";

const LINKS = [
  ["Engine", "#engine"],
  ["Chassis", "#chassis"],
  ["Specs", "#specs"],
  ["Gallery", "#gallery"],
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const show = window.scrollY > window.innerHeight * 5.6;
      if (ref.current) {
        ref.current.style.opacity = show ? "1" : "0";
        ref.current.style.pointerEvents = show ? "auto" : "none";
        ref.current.style.transform = show ? "translateY(0)" : "translateY(-100%)";
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={ref}
      style={{ opacity: 0, transform: "translateY(-100%)", transition: "opacity .4s ease, transform .4s ease" }}
      className="fixed top-0 left-0 z-50 w-full border-b border-[var(--line)] backdrop-blur-xl"
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="display text-lg tracking-tight">
          911<span className="text-[var(--accent)]">·</span>Carrera
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-[var(--muted)] transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <a href="#cta" className="btn btn-primary !px-5 !py-2 text-sm">Configure</a>
      </div>
    </nav>
  );
}
