"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/mdx";

function Mock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_30px_60px_-30px_rgba(40,50,160,.35)]" aria-hidden="true">
      <div className="flex gap-1.5 border-b border-line px-3 py-2.5">
        <i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" />
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        <div className="col-span-3 h-4 w-1/2 rounded bg-line" />
        <div className="h-16 rounded-lg bg-gradient-to-br from-accent to-accent2 opacity-90" />
        <div className="h-16 rounded-lg bg-soft" /><div className="h-16 rounded-lg bg-soft" />
        <div className="col-span-3 h-3 rounded bg-line" /><div className="col-span-2 h-3 rounded bg-line" />
        <div className="col-span-3 h-16 rounded-lg border border-line" />
      </div>
    </div>
  );
}

export default function ProjectAccordion({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.45;

  return (
    <ul className="border-t border-line">
      {projects.map((p, i) => {
        const open = active === i;
        return (
          <li
            key={p.slug}
            onMouseEnter={() => setActive(i)}
            className={`border-b border-line transition-colors duration-300 ${open ? "bg-surface" : ""}`}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`project-${p.slug}`}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="flex w-full items-center gap-5 px-4 py-6 text-left sm:px-6"
            >
              <span className="w-8 font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className={`font-display font-medium transition-all duration-300 ${open ? "text-4xl text-accent sm:text-5xl" : "text-2xl text-fg"}`}>
                {p.title}
              </span>
              <span className="ml-auto hidden font-mono text-xs text-muted sm:block">
                {p.stack.slice(0, 3).join(" / ")}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`project-${p.slug}`}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: dur, ease: [0.2, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid items-center gap-8 px-4 pb-10 pt-2 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pl-[4.25rem]">
                    <div>
                      <p className="text-lg leading-relaxed text-muted">{p.summary}</p>
                      <p className="mt-5 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <span key={s} className="rounded-full bg-soft px-3 py-1 font-mono text-xs text-accent">{s}</span>
                        ))}
                      </p>
                      <p className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-accent">
                        {p.live && <a className="hover:underline" href={p.live}>Live site</a>}
                        {p.github && <a className="hover:underline" href={p.github}>Source code</a>}
                      </p>
                    </div>
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt={`${p.title} screenshot`}
                        className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
                      />
                    ) : (
                      <Mock />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}