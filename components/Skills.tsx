import Reveal from "@/components/Reveal";
import SkillCard from "@/components/SkillCard";
import { alsoComfortable, skills } from "@/lib/data";

const Cube = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18M5.6 5.6c3.5 3 9.3 3 12.8 0M5.6 18.4c3.5-3 9.3-3 12.8 0" />
  </svg>
);

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <Reveal className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          <Cube />
          Tech stack
        </p>
        <h2 className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-6xl">Technologies I ship with</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-muted sm:text-xl">
          Organized by where each technology fits in the product stack — not by arbitrary percentages.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.05}>
            <SkillCard title={s.group} items={s.items} />
          </Reveal>
        ))}

        <Reveal delay={0.3} className="md:col-span-2 lg:col-span-1">
          <div className="h-full rounded-2xl border border-dashed border-line p-5">
            <h3 className="text-sm font-semibold">Also comfortable with</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{alsoComfortable}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}