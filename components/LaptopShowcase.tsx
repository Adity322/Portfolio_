"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/lib/mdx";

/* Scroll-driven laptop: closed -> opens -> flips through projects.
   Tune: SECTION_VH (scroll length), OPEN_END (progress where lid is fully open). */
const SECTION_VH = 120; // extra scroll per project is added below
const OPEN_END = 0.22;

export default function LaptopShowcase({ projects }: { projects: Project[] }) {
  const items = projects.filter((p) => p.image);
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1); // -1 = intro (laptop closing/opening)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  // lid: -90deg = closed (lying on the base), ~6deg = open and leaning back slightly
  const lid = useTransform(p, [0, 0.04, OPEN_END], [-90, -90, 27]);
  const tiltX = useTransform(p, [0, OPEN_END], [-62, -26]); // negative = camera looks down from above
  const yaw = useTransform(p, [0, OPEN_END], [-35, 0]);
  const scale = useTransform(p, [0, OPEN_END], [0.78, 1]);
  // closed laptop hangs below the lid box, so lift it while closed and settle when open
  const lift = useTransform(p, [0, OPEN_END], ["-64%", "-14%"]);
  const screenOn = useTransform(p, [OPEN_END - 0.06, OPEN_END], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v < OPEN_END) return setActive(-1);
    const t = Math.min(0.999, (v - OPEN_END) / (1 - OPEN_END));
    setActive(Math.floor(t * n));
  });

  const cur = active >= 0 ? items[active] : null;

  return (
    <section ref={ref} id="work" style={{ height: `${SECTION_VH + n * 80}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_55%,rgba(255,255,255,0.06),transparent)] dark:bg-[radial-gradient(60%_50%_at_70%_55%,rgba(255,255,255,0.08),transparent)]" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-6 pt-16 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* left: copy */}
          <div className="relative z-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Selected work · in motion</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Products that ship, opened up.
            </h2>
            <div className="mt-4 min-h-[9rem] max-w-md sm:mt-6 sm:min-h-[11rem]">
              <AnimatePresence mode="wait">
                {cur ? (
                  <motion.div key={cur.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                    <p className="font-mono text-xs tracking-widest text-muted">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-display text-xl font-medium">{cur.title}</h3>
                    <p className="mt-2 line-clamp-3 text-muted sm:line-clamp-none">{cur.summary}</p>
                    <p className="mt-3 flex flex-wrap gap-2">
                      {cur.stack.slice(0, 5).map((s) => (
                        <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{s}</span>
                      ))}
                    </p>
                    <p className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold">
                      <a href={`/projects/${cur.slug}`} className="inline-flex items-center gap-2 rounded-full border border-fg/30 px-6 py-3 text-base transition hover:border-accent hover:text-accent">
                        View project <span aria-hidden="true">↗</span>
                      </a>
                      {cur.live && <a href={cur.live} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">Live site ↗</a>}
                    </p>
                  </motion.div>
                ) : (
                  <motion.p key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-lg text-muted">
                    Scroll to open the laptop and flip through real projects — full-stack platforms, real-time apps and AI tools.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* right: laptop */}
          <div className="relative flex h-[17rem] items-center justify-center sm:h-[30rem] lg:h-[34rem]" style={{ perspective: "1600px" }}>
            <motion.div
              className="relative"
              style={{
                ["--w" as string]: "clamp(280px, 46vw, 640px)",
                width: "var(--w)",
                height: "calc(var(--w) * 0.625)",
                transformStyle: "preserve-3d",
                rotateX: tiltX, rotateY: yaw, scale,
                y: lift,
              }}
            >
              {/* base (keyboard deck), hinged at the lid's bottom edge */}
              <div
                className="absolute left-0 w-full rounded-b-2xl rounded-t-sm border border-white/10 bg-gradient-to-b from-neutral-700 to-neutral-800 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]"
                style={{ top: "100%", height: "calc(var(--w) * 0.55)", transformOrigin: "top center", transform: "rotateX(90deg)", backfaceVisibility: "hidden" }}
              >
                <div className="mx-[6%] mt-[5%] h-[52%] rounded-md bg-neutral-900/80 [background-image:linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:6.6%_25%]" />
                <div className="mx-auto mt-[3%] h-[18%] w-[30%] rounded-md border border-white/10 bg-neutral-700/60" />
              </div>

              {/* lid */}
              <motion.div className="absolute inset-0" style={{ transformOrigin: "bottom center", rotateX: lid, transformStyle: "preserve-3d" }}>
                {/* screen side */}
                <div className="absolute inset-0 overflow-hidden rounded-t-2xl rounded-b-md border-[6px] border-neutral-800 bg-black" style={{ backfaceVisibility: "hidden" }}>
                  <motion.div className="relative h-full w-full" style={{ opacity: screenOn }}>
                    <AnimatePresence mode="popLayout">
                      {cur && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <motion.img
                          key={cur.slug}
                          src={cur.image}
                          alt={`${cur.title} screenshot`}
                          initial={{ opacity: 0, y: 24, scale: 1.02 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -24 }}
                          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                          className="absolute inset-0 h-full w-full object-contain"
                        />
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
                {/* outer lid side */}
                <div
                  className="absolute inset-0 grid place-items-center rounded-t-2xl rounded-b-md border border-white/10 bg-gradient-to-br from-neutral-700 via-neutral-800 to-neutral-900"
                  style={{ transform: "rotateX(180deg) translateZ(2px)", backfaceVisibility: "hidden" }}
                >
                  <span className="font-display text-3xl font-bold tracking-tight text-white/25 sm:text-5xl">AK</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* scroll progress line (top edge of the screen) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 mx-auto max-w-6xl px-6" aria-hidden="true">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-fg/15">
            <motion.div className="h-full w-full origin-left rounded-full bg-fg" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>

        {/* progress dots */}
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2" aria-hidden="true">
          {items.map((it, i) => (
            <span key={it.slug} className={`h-2 rounded-full bg-fg transition-all duration-300 ${i === active ? "w-8 opacity-90" : "w-2 opacity-25"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}