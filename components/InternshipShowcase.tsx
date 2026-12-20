"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { Project } from "@/lib/mdx";

/* Scroll-driven 3D stack of internship projects. The pinned section stays on
   screen while you scroll; each card flies forward past the camera and the next
   one comes to the front. Every card links to its entry on /internship.
   Tune: VH_PER (scroll length per project), SPREAD (how far back cards fan out). */
const VH_PER = 90;
const SPREAD = { x: 9, y: 8, z: 170 };

function StackCard({ project, i, n, progress }: { project: Project; i: number; n: number; progress: MotionValue<number> }) {
  // d = distance from the front: 0 = front, >0 = waiting behind, <0 = already flown past
  const d = useTransform(progress, (v) => i - v * Math.max(n - 1, 1));
  const x = useTransform(d, (v) => (v >= 0 ? `${v * SPREAD.x}%` : `${v * 12}%`));
  const y = useTransform(d, (v) => (v >= 0 ? `${-v * SPREAD.y}%` : `${-v * 5}%`));
  const z = useTransform(d, (v) => (v >= 0 ? -v * SPREAD.z : -v * 420));
  const scale = useTransform(d, (v) => (v >= 0 ? 1 - v * 0.04 : 1 - v * 0.12));
  const opacity = useTransform(d, (v) => Math.max(0, Math.min(1, v >= 0 ? 1 - v * 0.26 : 1 + v * 1.7)));
  const zIndex = useTransform(d, (v) => (v < 0 ? 200 : 100 - Math.round(v * 10)));
  const pointerEvents = useTransform(opacity, (o) => (o > 0.2 ? "auto" : "none"));

  return (
    <motion.a
      href={`/internship#${project.slug}`}
      aria-label={`${project.title} — view internship project`}
      className="absolute block aspect-[2/1] overflow-hidden rounded-2xl border border-white/15 bg-neutral-900 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.75)]"
      style={{ width: "clamp(280px, 42vw, 600px)", x, y, z, scale, opacity, zIndex, pointerEvents, rotateX: 4, rotateY: -12 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" draggable={false} />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25" />
      <span className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-lg bg-black/75 px-3 py-1.5 text-center text-[10px] font-medium leading-snug text-white backdrop-blur sm:text-xs">
  Illustrative mockup with sample data
  <span className="block text-white/70">
    UI differs from the original · client project, actual interface not shown
  </span>
</span>
    </motion.a>
  );
}

export default function InternshipShowcase({ projects }: { projects: Project[] }) {
  const items = projects.filter((p) => p.image);
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.round(v * Math.max(n - 1, 0))));

  if (n === 0) return null;
  const cur = items[Math.min(active, n - 1)];

  return (
    <section ref={ref} id="internship" style={{ height: `${100 + n * VH_PER}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_60%_50%,rgba(255,255,255,0.07),transparent)]" />

        <h2 className="absolute left-6 top-24 z-[300] max-w-[52%] font-mono text-[10px] uppercase leading-snug tracking-[0.2em] text-muted sm:left-10 sm:max-w-none sm:text-xs sm:tracking-[0.3em]">
          Internship work · Arinova Studio
        </h2>
        <a
          href="#about"
          className="absolute right-6 top-24 z-[300] inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-2 text-xs font-semibold backdrop-blur sm:px-5 sm:py-2.5 sm:text-sm transition hover:border-fg sm:right-10"
        >
          Skip projects <span aria-hidden="true">⌄</span>
        </a>

        {/* the stack */}
        <div className="absolute inset-0 flex items-center justify-center pb-32 lg:pl-[10%]" style={{ perspective: "1600px" }}>
          <div className="relative" style={{ width: "clamp(280px, 42vw, 600px)", aspectRatio: "2 / 1", transformStyle: "preserve-3d" }}>
            {items.map((p, i) => (
              <StackCard key={p.slug} project={p} i={i} n={n} progress={progress} />
            ))}
          </div>
        </div>

        {/* active project info */}
        <div className="absolute bottom-12 left-6 z-[300] max-w-lg sm:left-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={cur.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-mono text-base tracking-widest text-muted">
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{cur.title}</h3>
              <p className="mt-2 text-base text-muted">{cur.stack.slice(0, 5).join(" • ")}</p>
              <a href={`/internship#${cur.slug}`} className="mt-4 inline-flex items-center gap-2 text-base font-semibold transition duration-200 hover:-translate-y-0.5">
                View project <span aria-hidden="true">↗</span>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* vertical progress */}
        <div className="pointer-events-none absolute bottom-36 right-6 z-[300] h-24 w-[3px] overflow-hidden rounded-full bg-fg/15 sm:right-10" aria-hidden="true">
          <motion.div className="h-full w-full origin-top rounded-full bg-fg" style={{ scaleY: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
}