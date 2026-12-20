"use client";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/* Card that follows the cursor: a light spotlight tracks the pointer, the card
   tilts in 3D, bulges outward and floats above the page while hovered. */
export default function TiltCard({
  children, className = "", href, tilt = 10, external = false,
}: { children: React.ReactNode; className?: string; href?: string; tilt?: number; external?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 170, damping: 17, mass: 0.4 });
  const rotateX = useSpring(py, { stiffness: 170, damping: 17, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set((x - 0.5) * tilt);
    py.set(-(y - 0.5) * tilt);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onLeave = () => { px.set(0); py.set(0); };

  const common = {
    ref: ref as React.Ref<never>,
    onMouseMove: reduce ? undefined : onMove,
    onMouseLeave: reduce ? undefined : onLeave,
    whileHover: reduce ? undefined : { scale: 1.035, y: -6 },
    transition: { type: "spring" as const, stiffness: 240, damping: 20 },
    style: reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" as const },
    className: `group relative overflow-hidden transition-[box-shadow,border-color] duration-300 hover:border-fg/40 hover:shadow-[0_28px_50px_-18px_rgba(0,0,0,0.45)] ${className}`,
  };
  const glow = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background: "radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.35), transparent 70%)" }}
    />
  );

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      {href ? (
        <motion.a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...common}>
          <span className="relative block">{children}</span>{glow}
        </motion.a>
      ) : (
        <motion.div {...common}>
          <div className="relative">{children}</div>{glow}
        </motion.div>
      )}
    </div>
  );
}
