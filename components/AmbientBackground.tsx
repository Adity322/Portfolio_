"use client";
import { useEffect, useRef } from "react";

export default function AmbientBackground() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = glow.current;
        if (!el) return;
        el.style.opacity = "1";
        el.style.transform = `translate(${x - 250}px, ${y - 250}px)`;
      });
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-orb ambient-orb-left hidden md:block" />
      <div className="ambient-orb ambient-orb-right hidden md:block" />
      <div className="ambient-rail left-[calc(50%-36rem)] hidden xl:block" />
      <div className="ambient-rail ambient-rail-b left-[calc(50%+36rem)] hidden xl:block" />
      <div ref={glow} className="ambient-cursor" />
    </div>
  );
}