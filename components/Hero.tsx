"use client";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/data";

const facts = [
  { k: "Studying", v: "B.Tech Computer Science, BRCM CET, 2028" },
  { k: "Works in", v: "Next.js, TypeScript, Node.js, PostgreSQL" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] as const },
  });
  return (
    <section className="mx-auto max-w-5xl px-6 pb-16 pt-14 sm:pt-20">
      <motion.p {...item(0)} className="font-mono text-sm text-accent">{profile.status}</motion.p>
      <div className="mt-6 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <motion.h1 {...item(1)} className="font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            I built the backend of a B2B wholesale platform with 2,000+ daily visitors.
          </motion.h1>
          <motion.p {...item(2)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Third-year Computer Science student with two full-stack internships. I also built a real-time chat system and a collaborative mind map, and I’m looking for internship and entry-level software engineering roles.
          </motion.p>
          <motion.div {...item(3)} className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="rounded-lg bg-fg px-5 py-2.5 text-sm font-semibold text-bg">See projects</a>
            <a href={profile.resume} className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold hover:border-accent">Resume</a>
          </motion.div>
        </div>
        <motion.dl {...item(4)} className="divide-y divide-line border-y border-line text-sm">
          {facts.map((f) => (
            <div key={f.k} className="grid grid-cols-[5.5rem_1fr] gap-3 py-3">
              <dt className="font-mono text-muted">{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
