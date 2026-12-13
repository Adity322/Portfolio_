import EmailButton from "@/components/EmailButton";
import Hero from "@/components/Hero";
import ProjectAccordion from "@/components/ProjectAccordion";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/mdx";
import { experience, profile, skills } from "@/lib/data";

const wrap = "mx-auto max-w-5xl px-6";
const row = "grid gap-6 py-16 md:grid-cols-[9rem_1fr] md:gap-10";
const label = "font-mono text-sm text-accent md:pt-1";

export default function Home() {
  const projects = getProjects().filter((p) => p.category !== "Client work");
  return (
    <main>
      <Hero />

      <div className="border-t border-line">
        <section id="work" className={`${wrap} ${row}`}>
          <h2 className={label}>Projects</h2>
          <Reveal>
            <ProjectAccordion projects={projects} />
            <a href="/internship" className="mt-6 flex items-center justify-between gap-6 border-b border-line pb-5 hover:text-accent">
              <span>
                <span className="block font-display text-xl font-medium">Internship work</span>
                <span className="text-sm text-muted">B2B platform, real-time chat, mind map and Tech Engi at Arinova Studio</span>
              </span>
              <span className="whitespace-nowrap text-sm font-semibold text-accent">Read more →</span>
            </a>
          </Reveal>
        </section>
      </div>

      <div className="border-t border-line">
        <section id="experience" className={`${wrap} ${row}`}>
          <h2 className={label}>Experience</h2>
          <div className="space-y-10">
            {experience.map((e) => (
              <Reveal key={e.company}>
                <article>
                  <p className="font-mono text-sm text-muted">{e.period}</p>
                  <h3 className="mt-1 font-display text-xl font-medium">{e.title}, {e.company}</h3>
                  <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-muted marker:text-accent">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-line">
        <section id="skills" className={`${wrap} ${row}`}>
          <h2 className={label}>Skills</h2>
          <dl className="divide-y divide-line border-y border-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="font-mono text-sm text-muted">{s.group}</dt>
                <dd>{s.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="border-t border-line">
        <section className={`${wrap} ${row}`}>
          <h2 className={label}>About</h2>
          <p className="max-w-2xl text-lg text-muted">
            I’m a third-year B.Tech Computer Science student at BRCM College of Engineering &amp; Technology (CGPA 8.1, graduating 2028). I like owning features from database schema to deployed UI, and I’m keen to build LLM-powered features, AI agents and workflow automation on real products.
          </p>
        </section>
      </div>

      <div className="border-t border-line">
        <section id="contact" className={`${wrap} ${row}`}>
          <h2 className={label}>Contact</h2>
          <div>
            <p className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Open to internships and entry-level roles.</p>
            <p className="mt-6 flex flex-wrap gap-3">
              <EmailButton className="rounded-lg bg-fg px-5 py-2.5 text-sm font-semibold text-bg" />
              <a href={profile.github} className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold hover:border-accent">GitHub</a>
              <a href={profile.linkedin} className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold hover:border-accent">LinkedIn</a>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
