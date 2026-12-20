"use client";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/* Skill card: on hover it bulges outward, the border lights up, a soft glow
   spreads around it and a gentle spotlight follows the cursor inside the card. */
export default function SkillCard({ title, items }: { title: string; items: string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 170, damping: 17, mass: 0.4 });
  const rotateX = useSpring(py, { stiffness: 170, damping: 17, mass: 0.4 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 170, damping: 17, mass: 0.4 });
  const y = useSpring(my, { stiffness: 170, damping: 17, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    px.set(nx * 24);
    py.set(-ny * 24);
    mx.set(nx * 20);
    my.set(ny * 20 - 4);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onLeave = () => { px.set(0); py.set(0); mx.set(0); my.set(0); };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={reduce ? undefined : onMove}
        onMouseLeave={reduce ? undefined : onLeave}
        whileHover={reduce ? undefined : { scale: 1.04 }}
        transition={{ type: "spring", stiffness: 240, damping: 20 }}
        style={reduce ? undefined : { rotateX, rotateY, x, y, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-[box-shadow,border-color] duration-300 [--spot:rgba(0,0,0,0.08)] dark:[--spot:rgba(255,255,255,0.2)] hover:border-[color-mix(in_srgb,var(--text)_70%,transparent)] hover:shadow-[0_0_36px_-6px_var(--spot),0_22px_36px_-16px_rgba(0,0,0,0.7)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--spot), transparent 70%)" }}
        />
        <div className="relative">
          <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
          <p className="mt-3 flex flex-wrap gap-2">
            {items.map((t) => (
              <span key={t} className="rounded border border-line bg-bg px-3 py-1 text-xs font-medium">{t}</span>
            ))}
          </p>
        </div>
      </motion.div>
    </div>
  );
}