import About from "@/components/About";
import Education from "@/components/Education";
import EmailButton from "@/components/EmailButton";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import LaptopShowcase from "@/components/LaptopShowcase";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import { getProjects } from "@/lib/mdx";
import { profile } from "@/lib/data";

const wrap = "mx-auto max-w-5xl px-6";
const row = "grid gap-6 py-16 md:grid-cols-[9rem_1fr] md:gap-10";
const label = "font-mono text-sm text-accent md:pt-1";

export default function Home() {
  const projects = getProjects().filter((p) => p.category !== "Client work");
  return (
    <main>
      <Hero projectCount={getProjects().length} />
      <LaptopShowcase projects={projects} />
      <Experience />
      <About />

      <Skills />
      <Process />
      <Education />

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