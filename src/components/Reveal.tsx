"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Batches every .reveal element into a fade+rise on scroll. Mount once. */
export default function Reveal() {
  useEffect(() => {
    const els = gsap.utils.toArray<HTMLElement>(".reveal");
    const trigs = els.map((el) =>
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none none" },
        }
      )
    );
    ScrollTrigger.refresh();
    return () => trigs.forEach((t) => t.scrollTrigger?.kill());
  }, []);

  return null;
}
