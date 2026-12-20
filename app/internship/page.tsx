import { MDXRemote } from "next-mdx-remote/rsc";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { getProject, getProjects } from "@/lib/mdx";

export const metadata = {
  title: "Internship work | Aditya Kumar Singh",
  description: "Projects I built during my full-stack developer internship at Arinova Studio.",
};

const label = "font-mono text-sm text-muted";
const inline = { p: ({ children }: { children?: React.ReactNode }) => <>{children}</> };

function splitSections(content: string) {
  return content
    .split(/^## /m)
    .filter((s) => s.trim())
    .map((s) => {
      const nl = s.indexOf("\n");
      return { title: s.slice(0, nl).trim(), body: s.slice(nl + 1).trim() };
    });
}

function bullets(body: string) {
  return body.split("\n").filter((l) => l.trim().startsWith("- ")).map((l) => l.trim().slice(2));
}

export default function InternshipPage() {
  const projects = getProjects().filter((p) => p.category === "Client work");

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <a href="/case-studies" className="text-sm text-muted transition hover:text-fg hover:underline">← All case studies</a>

      <Reveal>
        <header className="mt-10 max-w-3xl">
          <p className={label}>Arinova Studio · Jun 2026 to Nov 2026</p>
          <h1 className="mt-3 font-display text-5xl font-medium tracking-tight sm:text-6xl">Internship work</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            What I built as a full-stack developer intern. These were live client projects, so client names and screenshots are left out.
          </p>
          <p className="mt-6 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full border border-line bg-surface px-4 py-1.5">{projects.length} projects</span>
            <span className="rounded-full border border-line bg-surface px-4 py-1.5">Full Stack Developer Intern</span>
          </p>
        </header>
      </Reveal>

      <p className="mt-10 flex flex-wrap gap-2 lg:hidden">
        {projects.map((p) => (
          <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm transition hover:-translate-y-0.5 hover:border-fg">
            {p.title}
          </a>
        ))}
      </p>

      <div className="mt-14 grid gap-12 lg:grid-cols-[13rem_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-28" aria-label="Projects on this page">
            <p className={`${label} mb-4`}>On this page</p>
            <ol className="space-y-1 border-l border-line">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <a href={`#${p.slug}`} className="-ml-px block border-l border-transparent py-2 pl-4 text-sm text-muted transition hover:border-fg hover:text-fg">
                    <span className="mr-2 font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>{p.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="space-y-10">
          {projects.map((p, i) => {
            const sections = splitSections(getProject(p.slug)?.content ?? "").filter((s) => s.title !== "Overview");
            return (
              <Reveal key={p.slug}>
                <article id={p.slug} className="scroll-mt-24">
                  <TiltCard className="rounded-3xl border border-line bg-surface p-7 sm:p-10" tilt={4} move={5} scale={1.012}>
                  <div className="flex items-center gap-3 font-mono text-sm text-muted">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-8 bg-line" />
                    <span>Client work</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</h2>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-fg">{s}</span>
                    ))}
                  </p>

                  {sections.map((s) => {
                    if (s.title.startsWith("What I built")) {
                      return (
                        <section key={s.title} className="mt-10">
                          <h3 className={`${label} mb-4`}>What I built</h3>
                          <ul className="grid gap-3 sm:grid-cols-2">
                            {bullets(s.body).map((b) => (
                              <li key={b}>
                                <TiltCard className="h-full rounded-xl border border-line bg-bg p-4" tilt={10} move={6}>
                                  <div className="flex gap-3 text-[15px] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-fg">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fg" />
                                    <span><MDXRemote source={b} components={inline} /></span>
                                  </div>
                                </TiltCard>
                              </li>
                            ))}
                          </ul>
                        </section>
                      );
                    }
                    if (s.title.startsWith("A problem")) {
                      return (
                        <section key={s.title} className="mt-8">
                          <TiltCard className="rounded-2xl border border-line border-l-4 border-l-fg bg-bg p-6 hover:border-l-fg" tilt={6} move={5} scale={1.02}>
                            <h3 className={`${label} mb-3`}>A problem I solved</h3>
                            <div className="leading-relaxed text-fg/90"><MDXRemote source={s.body} /></div>
                          </TiltCard>
                        </section>
                      );
                    }
                    return (
                      <section key={s.title} className="mt-8">
                        <h3 className={`${label} mb-3`}>{s.title}</h3>
                        <div className="leading-relaxed text-muted"><MDXRemote source={s.body} /></div>
                      </section>
                    );
                  })}
                  </TiltCard>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </main>
  );
}