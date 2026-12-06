"use client";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";

const stats = [
  { v: "2", l: "Full Stack Developer internships" },
  { v: "300+", l: "Contributions on GitHub in 2026" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] as const },
  });
  return (
    <section className="relative overflow-hidden pb-16 pt-24 sm:pt-28">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="hero-dots pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.p {...item(0)} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] leading-tight text-muted sm:px-4 sm:text-xs">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(34,160,107,.18)]" />
          {profile.status}
        </motion.p>
        <motion.h1 {...item(1)} className="mt-7 max-w-3xl font-display text-5xl font-medium leading-[1.03] tracking-tight sm:text-7xl lg:text-[5.5rem]">
          Full-stack developer ready to <em className="grad-text font-normal italic">ship</em> on your team.
        </motion.h1>
        <motion.p {...item(2)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
          Third-year Computer Science student with two full-stack internships. I’ve built the backend of a B2B platform, a real-time chat system and a collaborative mind map, and I’m looking for internship and entry-level software engineering roles.
        </motion.p>
        <motion.div {...item(3)} className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
          <a href="#work" className="rounded-xl bg-fg px-6 py-3 text-center font-semibold text-bg transition hover:-translate-y-0.5">View selected work</a>
          <a href={profile.resume} className="rounded-xl border border-line bg-surface px-6 py-3 text-center font-semibold transition hover:-translate-y-0.5">Download resume</a>
          <a href="#contact" className="rounded-xl border border-line bg-surface px-6 py-3 text-center font-semibold transition hover:-translate-y-0.5">Get in touch</a>
        </motion.div>
        <motion.dl {...item(4)} className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
          {stats.map((s) => (
            <div key={s.l}><dt className="font-display text-4xl font-medium">{s.v}</dt><dd className="text-sm text-muted">{s.l}</dd></div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}