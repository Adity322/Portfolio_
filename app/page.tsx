import EmailButton from "@/components/EmailButton";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProjectAccordion from "@/components/ProjectAccordion";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/mdx";
import { experience, profile, skills } from "@/lib/data";
const label = "font-mono text-sm text-accent";
const h2 = "mb-12 mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl";
const wrap = "mx-auto max-w-5xl px-6";

export default function Home() {
  const projects = getProjects().filter((p) => p.category !== "Client work");
  return (
    <main>
      <Hero />
      <Marquee />

      <section id="work" className={`${wrap} py-24`}>
        <Reveal>
          <p className={label}>Selected work</p>
          <h2 className={h2}>Personal projects</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ProjectAccordion projects={projects} />
        </Reveal>
        <Reveal delay={0.15}>
          <a
            href="/internship"
            className="mt-8 flex items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent"
          >
            <span>
              <span className="block font-display text-2xl font-medium">Internship work</span>
              <span className="text-sm text-muted">B2B platform, real-time chat, collaborative mind map and Tech Engi at Arinova Studio</span>
            </span>
            <span className="whitespace-nowrap font-semibold text-accent">Read more →</span>
          </a>
        </Reveal>
      </section>

      <section id="experience" className="border-y border-line bg-surface">
        <div className={`${wrap} py-24`}>
          <Reveal>
            <p className={label}>Experience</p>
            <h2 className={h2}>What I’ve built at work.</h2>
          </Reveal>
          <div className="space-y-12 border-l border-line pl-8">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.1}>
                <article className="relative">
                  <span className="absolute -left-[39px] top-2 h-3.5 w-3.5 rounded-full border-[3px] border-accent bg-surface" />
                  <p className="font-mono text-sm text-muted">{e.period}</p>
                  <h3 className="mt-1 font-display text-2xl font-medium">{e.title} · {e.company}</h3>
                  <ul className="mt-4 max-w-2xl list-disc space-y-2.5 pl-5 text-muted marker:text-accent">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className={`${wrap} py-24`}>
  <Reveal>
    <p className={label}>Skills</p>
    <h2 className={h2}>The toolkit.</h2>
  </Reveal>

  <div className="grid gap-5 sm:grid-cols-2">
    {skills.map((s, i) => (
      <Reveal key={s.group} delay={i * 0.08} className="h-full">
        <div className="h-full rounded-2xl border border-line bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-accent">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-medium">{s.group}</h3>
            <span className="font-mono text-xs text-muted">{s.items.length} tools</span>
          </div>
          <p className="mt-1 text-sm text-muted">{s.blurb}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm transition hover:border-accent hover:bg-soft hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    ))}

    
  </div>
</section>

      <section className="border-y border-line bg-surface">
        <Reveal className={`${wrap} py-24`}>
          <p className={label}>About</p>
          <h2 className={h2}>A little about me.</h2>
          <p className="max-w-2xl text-lg text-muted">
            I’m a third-year B.Tech Computer Science student at BRCM College of Engineering &amp; Technology (CGPA 8.1, graduating 2028). I like owning features from database schema to deployed UI, and I’m keen to build LLM-powered features, AI agents and workflow automation on real products. I’m looking for internship and entry-level software engineering roles.
          </p>
        </Reveal>
      </section>

      <section id="contact" className="py-28 text-center">
        <Reveal className={wrap}>
          <p className={label}>Contact</p>
          <h2 className="mb-10 mt-3 font-display text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
            I’d love to join your team.
          </h2>
          <p className="flex flex-wrap justify-center gap-3">
            <EmailButton className="rounded-xl bg-fg px-6 py-3 font-semibold text-bg transition hover:-translate-y-0.5" />
            <a href={profile.resume} className="rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:-translate-y-0.5">Download resume</a>
            <a href={profile.github} className="rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:-translate-y-0.5">GitHub</a>
            <a href={profile.linkedin} className="rounded-xl border border-line bg-surface px-6 py-3 font-semibold transition hover:-translate-y-0.5">LinkedIn</a>
          </p>
        </Reveal>
      </section>
    </main>
  );
}