"use client";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { Project } from "@/lib/mdx";

const covers = [
  "from-indigo-500/30 via-slate-900 to-slate-950",
  "from-emerald-500/25 via-slate-900 to-slate-950",
  "from-amber-500/25 via-slate-900 to-slate-950",
  "from-sky-500/30 via-slate-900 to-slate-950",
];

function Cover({ p, i }: { p: Project; i: number }) {
  // Client projects have no screenshots, so draw a clean stand-in cover.
  return (
    <div className={`relative aspect-[2/1] w-full overflow-hidden bg-gradient-to-br ${covers[i % covers.length]}`} aria-hidden="true">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="absolute left-[8%] top-[14%] w-[58%] rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
        <div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-white/30" /><i className="h-2 w-2 rounded-full bg-white/30" /><i className="h-2 w-2 rounded-full bg-white/30" /></div>
        <div className="mt-4 h-3 w-2/3 rounded bg-white/25" />
        <div className="mt-2 h-2 w-full rounded bg-white/10" />
        <div className="mt-1.5 h-2 w-5/6 rounded bg-white/10" />
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg bg-white/15" /><div className="h-10 rounded-lg bg-white/10" /><div className="h-10 rounded-lg bg-white/10" />
        </div>
      </div>
      <div className="absolute bottom-[10%] right-[8%] w-[34%] rounded-xl border border-white/10 bg-black/40 p-3 backdrop-blur-sm">
        <div className="h-2 w-1/2 rounded bg-white/25" />
        <div className="mt-2 h-8 rounded-lg bg-white/10" />
      </div>
      <p className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">Client project · screenshots withheld</p>
    </div>
  );
}

/* Card that tilts toward the cursor (3D) and lifts slightly on hover. */
function TiltLink({ href, className, children, disabled }: { href: string; className: string; children: React.ReactNode; disabled: boolean | null }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const px = useMotionValue(0); // -0.5 … 0.5
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 160, damping: 16, mass: 0.4 });
  const rotateX = useSpring(py, { stiffness: 160, damping: 16, mass: 0.4 });
  const TILT = 16; // degrees at the card edge; raise for a stronger effect

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set(((e.clientX - r.left) / r.width - 0.5) * TILT);
    py.set(-((e.clientY - r.top) / r.height - 0.5) * TILT);
  };
  const onLeave = () => { px.set(0); py.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={disabled ? undefined : onMove}
      onMouseLeave={disabled ? undefined : onLeave}
      whileHover={disabled ? undefined : { scale: 1.025 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      style={disabled ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export default function CaseStudies({ projects, standalone = false }: { projects: Project[]; standalone?: boolean }) {
  const reduce = useReducedMotion();
  // internship (client) work first, then personal projects
  const items = [...projects].sort((a, b) => Number(b.category === "Client work") - Number(a.category === "Client work") || a.order - b.order);
  const n = items.length;

  return (
    <section id="case-studies" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Selected case studies · {String(n).padStart(2, "0")}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <h2 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Work that made it to <em className="font-light italic text-fg/80">production.</em>
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted lg:pb-3">
          Web, mobile, real-time and AI systems I&rsquo;ve built, from live client projects at my internship to my own products. Each one has the problem, what I built, and what I learned.
        </p>
      </div>

      <div className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-2 lg:gap-10 lg:pb-16">
        {items.map((p, i) => {
          const internship = p.category === "Client work";
          const href = `/projects/${p.slug}`;
          return (
            // outer wrapper holds the static vertical offset so framer-motion's transforms don't override it
            <div key={p.slug} className={i % 2 === 1 ? "lg:translate-y-14" : ""}>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                style={{ perspective: 1100 }}
              >
                <TiltLink
                  href={href}
                  disabled={reduce}
                  className="group relative block overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="aspect-[2/1] w-full bg-white object-cover object-top" />
                    ) : (
                      <Cover p={p} i={i} />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-neutral-900/85 px-3.5 py-1.5 font-mono text-sm text-white backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                    {internship && p.image && <span className="absolute bottom-4 left-4 rounded-full bg-neutral-900/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur">Illustrative mockup · client project</span>}
                    <span className="absolute right-4 top-4 grid h-12 w-12 scale-90 place-items-center rounded-full bg-white text-xl text-neutral-900 opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100" aria-hidden="true">↗</span>
                  </div>

                  <div className="p-7 sm:p-9">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
                      {internship ? "Internship · Arinova Studio" : "Personal project"}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
                    <p className="mt-3 line-clamp-3 text-base leading-relaxed text-muted">{p.summary}</p>
                    <p className="mt-5 flex flex-wrap gap-2">
                      {p.stack.slice(0, 4).map((s) => (
                        <span key={s} className="border border-line px-3 py-1.5 text-sm">{s}</span>
                      ))}
                    </p>
                  </div>
                </TiltLink>
              </motion.div>
            </div>
          );
        })}
      </div>

      {!standalone && (
        <p className="mt-4 text-center text-sm text-muted">
          <a href="/case-studies" className="font-semibold text-accent hover:underline">Open the full case studies page →</a>
        </p>
      )}
    </section>
  );
}
