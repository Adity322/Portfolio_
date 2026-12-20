"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";
import FloatingProjects from "@/components/FloatingProjects";

const roles = ["Full Stack Developer", "MERN Stack Developer", "Next.js Developer", "Node.js Backend Developer"];

/* Types a role, pauses, erases it, then types the next one. */
function Typewriter({ words, reduce }: { words: string[]; reduce: boolean | null }) {
  const [text, setText] = useState(reduce ? words[0] : "");
  useEffect(() => {
    if (reduce) return;
    let i = 0, n = 0, erasing = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = words[i];
      if (!erasing) {
        n++;
        setText(w.slice(0, n));
        if (n === w.length) { erasing = true; t = setTimeout(tick, 1500); return; }
        t = setTimeout(tick, 75);
      } else {
        n--;
        setText(w.slice(0, n));
        if (n === 0) { erasing = false; i = (i + 1) % words.length; t = setTimeout(tick, 350); return; }
        t = setTimeout(tick, 38);
      }
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [words, reduce]);
  return (
    <p className="font-display text-2xl font-semibold sm:text-3xl" aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-pulse bg-fg" />
    </p>
  );
}

const icon = "h-4 w-4";
const stack = [
  { name: "Next.js", mark: <span className="text-sm font-bold">N</span> },
  { name: "React", mark: (
    <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.6"><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.6" fill="currentColor" /></svg>) },
  { name: "Node.js", mark: (
    <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 2.5 20 7v10l-8 4.5L4 17V7z" /></svg>) },
  { name: "TypeScript", mark: <span className="text-[11px] font-bold">TS</span> },
  { name: "PostgreSQL", mark: <span className="text-[11px] font-bold">Pg</span> },
  { name: "MongoDB", mark: <span className="text-sm font-bold">M</span> },
];

export default function Hero({ projectCount = 8 }: { projectCount?: number }) {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] as const },
  });
  const stats = [
    { n: "2", l: "Full-stack internships" },
    { n: String(projectCount), l: "Case studies" },
    { n: "3rd", l: "Year · Computer Science" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="order-last">
          <div className="relative">
            <FloatingProjects />
            <p className="pointer-events-none absolute -bottom-2 right-0 hidden text-right font-serif text-xl italic leading-snug text-muted lg:block">
              Turning ideas<br />into real products<br /><span className="text-base">— Aditya.</span>
            </p>
          </div>
        </div>
        <div>
          <motion.p {...item(0)} className="inline-flex items-center gap-3 rounded-full border border-line px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-fg" />
            {profile.status}
          </motion.p>
          <motion.h1 {...item(1)} className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl xl:text-7xl">
            I build full-stack products that actually <em className="font-serif font-normal italic text-fg/80">ship.</em>
          </motion.h1>
          <motion.div {...item(2)} className="mt-6 min-h-[2.5rem]">
            <Typewriter words={roles} reduce={reduce} />
          </motion.div>
          <motion.p {...item(3)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Third-year Computer Science student with two full-stack internships. I also built a real-time chat system and a collaborative mind map, and I’m looking for internship and entry-level software engineering roles.
          </motion.p>

          <motion.dl {...item(4)} className="mt-9 flex divide-x divide-line">
            {stats.map((s, i) => (
              <div key={s.l} className={i === 0 ? "pr-4 sm:pr-8" : "px-4 sm:px-8"}>
                <dt className="font-display text-3xl font-semibold sm:text-5xl">{s.n}</dt>
                <dd className="mt-2 max-w-[6.5rem] text-[10px] font-medium uppercase tracking-[0.12em] text-muted sm:max-w-[9rem] sm:text-xs sm:tracking-[0.15em]">{s.l}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div {...item(5)} className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-3">
            <span className="mr-1 font-mono text-xs font-semibold uppercase tracking-[0.3em]">Core stack</span>
            {stack.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-2 text-sm font-medium">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface">{s.mark}</span>
                {s.name}
              </span>
            ))}
          </motion.div>

          <motion.div {...item(6)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg sm:px-7 sm:py-3.5 transition hover:opacity-90">View My Work <span aria-hidden="true">→</span></a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold transition hover:border-fg/50">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              Let&rsquo;s Work Together
            </a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-muted transition hover:text-fg">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>
              Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}