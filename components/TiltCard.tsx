"use client";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/* Card that follows the cursor: it tilts in 3D toward the pointer, drifts a few px
   in the pointer's direction, bulges outward, and a light spotlight tracks the cursor.
   tilt = max rotation in degrees, move = max drift in px, scale = hover bulge. */
export default function TiltCard({
  children, className = "", href, tilt = 12, move = 10, external = false, scale = 1.035,
}: { children: React.ReactNode; className?: string; href?: string; tilt?: number; move?: number; external?: boolean; scale?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 170, damping: 17, mass: 0.4 };
  const rotateY = useSpring(px, spring);
  const rotateX = useSpring(py, spring);
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    px.set(nx * tilt * 2);
    py.set(-ny * tilt * 2);
    mx.set(nx * move * 2);
    my.set(ny * move * 2 - 6); // -6 = hover lift
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onLeave = () => { px.set(0); py.set(0); mx.set(0); my.set(0); };

  const common = {
    ref: ref as React.Ref<never>,
    onMouseMove: reduce ? undefined : onMove,
    onMouseLeave: reduce ? undefined : onLeave,
    whileHover: reduce ? undefined : { scale },
    transition: { type: "spring" as const, stiffness: 240, damping: 20 },
    style: reduce ? undefined : { rotateX, rotateY, x, y, transformStyle: "preserve-3d" as const },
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